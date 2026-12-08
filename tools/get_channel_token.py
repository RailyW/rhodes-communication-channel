"""第一步：仅从用户导出的频道会话读取凭据，输出仅供管道消费。"""
import json
import sys
import time
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError

API = 'https://ak-webview.hypergryph.com/sub-server/communication-channel/api/'
PACKS = Path(__file__).resolve().parents[1] / 'network-packages'


class NoRedirect(HTTPRedirectHandler):
    """凭据仅发给官方频道，不跟随重定向。"""
    def redirect_request(self, *args):
        return None


def request(endpoint, body=None, bearer=None):
    """访问固定频道接口，错误信息不输出请求、凭据或用户信息。"""
    headers = {'Accept': 'application/json'}
    if bearer:
        headers['Authorization'] = 'Bearer ' + bearer
    if body:
        headers['Content-Type'] = 'application/json'
    req = Request(API + endpoint, json.dumps(body).encode() if body else None, headers)
    try:
        with build_opener(NoRedirect).open(req, timeout=15) as res:
            packet = json.load(res)
    except HTTPError as exc:
        raise SystemExit(f'{endpoint.split("?")[0]} HTTP {exc.code}') from None
    except (URLError, OSError, ValueError):
        raise SystemExit('频道请求失败或未返回 JSON') from None
    if packet.get('code') != 0:
        raise SystemExit(f'频道业务错误 {packet.get("code")}，未更新。')
    return packet['data']


def token():
    """优先复用未过期的频道响应；否则只拿最近一次频道入口凭据换票一次。"""
    sources = []
    for path in PACKS.rglob('*_ak-webview.hypergryph.com_message.txt'):
        if '] response_' in path.name:
            continue
        with path.open('rb') as f:
            parts = f.readline().split()
        if len(parts) < 2:
            continue
        url = urlsplit(parts[1].decode('ascii', 'ignore'))
        if url.path not in ('/page/communication-channel', '/sub-server/communication-channel/api/user-notice',
                            '/sub-server/communication-channel/api/auth/token'):
            continue
        response = path.with_name(path.name.replace('] request_', '] response_'))
        raw = response.read_bytes() if response.exists() else b''
        dates = [x[5:].strip() for x in raw.splitlines() if x.lower().startswith(b'date:')]
        stamp = parsedate_to_datetime(dates[-1].decode()).timestamp() if dates else path.stat().st_mtime
        if url.path.endswith('/auth/token'):
            try:
                data = json.loads(raw.split(b'\r\n\r\n')[-1])['data']
                if stamp + data['expiresIn'] > time.time() + 60:
                    sources.append((stamp, True, data['accessToken']))
            except (KeyError, ValueError, TypeError):
                continue
        elif 'u8_token' in parse_qs(url.query):
            sources.append((stamp, False, parse_qs(url.query)['u8_token'][0]))
    if not sources:
        raise SystemExit('未发现可用的本地频道会话。')
    _, ready, value = max(sources)
    if ready:
        return value
    print('使用最近一次导出的频道入口凭据向官方频道换票。', file=sys.stderr)
    data = request('auth/token', {'token': value})
    print('换票成功，有效期（秒）', data['expiresIn'], file=sys.stderr)
    return data['accessToken']


if __name__ == '__main__':
    if sys.stdout.isatty():
        raise SystemExit('请通过管道将输出交给 sync_channel.py，避免令牌显示在终端。')
    print(token())
