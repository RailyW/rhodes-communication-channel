"""持续监听本地频道会话，输出 /admin 需要的频道 accessToken。

运行后脚本临时接管 Windows 系统代理，只对频道域名做 HTTPS 拦截解析：
从频道入口 URL 的 u8_token、/api/auth/token 的换票结果或页面请求头里的 Bearer
令牌中取得 accessToken。令牌只留在内存，按回车时才打印（并写入剪贴板）；退出时
恢复原系统代理。日志只记主机与路径，不含令牌。

仅支持 Windows：依赖 WinINET 系统代理设置和当前用户证书存储。
"""

from __future__ import annotations

import argparse
import ctypes
import datetime as dt
import fnmatch
import http.client
import json
import os
import re
import select
import socket
import ssl
import subprocess
import sys
import threading
import time
import zlib
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

try:
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization
    from cryptography.hazmat.primitives.asymmetric import rsa
    from cryptography.x509.oid import ExtendedKeyUsageOID, NameOID
except ImportError:  # 只在真正生成证书时才需要
    x509 = None

API_HOST = 'ak-webview.hypergryph.com'
API_PATH = '/sub-server/communication-channel/api/'
DEFAULT_PORT = 8088
HOP_BY_HOP = {
    'connection',
    'keep-alive',
    'proxy-authenticate',
    'proxy-authorization',
    'proxy-connection',
    'te',
    'trailer',
    'transfer-encoding',
    'upgrade',
}
ROOT = Path(__file__).resolve().parents[1]
DEFAULT_CA_DIR = ROOT / '.local' / 'certs'
DEFAULT_LOG = ROOT / '.local' / 'watch-token.log'
REG_PATH = r'Software\Microsoft\Windows\CurrentVersion\Internet Settings'
INTERNET_OPTION_REFRESH = 37
INTERNET_OPTION_SETTINGS_CHANGED = 39
CLIP = 'clip.exe'
CA_SUBJECT = 'Rhodes Channel Token Listener CA'


class PackError(Exception):
    """可以直接展示给用户的错误。"""


# ---------------------------------------------------------------- 控制台与日志


class Console:
    """串行化多线程输出，避免行被拆开。"""

    def __init__(self):
        self.lock = threading.Lock()

    def say(self, text=''):
        with self.lock:
            print(text, flush=True)


class Diag:
    """只记录主机、方法、状态等诊断信息，绝不写令牌。"""

    def __init__(self, path):
        self.path = Path(path)
        self.lock = threading.Lock()
        try:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            self.path.write_text('', 'utf-8')
        except OSError as exc:
            raise PackError(f'无法写入日志 {self.path}：{exc}') from None

    def write(self, text):
        stamp = dt.datetime.now().strftime('%H:%M:%S')
        with self.lock:
            try:
                with self.path.open('a', encoding='utf-8') as stream:
                    stream.write(f'[{stamp}] {text}\n')
            except OSError:
                pass


# ---------------------------------------------------------------- 令牌状态


class Tokens:
    """内存中的令牌状态。来源按可信度递增：换票请求、页面请求头、换票响应。"""

    def __init__(self, console):
        self.console = console
        self.lock = threading.Lock()
        self.u8 = None
        self.u8_at = 0.0
        self.u8_source = ''
        self.access = None
        self.access_at = 0.0
        self.expires_in = None
        self.access_source = ''
        self.exchanged = set()
        self.exchanging = False
        self.error = ''

    def set_u8(self, value, source):
        with self.lock:
            if value == self.u8:
                return False
            self.u8 = value
            self.u8_at = time.time()
            self.u8_source = source
        self.console.say(f'[捕获] u8_token（来自{source}）')
        return True

    def take_u8(self):
        with self.lock:
            return self.u8

    def mark_exchange_start(self, value):
        with self.lock:
            if value in self.exchanged or self.exchanging:
                return False
            self.exchanging = True
            return True

    def mark_exchange_done(self, value):
        with self.lock:
            self.exchanged.add(value)
            self.exchanging = False

    def set_access(self, value, expires_in, source):
        with self.lock:
            unchanged = value == self.access
            self.access = value
            self.access_at = time.time()
            self.expires_in = expires_in
            self.access_source = source
            self.error = ''
        if unchanged:
            return
        suffix = f'，有效期 {expires_in} 秒' if expires_in else ''
        self.console.say(f'[捕获] accessToken（来自{source}{suffix}）')

    def set_error(self, message):
        with self.lock:
            self.error = message

    def remaining(self):
        with self.lock:
            if not self.access:
                return None
            if not self.expires_in:
                return None
            left = int(self.access_at + self.expires_in - time.time())
            return left if left > 0 else None

    def best(self):
        with self.lock:
            if not self.access:
                return None
            left = None
            if self.expires_in:
                left = int(self.access_at + self.expires_in - time.time())
                if left <= 0:
                    return None
            return self.access, left

    def status(self):
        with self.lock:
            parts = []
            parts.append('已捕获 u8_token' if self.u8 else '尚未捕获 u8_token')
            if self.access:
                left = self.remaining()
                parts.append('accessToken 可用' + (f'（剩余 {left} 秒）' if left else ''))
            else:
                parts.append('尚未得到 accessToken')
            if self.error:
                parts.append('最近一次换票失败：' + self.error)
            return '状态：' + '，'.join(parts)


