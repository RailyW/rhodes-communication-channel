"""只读提取 PC 频道网页已缓存的公开内容，不访问账号、Cookie 或令牌。"""
import gzip
import json
import os
import re
import struct
from pathlib import Path
from urllib.parse import urlsplit

import brotli

BASE = Path(os.environ['LOCALAPPDATA']) / 'PlatformProcess'
HOST = 'ak-webview.hypergryph.com'
API = 'https://' + HOST + '/sub-server/communication-channel/api/'


def stream(entry, index):
    """读取 Chromium blockfile 的响应头或正文，支持独立文件和三种块大小。"""
    size = struct.unpack_from('<i', entry, 40 + index * 4)[0]
    addr = struct.unpack_from('<I', entry, 56 + index * 4)[0]
    kind = (addr >> 28) & 7
    if kind == 0:
        path = BASE / 'Cache' / f'f_{addr & 0xfffffff:06x}'
        offset = 0
    else:
        block = {2: 256, 3: 1024, 4: 4096}[kind]
        path = BASE / 'Cache' / f'data_{(addr >> 16) & 255}'
        offset = 8192 + block * (addr & 65535)
    with path.open('rb') as file:
        file.seek(offset)
        return file.read(size)


def pages():
    """只取全部动态及其分页。收藏是个人视图，不能拿来覆盖公开动态列表。"""
    path = BASE / 'Cache/data_1'
    if not path.exists():
        return
    raw = path.read_bytes()
    for match in re.finditer(re.escape((API + 'posts').encode()), raw):
        start = match.start() - 96
        if start < 8192 or (start - 8192) % 256:
            continue
        entry = raw[start:start + 1024]
        try:
            length = struct.unpack_from('<i', entry, 32)[0]
            url = urlsplit(entry[96:96 + length].decode())
            if 'category=favorites' in url.query or url.path != urlsplit(API + 'posts').path:
                continue
            header = stream(entry, 0)
            # 使用响应时间，避免把首次创建缓存条目的时间误当作内容更新时间。
            stamp = struct.unpack_from('<q', header, 16)[0] / 1e6 - 11644473600
            body = stream(entry, 1)
            if body.startswith(b'\x1f\x8b'):
                body = gzip.decompress(body)
            elif not body.lstrip().startswith(b'{'):
                body = brotli.decompress(body)
            if json.loads(body).get('code') == 0:
                yield stamp, HOST, url, body
        except (OSError, ValueError, KeyError, struct.error, brotli.error, EOFError):
            print('动态缓存正在写入或格式不兼容，保留已有数据。')


def metadata():
    """在频道来源下查找完整的表情和分类 JSON，忽略未写完的记录。"""
    folder = BASE / 'QtWebEngine/Default/Local Storage/leveldb'
    for path in sorted(folder.glob('*.log'), key=lambda p: p.stat().st_mtime):
        raw = path.read_bytes()
        for name, key in [('emojis', 'emoji'), ('categories', 'category')]:
            marker = f'_https://{HOST}\x00\x01ricc:{key}-cache:v1'.encode()
            for match in re.finditer(re.escape(marker), raw):
                start = raw.find(b'{', match.end(), match.end() + 12)
                if start < 0:
                    continue
                try:
                    obj, _ = json.JSONDecoder().raw_decode(raw[start:start+1048576].decode('utf8', 'replace'))
                    items = obj[name]
                except (ValueError, KeyError):
                    continue
                body = json.dumps({'code': 0, 'data': {name: items}}).encode()
                yield path.stat().st_mtime, HOST, urlsplit(API + name), body


def cached_records():
    """转换成与手动导入相同的记录格式，客户端未运行时也可读取上次快照。"""
    for source in (pages, metadata):
        try:
            rows = list(source())
            print('游戏缓存', '动态页' if source == pages else '表情及分类记录', len(rows))
            yield from rows
        except OSError:
            print('暂时无法读取游戏缓存，请关闭频道后重试。')