# ---------------------------------------------------------------- Windows 代理


def _winreg():
    import winreg

    return winreg


def read_system_proxy():
    winreg = _winreg()
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, REG_PATH) as key:
        def value(name, default=None):
            try:
                return winreg.QueryValueEx(key, name)[0]
            except FileNotFoundError:
                return default

        return {
            'ProxyEnable': int(value('ProxyEnable', 0) or 0),
            'ProxyServer': value('ProxyServer'),
            'ProxyOverride': value('ProxyOverride'),
        }


def write_system_proxy(state):
    winreg = _winreg()
    with winreg.CreateKeyEx(winreg.HKEY_CURRENT_USER, REG_PATH, 0, winreg.KEY_WRITE) as key:
        winreg.SetValueEx(key, 'ProxyEnable', 0, winreg.REG_DWORD, int(state.get('ProxyEnable') or 0))
        for name in ('ProxyServer', 'ProxyOverride'):
            value = state.get(name)
            if value is None:
                try:
                    winreg.DeleteValue(key, name)
                except FileNotFoundError:
                    pass
            else:
                winreg.SetValueEx(key, name, 0, winreg.REG_SZ, value)
    refresh_wininet()


def refresh_wininet():
    try:
        wininet = ctypes.WinDLL('wininet', use_last_error=True)
        wininet.InternetSetOptionW(None, INTERNET_OPTION_SETTINGS_CHANGED, None, 0)
        wininet.InternetSetOptionW(None, INTERNET_OPTION_REFRESH, None, 0)
    except OSError:
        pass


def proxy_pointing_to(port):
    return f'127.0.0.1:{port}'


# ---------------------------------------------------------------- 证书


class Authority:
    """本地 CA：首次运行时生成并写入 ca-dir，之后重复使用。"""

    def __init__(self, cert, key, directory):
        self.cert = cert
        self.key = key
        self.directory = Path(directory)
        self.lock = threading.Lock()
        self.contexts = {}

    @property
    def thumbprint(self):
        return self.cert.fingerprint(hashes.SHA1()).hex().upper()

    @classmethod
    def ensure(cls, directory):
        if x509 is None:
            raise PackError('缺少 cryptography：请先运行 python -m pip install cryptography')
        directory = Path(directory)
        directory.mkdir(parents=True, exist_ok=True)
        cert_path = directory / 'ca.pem'
        key_path = directory / 'ca.key'
        if cert_path.exists() and key_path.exists():
            try:
                cert = x509.load_pem_x509_certificate(cert_path.read_bytes())
                key = serialization.load_pem_private_key(key_path.read_bytes(), password=None)
                return cls(cert, key, directory)
            except (ValueError, OSError) as exc:
                raise PackError(f'无法读取现有的本地 CA（{cert_path}）：{exc}') from None
        cert, key = _new_ca()
        cert_path.write_bytes(cert.public_bytes(serialization.Encoding.PEM))
        key_path.write_bytes(
            key.private_bytes(
                serialization.Encoding.PEM,
                serialization.PrivateFormat.TraditionalOpenSSL,
                serialization.NoEncryption(),
            )
        )
        try:
            os.chmod(key_path, 0o600)
        except OSError:
            pass
        (directory / 'ca.cer').write_bytes(cert.public_bytes(serialization.Encoding.DER))
        return cls(cert, key, directory)

    def install(self):
        cer = self.directory / 'ca.cer'
        if not cer.exists():
            cer.write_bytes(self.cert.public_bytes(serialization.Encoding.DER))
        result = subprocess.run(
            ['certutil', '-user', '-addstore', '-f', 'Root', str(cer)],
            capture_output=True,
        )
        if result.returncode != 0:
            raise PackError('本地 CA 安装失败，可尝试用当前用户重新运行本脚本')
        refresh_wininet()

    def installed(self):
        try:
            result = subprocess.run(
                ['certutil', '-user', '-store', 'Root', self.thumbprint],
                capture_output=True,
            )
        except OSError:
            return False
        return result.returncode == 0

    def uninstall(self):
        subprocess.run(['certutil', '-user', '-delstore', 'Root', self.thumbprint], capture_output=True)
        refresh_wininet()

    def server_context(self, host):
        with self.lock:
            context = self.contexts.get(host)
            if context is not None:
                return context
            leaf, leaf_key = _new_leaf(self.cert, self.key, host)
            leaves = self.directory / 'leaves'
            leaves.mkdir(parents=True, exist_ok=True)
            bundle = leaves / (re.sub(r'[^0-9a-zA-Z._-]', '_', host) + '.pem')
            bundle.write_bytes(
                leaf.public_bytes(serialization.Encoding.PEM)
                + leaf_key.private_bytes(
                    serialization.Encoding.PEM,
                    serialization.PrivateFormat.TraditionalOpenSSL,
                    serialization.NoEncryption(),
                )
            )
            context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            context.check_hostname = False
            context.verify_mode = ssl.CERT_NONE
            context.load_cert_chain(str(bundle))
            self.contexts[host] = context
            return context


def _new_ca():
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    now = dt.datetime.now(dt.timezone.utc)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, CA_SUBJECT)])
    cert = (
        x509.CertificateBuilder()
        .subject_name(name)
        .issuer_name(name)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - dt.timedelta(days=1))
        .not_valid_after(now + dt.timedelta(days=1825))
        .add_extension(x509.BasicConstraints(ca=True, path_length=None), critical=True)
        .add_extension(
            x509.KeyUsage(
                digital_signature=True,
                content_commitment=False,
                key_encipherment=False,
                data_encipherment=False,
                key_agreement=False,
                key_cert_sign=True,
                crl_sign=True,
                encipher_only=False,
                decipher_only=False,
            ),
            critical=True,
        )
        .add_extension(x509.SubjectKeyIdentifier.from_public_key(key.public_key()), critical=False)
        .sign(key, hashes.SHA256())
    )
    return cert, key


def _new_leaf(ca_cert, ca_key, host):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    now = dt.datetime.now(dt.timezone.utc)
    subject = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, host)])
    cert = (
        x509.CertificateBuilder()
        .subject_name(subject)
        .issuer_name(ca_cert.subject)
        .public_key(key.public_key())
        .serial_number(x509.random_serial_number())
        .not_valid_before(now - dt.timedelta(days=1))
        .not_valid_after(now + dt.timedelta(days=365))
        .add_extension(x509.BasicConstraints(ca=False, path_length=None), critical=True)
        .add_extension(
            x509.KeyUsage(
                digital_signature=True,
                content_commitment=False,
                key_encipherment=True,
                data_encipherment=False,
                key_agreement=False,
                key_cert_sign=False,
                crl_sign=False,
                encipher_only=False,
                decipher_only=False,
            ),
            critical=True,
        )
        .add_extension(x509.ExtendedKeyUsage([ExtendedKeyUsageOID.SERVER_AUTH]), critical=False)
        .add_extension(x509.SubjectAlternativeName([x509.DNSName(host)]), critical=False)
        .sign(ca_key, hashes.SHA256())
    )
    return cert, key


# ---------------------------------------------------------------- 套接字工具


class Reader:
    """带缓冲的套接字读取器，按 HTTP 语义读取请求头与消息体。"""

    def __init__(self, sock):
        self.sock = sock
        self.buf = b''

    def _fill(self):
        chunk = self.sock.recv(65536)
        if not chunk:
            raise EOFError
        self.buf += chunk

    def read_line(self):
        while b'\r\n' not in self.buf:
            if len(self.buf) > 65536:
                raise PackError('请求头过长')
            self._fill()
        line, _, self.buf = self.buf.partition(b'\r\n')
        return line

    def read_headers(self):
        lines = []
        while True:
            line = self.read_line()
            if not line:
                return lines
            lines.append(line)

    def read_exact(self, size):
        while len(self.buf) < size:
            self._fill()
        data, self.buf = self.buf[:size], self.buf[size:]
        return data

    def read_until_close(self):
        while True:
            try:
                self._fill()
            except EOFError:
                break
        data, self.buf = self.buf, b''
        return data

    def read_body(self, headers):
        transfer = headers.get('transfer-encoding', '').lower()
        if 'chunked' in transfer:
            body = b''
            while True:
                line = self.read_line()
                size = int(line.split(b';')[0].strip() or b'0', 16)
                if size == 0:
                    while self.read_line():
                        pass
                    return body
                body += self.read_exact(size)
                self.read_exact(2)
        length = headers.get('content-length')
        if length:
            try:
                return self.read_exact(int(length))
            except ValueError:
                raise PackError('消息长度无效') from None
        return b''

    def take_buffer(self):
        data, self.buf = self.buf, b''
        return data


def _parse_headers(lines):
    headers = {}
    ordered = []
    for line in lines:
        text = line.decode('latin-1')
        name, _, value = text.partition(':')
        name = name.strip().lower()
        value = value.strip()
        ordered.append((name, value))
        if name in headers:
            headers[name] = headers[name] + ', ' + value
        else:
            headers[name] = value
    return headers, ordered


def _decompress(body, headers):
    encoding = headers.get('content-encoding', '').lower().strip()
    if not encoding or not body:
        return body
    try:
        if 'br' in encoding:
            import brotli  # type: ignore

            return brotli.decompress(body)
        if 'gzip' in encoding or 'deflate' in encoding:
            return zlib.decompress(body, 16 + zlib.MAX_WBITS)
    except (ImportError, zlib.error):
        pass
    return body


# ---------------------------------------------------------------- 代理主体


class Listener:
    def __init__(self, port, hosts, resolve, ca, tokens, diag, console, upstream, trust):
        self.port = port
        self.hosts = [host.lower() for host in hosts]
        self.resolve = resolve
        self.ca = ca
        self.tokens = tokens
        self.diag = diag
        self.console = console
        self.upstream = upstream
        self.trust = trust
        self.stopped = threading.Event()
        self.server = None
        self.counts = {'intercepted': 0, 'tunnels': 0}
        self.hosts_seen = set()
        self.lock = threading.Lock()
        self.origin_context = None

    # -- 生命周期 ---------------------------------------------------------

    def start(self):
        server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            server.bind(('127.0.0.1', self.port))
            server.listen(64)
        except OSError as exc:
            server.close()
            raise PackError(f'端口 127.0.0.1:{self.port} 无法监听（{exc.strerror or exc}），可用 --port 换一个') from None
        self.server = server
        threading.Thread(target=self._accept_loop, name='accept', daemon=True).start()

    def wait(self):
        while not self.stopped.wait(0.4):
            pass

    def stop(self):
        self.stopped.set()
        server, self.server = self.server, None
        if server is not None:
            try:
                server.close()
            except OSError:
                pass

    def _accept_loop(self):
        while not self.stopped.is_set():
            try:
                client, _ = self.server.accept()
            except OSError:
                return
            threading.Thread(target=self._serve, args=(client,), name='conn', daemon=True).start()

    def progress(self):
        with self.lock:
            tunnels = len(self.hosts_seen)
        return (
            f'代理：拦截请求 {self.counts["intercepted"]} 次，隧道连接 {self.counts["tunnels"]} 次'
            f'（{tunnels} 个主机），日志 {self.diag.path}'
        )

    def summary(self):
        with self.lock:
            tunnels = len(self.hosts_seen)
        return f'代理：拦截请求 {self.counts["intercepted"]} 次，隧道连接 {self.counts["tunnels"]} 次（{tunnels} 个主机）'

    # -- 连接处理 ---------------------------------------------------------

    def _serve(self, client):
        try:
            client.settimeout(60)
            reader = Reader(client)
            try:
                line = reader.read_line()
            except (EOFError, OSError, PackError):
                return
            parts = line.decode('latin-1').split()
            if len(parts) < 3:
                return
            method, target, _ = parts
            headers, _ = _parse_headers(reader.read_headers())
            if method.upper() == 'CONNECT':
                host, _, port = target.rpartition(':')
                if not host:
                    host, port = target, '443'
                self._connect(client, reader, host, int(port))
            else:
                self._plain(client, reader, method, target, headers)
        except (OSError, EOFError, PackError):
            pass
        finally:
            try:
                client.close()
            except OSError:
                pass

    def _intercept(self, host):
        host = host.lower()
        return any(fnmatch.fnmatch(host, pattern) for pattern in self.hosts)

    def _connect(self, client, reader, host, port):
        prefix = reader.take_buffer()
        if not self._intercept(host):
            self._tunnel(client, host, port, prefix)
            return
        with self.lock:
            self.counts['intercepted'] += 1
        self.diag.write(f'CONNECT {host}:{port} 拦截')
        client.sendall(b'HTTP/1.1 200 Connection Established\r\n\r\n')
        if prefix:
            # 客户端在收到 200 之前不会发数据；出现残留时直接丢弃该连接，避免误解密。
            return
        try:
            context = self.ca.server_context(host)
            tls = context.wrap_socket(client, server_side=True)
        except (ssl.SSLError, OSError) as exc:
            self.diag.write(f'TLS 失败 {host}：{type(exc).__name__} {exc}')
            return
        try:
            self._mitm(tls, host, port)
        finally:
            try:
                tls.close()
            except OSError:
                pass

    def _tunnel(self, client, host, port, prefix):
        with self.lock:
            self.counts['tunnels'] += 1
            self.hosts_seen.add(host.lower())
        self.diag.write(f'CONNECT {host}:{port} 隧道')
        try:
            remote, remote_prefix = self._open_remote(host, port)
        except (OSError, PackError) as exc:
            self.diag.write(f'上游失败 {host}:{port}：{type(exc).__name__}')
            try:
                client.sendall(b'HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n')
            except OSError:
                pass
            return
        try:
            client.sendall(b'HTTP/1.1 200 Connection Established\r\n\r\n')
            self._relay(client, remote, prefix, remote_prefix)
        finally:
            try:
                remote.close()
            except OSError:
                pass

    def _relay(self, client, remote, client_prefix, remote_prefix):
        def pump(source, sink, prefix):
            try:
                if prefix:
                    sink.sendall(prefix)
                while True:
                    ready, _, _ = select.select([source], [], [], 120)
                    if not ready:
                        break
                    data = source.recv(65536)
                    if not data:
                        break
                    sink.sendall(data)
            except OSError:
                pass
            finally:
                try:
                    sink.shutdown(socket.SHUT_WR)
                except OSError:
                    pass

        first = threading.Thread(target=pump, args=(client, remote, client_prefix), daemon=True)
        second = threading.Thread(target=pump, args=(remote, client, remote_prefix), daemon=True)
        first.start()
        second.start()
        first.join()
        second.join()

    def _open_remote(self, host, port):
        """连接目标；返回 (套接字, 建立隧道后已读到的多余字节)。"""
        if self.upstream:
            sock = socket.create_connection(self.upstream, timeout=20)
            sock.sendall(
                f'CONNECT {host}:{port} HTTP/1.1\r\nHost: {host}:{port}\r\n\r\n'.encode('latin-1')
            )
            reader = Reader(sock)
            status = reader.read_line()
            reader.read_headers()
            if b' 200 ' not in status + b' ':
                sock.close()
                raise PackError(f'上游代理拒绝 {host}:{port}')
            return sock, reader.take_buffer()
        address = self._address(host, port)
        return socket.create_connection(address, timeout=20), b''

    def _address(self, host, port):
        mapping = self.resolve.get(host.lower())
        if mapping:
            return mapping[0], mapping[1] or port
        return host, port

    def _origin_context(self):
        with self.lock:
            if self.origin_context is None:
                context = ssl.create_default_context()
                for path in self.trust:
                    context.load_verify_locations(str(path))
                self.origin_context = context
            return self.origin_context

    # -- MITM ------------------------------------------------------------

    def _mitm(self, tls, host, port):
        reader = Reader(tls)
        try:
            request_line = reader.read_line()
        except (EOFError, OSError, PackError):
            return
        parts = request_line.decode('latin-1').split()
        if len(parts) != 3:
            return
        method, target, _ = parts
        header_lines = reader.read_headers()
        headers, ordered = _parse_headers(header_lines)
        body = reader.read_body(headers)
        self._observe_request(host, method, target, ordered, body)
        try:
            status, reason, response_headers, response_body = self._forward(host, port, method, target, ordered, body)
        except (OSError, ssl.SSLError, http.client.HTTPException, PackError) as exc:
            self.diag.write(f'转发失败 {host}{_safe_path(target)}：{type(exc).__name__}')
            tls.sendall(b'HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n')
            return
        self._observe_response(host, target, headers, response_headers, response_body)
        self._write_response(tls, status, reason, response_headers, response_body, method)

    def _forward(self, host, port, method, target, ordered, body):
        connection = _Origin(self._address(host, port), host, self._origin_context())
        try:
            connection.putrequest(method, target, skip_host=True, skip_accept_encoding=True)
            for name, value in ordered:
                if name in HOP_BY_HOP:
                    continue
                connection.putheader(name, value)
            connection.endheaders(body or None)
            response = connection.getresponse()
            payload = response.read()
            return response.status, response.reason, response.getheaders(), payload
        finally:
            connection.close()

    def _write_response(self, tls, status, reason, headers, body, method):
        lines = [f'HTTP/1.1 {status} {reason}'.encode('latin-1')]
        has_length = False
        bodiless = method.upper() == 'HEAD' or status in (204, 304)
        for name, value in headers:
            if name.lower() in HOP_BY_HOP:
                continue
            if name.lower() == 'content-length':
                if bodiless:
                    continue
                has_length = True
            lines.append(f'{name}: {value}'.encode('latin-1'))
        if not bodiless and not has_length:
            lines.append(f'Content-Length: {len(body)}'.encode('latin-1'))
        lines.append(b'Connection: close')
        tls.sendall(b'\r\n'.join(lines) + b'\r\n\r\n' + (b'' if bodiless else body))

    # -- 纯 HTTP（少见，只做基本转发）------------------------------------

    def _plain(self, client, reader, method, target, headers):
        parts = urlsplit(target)
        host, port = parts.hostname, parts.port or 80
        if not host:
            return
        if self._intercept(host):
            with self.lock:
                self.counts['intercepted'] += 1
            self.diag.write(f'{method} http://{host}{_safe_path(parts.path)} 拦截')
            body = reader.read_body(headers)
            self._observe_request(host, method, parts.path + ('?' + parts.query if parts.query else ''), list(headers.items()), body)
            try:
                status, reason, response_headers, response_body = self._forward(
                    host, port, method, parts.path + ('?' + parts.query if parts.query else ''), list(headers.items()), body
                )
            except (OSError, http.client.HTTPException, PackError):
                client.sendall(b'HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n')
                return
            self._observe_response(host, parts.path, headers, response_headers, response_body)
            self._write_response(client, status, reason, response_headers, response_body, method)
            return
        self.diag.write(f'{method} http://{host}{_safe_path(parts.path)} 隧道')
        try:
            remote, remote_prefix = self._open_remote(host, port)
        except (OSError, PackError):
            client.sendall(b'HTTP/1.1 502 Bad Gateway\r\nContent-Length: 0\r\n\r\n')
            return
        try:
            path = parts.path + ('?' + parts.query if parts.query else '')
            lines = [f'{method} {path} HTTP/1.1'.encode('latin-1')]
            for name, value in headers.items():
                if name in ('proxy-connection', 'connection', 'keep-alive'):
                    continue
                lines.append(f'{name}: {value}'.encode('latin-1'))
            body = reader.read_body(headers)
            client.sendall(b'\r\n'.join(lines) + b'\r\n\r\n' + body)
            self._relay(client, remote, b'', remote_prefix)
        finally:
            try:
                remote.close()
            except OSError:
                pass

    # -- 观察 ------------------------------------------------------------

    def _observe_request(self, host, method, target, ordered, body):
        parsed = urlsplit(target)
        query = parse_qs(parsed.query)
        for key in ('u8_token', 'u8Token'):
            values = query.get(key)
            if values and values[0]:
                if self.tokens.set_u8(values[0], '频道入口'):
                    self._exchange_async(values[0])
        for name, value in ordered:
            if name == 'authorization' and value.lower().startswith('bearer '):
                token = value[7:].strip()
                if token:
                    self.tokens.set_access(token, None, '页面请求头')
        if '/api/auth/token' in parsed.path and body:
            try:
                data = json.loads(body.decode('utf-8'))
            except (ValueError, UnicodeDecodeError):
                return
            if isinstance(data, dict) and isinstance(data.get('token'), str):
                if self.tokens.set_u8(data['token'], '换票请求'):
                    self._exchange_async(data['token'])

    def _observe_response(self, host, target, request_headers, response_headers, response_body):
        path = urlsplit(target).path
        if '/api/auth/token' not in path:
            return
        headers = {name.lower(): value for name, value in response_headers}
        raw = _decompress(response_body, headers)
        try:
            packet = json.loads(raw.decode('utf-8'))
            data = packet.get('data') or {}
        except (ValueError, UnicodeDecodeError, AttributeError):
            return
        token = data.get('accessToken')
        if isinstance(token, str) and token:
            self.tokens.set_access(token, data.get('expiresIn'), '换票响应')

    def _exchange_async(self, u8_value):
        if not self.tokens.mark_exchange_start(u8_value):
            return
        threading.Thread(target=self._exchange, args=(u8_value,), daemon=True).start()

    def _exchange(self, u8_value):
        try:
            data = self.exchange(u8_value)
        except PackError as exc:
            self.tokens.mark_exchange_done(u8_value)
            self.tokens.set_error(str(exc))
            self.console.say(f'[换票] 用 u8_token 换票失败：{exc}')
            return
        self.tokens.mark_exchange_done(u8_value)
        token = data.get('accessToken')
        if isinstance(token, str) and token:
            self.tokens.set_access(token, data.get('expiresIn'), '换票')
        else:
            self.tokens.set_error('换票响应缺少 accessToken')

    def exchange(self, u8_value):
        host = API_HOST
        address = self._address(host, 443)
        connection = _Origin(address, host, self._origin_context())
        body = json.dumps({'token': u8_value}).encode('utf-8')
        try:
            connection.putrequest('POST', API_PATH + 'auth/token', skip_host=True, skip_accept_encoding=True)
            connection.putheader('Host', host)
            connection.putheader('Accept', 'application/json')
            connection.putheader('Content-Type', 'application/json')
            connection.putheader('Content-Length', str(len(body)))
            connection.putheader('Connection', 'close')
            connection.endheaders(body)
            response = connection.getresponse()
            payload = response.read()
        except (OSError, ssl.SSLError, http.client.HTTPException) as exc:
            raise PackError(f'无法访问频道接口（{type(exc).__name__}）') from None
        finally:
            connection.close()
        if response.status != 200:
            raise PackError(f'频道接口返回 HTTP {response.status}')
        headers = {'content-encoding': response.getheader('Content-Encoding') or ''}
        try:
            packet = json.loads(_decompress(payload, headers).decode('utf-8'))
        except (ValueError, UnicodeDecodeError):
            raise PackError('频道接口未返回 JSON') from None
        if packet.get('code') != 0 or not isinstance(packet.get('data'), dict):
            raise PackError(f'频道接口业务错误 {packet.get("code")}')
        return packet['data']


class _Origin(http.client.HTTPSConnection):
    """按 --resolve 的映射连接上游，并用系统或 --trust 提供的证书校验。"""

    def __init__(self, address, server_hostname, context):
        super().__init__(address[0], address[1], timeout=20, context=context)
        self._address = address
        self._server_hostname = server_hostname

    def connect(self):
        sock = socket.create_connection(self._address, timeout=20)
        self.sock = self._context.wrap_socket(sock, server_hostname=self._server_hostname)


def _safe_path(path):
    """日志里去掉查询串，避免写入令牌。"""
    return urlsplit(path).path or '/'


# ---------------------------------------------------------------- 启动流程


def parse_resolve(values):
    mapping = {}
    for item in values or []:
        host, _, address = item.partition('=')
        if not host or not address:
            raise PackError(f'--resolve 需要 HOST=地址 形式：{item}')
        hostname, _, port = address.rpartition(':')
        if hostname and port.isdigit():
            mapping[host.lower()] = (hostname, int(port))
        else:
            mapping[host.lower()] = (address, None)
    return mapping


def parse_upstream(value):
    if value == 'direct':
        return None
    if value == 'auto':
        return 'auto'
    host, _, port = value.rpartition(':')
    if not host or not port.isdigit():
        raise PackError(f'--upstream 需要 auto、direct 或 HOST:PORT：{value}')
    return (host, int(port))


def build_parser():
    parser = argparse.ArgumentParser(
        prog='watch_channel_token.py',
        description='监听本地频道会话，持续捕获 /admin 需要的频道 accessToken。',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog=(
            '示例：\n'
            '  python tools/watch_channel_token.py\n'
            '  python tools/watch_channel_token.py --no-proxy-set --port 8088\n'
            '  python tools/watch_channel_token.py --uninstall-ca\n'
        ),
    )
    parser.add_argument('--port', type=int, default=DEFAULT_PORT, help='本地代理端口，默认 8088')
    parser.add_argument('--host', action='append', metavar='HOST', help='要拦截的主机，可重复，默认 ak-webview.hypergryph.com')
    parser.add_argument('--no-proxy-set', action='store_true', help='不修改系统代理，上游按直连处理')
    parser.add_argument('--upstream', default='auto', metavar='TARGET', help='auto|direct|HOST:PORT，默认 auto')
    parser.add_argument('--ca-dir', default=str(DEFAULT_CA_DIR), metavar='DIR', help='证书目录，默认 .local/certs')
    parser.add_argument('--log', default=str(DEFAULT_LOG), metavar='FILE', help='诊断日志，默认 .local/watch-token.log')
    parser.add_argument('--no-clipboard', action='store_true', help='不写入系统剪贴板')
    parser.add_argument(
        '--no-ca-install',
        action='store_true',
        help='不把本地 CA 装入系统受信任根（调试/自测用，需自行信任 ca.pem）',
    )
    parser.add_argument('--install-ca', action='store_true', help='仅安装本地 CA 后退出')
    parser.add_argument('--uninstall-ca', action='store_true', help='仅删除本地 CA 后退出')
    parser.add_argument('--restore', action='store_true', help='恢复上次中断时保存的系统代理后退出')
    parser.add_argument('--resolve', action='append', metavar='HOST=ADDR[:PORT]', help='调试用：覆盖出站解析')
    parser.add_argument('--trust', action='append', metavar='FILE', help='调试用：额外信任的上游 CA')
    return parser


def _state_path(ca_dir):
    return Path(ca_dir).resolve().parent / 'watch-token.proxy.json'


def _save_state(ca_dir, state, port):
    path = _state_path(ca_dir)
    path.parent.mkdir(parents=True, exist_ok=True)
    payload = {'saved': state, 'port': port, 'pid': os.getpid(), 'time': time.time()}
    path.write_text(json.dumps(payload), 'utf-8')


def _load_state(ca_dir):
    path = _state_path(ca_dir)
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text('utf-8'))
    except (OSError, ValueError):
        return None


def _drop_state(ca_dir):
    try:
        _state_path(ca_dir).unlink()
    except OSError:
        pass


def _pid_alive(pid):
    try:
        handle = ctypes.windll.kernel32.OpenProcess(0x1000, False, int(pid))
        if not handle:
            return False
        ctypes.windll.kernel32.CloseHandle(handle)
        return True
    except (AttributeError, OSError, ValueError):
        return False


def restore_saved_proxy(ca_dir, console):
    state = _load_state(ca_dir)
    if not state:
        console.say('没有需要恢复的系统代理记录。')
        return
    saved = state.get('saved')
    if not isinstance(saved, dict):
        _drop_state(ca_dir)
        console.say('系统代理记录无效，已丢弃。')
        return
    write_system_proxy(saved)
    _drop_state(ca_dir)
    console.say('已恢复系统代理。')


def _print_token(listener, tokens, args):
    best = tokens.best()
    if best is None:
        u8_value = tokens.take_u8()
        if u8_value:
            listener.console.say('[换票] 正在用 u8_token 换取 accessToken…')
            try:
                data = listener.exchange(u8_value)
            except PackError as exc:
                tokens.set_error(str(exc))
                listener.console.say(f'[换票] 换票失败：{exc}')
            else:
                token = data.get('accessToken')
                if isinstance(token, str) and token:
                    tokens.set_access(token, data.get('expiresIn'), '换票')
            best = tokens.best()
    if best is None:
        listener.console.say('尚无可用的 accessToken。请在游戏内进入频道，看到动态列表后再按回车。')
        return
    token, left = best
    if left is not None:
        listener.console.say(f'accessToken（剩余 {left} 秒）：')
    else:
        listener.console.say('accessToken（有效期未知）：')
    listener.console.say(token)
    if args.no_clipboard:
        listener.console.say('未写入剪贴板，请手动复制上一行的令牌。')
        return
    try:
        subprocess.run([CLIP], input=(token + '\r\n').encode('ascii'), capture_output=True, check=True)
    except (OSError, subprocess.CalledProcessError):
        listener.console.say('剪贴板写入失败，请手动复制上一行的令牌。')
    else:
        listener.console.say('已复制到剪贴板。')


def _stdin_loop(listener, tokens, args):
    while not listener.stopped.is_set():
        line = sys.stdin.readline()
        if line == '':
            listener.stop()
            return
        text = line.strip()
        if text in ('q', 'quit', 'exit'):
            listener.stop()
            return
        if text in ('s', 'status'):
            listener.console.say(tokens.status())
            listener.console.say(listener.progress())
            continue
        if text in ('c', 'copy'):
            best = tokens.best()
            if best is None:
                listener.console.say('尚无可复制的 accessToken。')
                continue
            try:
                subprocess.run([CLIP], input=(best[0] + '\r\n').encode('ascii'), capture_output=True, check=True)
            except (OSError, subprocess.CalledProcessError):
                listener.console.say('剪贴板写入失败，请按回车重新输出令牌。')
            else:
                listener.console.say('已复制到剪贴板。')
            continue
        _print_token(listener, tokens, args)


def _print_banner(listener, args, saved):
    listener.console.say(f'监听 127.0.0.1:{args.port}，只拦截 {", ".join(listener.hosts)}')
    if args.no_proxy_set:
        listener.console.say('系统代理未改动：请把游戏/浏览器代理指向 127.0.0.1:%d。' % args.port)
    else:
        previous = saved.get('ProxyServer') if saved else None
        listener.console.say(
            f'系统代理已临时指向本程序（原 {previous or "直连"}，退出时恢复）。'
        )
    listener.console.say('游戏内进入频道并看到动态后，回到此处按回车取 accessToken；s 查看状态，q 退出。')


def _install_flow(ca, console):
    ca.install()
    console.say('已信任本地 CA（可随时用 --uninstall-ca 移除）。')
    return 0


def _uninstall_flow(ca_dir, console):
    """按指纹删除证书；证书文件已被删除时退回按名称删除。"""
    cert_path = Path(ca_dir) / 'ca.pem'
    target = CA_SUBJECT
    if cert_path.exists() and x509 is not None:
        try:
            cert = x509.load_pem_x509_certificate(cert_path.read_bytes())
        except (ValueError, OSError):
            cert = None
        if cert is not None:
            target = cert.fingerprint(hashes.SHA1()).hex().upper()
    result = subprocess.run(['certutil', '-user', '-delstore', 'Root', target], capture_output=True)
    refresh_wininet()
    if result.returncode == 0:
        console.say('已从当前用户证书存储移除本地 CA。')
    else:
        console.say('当前用户证书存储里没有找到本地 CA，无需移除。')
    return 0


def _run(args):
    console = Console()
    ca_dir = Path(args.ca_dir)
    if args.restore:
        restore_saved_proxy(ca_dir, console)
        return 0
    if args.uninstall_ca:
        return _uninstall_flow(ca_dir, console)
    ca = Authority.ensure(ca_dir)
    if args.install_ca:
        return _install_flow(ca, console)

    hosts = [host.lower() for host in (args.host or [API_HOST])]
    resolve = parse_resolve(args.resolve)
    upstream = parse_upstream(args.upstream)
    tokens = Tokens(console)
    diag = Diag(args.log)
    saved = None

    stale = _load_state(ca_dir)
    if stale:
        saved_proxy = stale.get('saved')
        if saved_proxy and isinstance(saved_proxy, dict) and not args.no_proxy_set:
            if _pid_alive(stale.get('pid', -1)):
                raise PackError('已有另一个监听器在运行；如需恢复网络可运行 --restore')
            write_system_proxy(saved_proxy)
            _drop_state(ca_dir)
            console.say('检测到上次异常退出，已先恢复系统代理。')
        elif saved_proxy and args.no_proxy_set:
            console.say('检测到上次中断的代理记录，可单独运行 --restore 恢复。')

    if args.no_ca_install:
        console.say('按 --no-ca-install 跳过 CA 安装，请自行信任 ca.pem。')
    elif not ca.installed():
        ca.install()
        console.say('已首次信任本地 CA（可随时用 --uninstall-ca 移除）。')

    if args.no_proxy_set:
        upstream = None
    elif upstream == 'auto':
        current = read_system_proxy()
        server = current.get('ProxyServer')
        if current.get('ProxyEnable') and server:
            address, _, port = server.rpartition(':')
            if address and port.isdigit() and int(port) != args.port:
                upstream = (address.strip(), int(port))
            else:
                upstream = None
        else:
            upstream = None

    listener = Listener(
        args.port,
        hosts,
        resolve,
        ca,
        tokens,
        diag,
        console,
        upstream,
        [Path(path) for path in (args.trust or [])],
    )
    try:
        listener.start()
        if not args.no_proxy_set:
            saved = read_system_proxy()
            _save_state(ca_dir, saved, args.port)
            write_system_proxy(
                {
                    'ProxyEnable': 1,
                    'ProxyServer': proxy_pointing_to(args.port),
                    'ProxyOverride': saved.get('ProxyOverride'),
                }
            )
        _print_banner(listener, args, saved)
        threading.Thread(target=_stdin_loop, args=(listener, tokens, args), name='stdin', daemon=True).start()
        listener.wait()
    except KeyboardInterrupt:
        pass
    finally:
        listener.stop()
        if saved is not None:
            write_system_proxy(saved)
            _drop_state(ca_dir)
            console.say('已恢复系统代理。')
        else:
            console.say('系统代理未改动。')
        console.say(listener.summary())
    return 0


def _ensure_utf8_streams():
    """管道/重定向时固定 UTF-8，避免被系统代码页转坏。"""
    for name in ('stdout', 'stderr'):
        stream = getattr(sys, name)
        encoding = (getattr(stream, 'encoding', '') or '').lower().replace('-', '')
        if encoding and encoding != 'utf8':
            try:
                stream.reconfigure(encoding='utf-8', errors='replace')
            except (AttributeError, ValueError):
                pass


def main(argv=None):
    _ensure_utf8_streams()
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        return _run(args)
    except PackError as exc:
        print(f'错误：{exc}', file=sys.stderr, flush=True)
        return 2
    except KeyboardInterrupt:
        return 0
    except Exception as exc:  # 不把堆栈当作交互体验的一部分
        print(f'错误：{type(exc).__name__}：{exc}', file=sys.stderr, flush=True)
        return 2


if __name__ == '__main__':
    sys.exit(main())
