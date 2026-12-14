"""手动导入罗德岛频道的 HTTP 记录。只访问公开静态素材，不使用请求头或登录信息。"""
import gzip


import json
import re
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from urllib.request import urlopen
from urllib.error import URLError

import brotli

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT
DATA = WEB / 'data'
CDN = 'https://web.hycdn.cn/arknights/webview/communication_channel/'
FOLDERS = {'character-avatar': 'avatars', 'avatars': 'avatars', 'emoji': 'emojis',
           'text-cover': 'backgrounds', 'text-cover-render': 'covers',
           'post-image': 'pictures', 'post-music': 'music'}


def read(name, default):
    """读取已有索引，首次运行时使用传入的空列表或字典。"""
    path = DATA / (name + '.json')
    return json.loads(path.read_text('utf-8')) if path.exists() else default


def write(name, value):
    """仅在内容变化时替换单个文件，避免中断时留下半截 JSON。"""
    path = DATA / (name + '.json')
    raw = (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode()
    if not path.exists() or path.read_bytes() != raw:
        temp = path.with_suffix('.tmp')
        temp.write_bytes(raw)
        temp.replace(path)


def records():
    """按目录、编号、域名配对。只读请求首行，按响应时间顺序处理各批次。"""
    rows = []
    pairs = 0
    for req in sorted((ROOT / 'network-packages').rglob('*] request_*_message.txt')):
        res = req.with_name(req.name.replace('] request_', '] response_', 1))
        if not res.exists():
            continue
        pairs += 1
        with req.open('rb') as stream:
            line = stream.readline().split()
        if len(line) < 2 or line[0] != b'GET':
            continue
        host = req.name.split('] request_')[1].removesuffix('_message.txt')
        if host not in ('web.hycdn.cn', 'ak-webview.hypergryph.com'):
            continue
        url = urlsplit(line[1].decode('ascii', 'replace'))
        with res.open('rb') as stream:
            status = stream.readline().split()
            if status[1:2] != [b'200']:
                continue  # 304 无正文，沿用旧索引。
            headers = {}
            for header in stream:
                if not header.strip():
                    break
                key, _, val = header.partition(b':')
                headers[key.lower()] = val.strip()
            offset = stream.tell()
        date = headers.get(b'date')
        stamp = parsedate_to_datetime(date.decode()).timestamp() if date else res.stat().st_mtime
        number = int(req.name.split(']')[0][1:])
        rows.append((stamp, number, res, host, url, offset, headers.get(b'content-encoding')))
    print('HTTP 请求响应对', pairs)
    for stamp, _, res, host, url, offset, encoding in sorted(rows):
        with res.open('rb') as stream:
            stream.seek(offset)
            body = stream.read()
        try:
            if body.startswith(b'\x1f\x8b'):
                body = gzip.decompress(body)
            elif encoding == b'br':
                body = brotli.decompress(body)
        except (OSError, EOFError, brotli.error):
            print('跳过损坏的响应', res.name)
            continue
        yield stamp, host, url, body


def local(url):
    """把同一素材的宽度变体归入相同路径，只接受频道下的已知文件名。"""
    match = re.fullmatch(re.escape(CDN) + r'(?:imports/)?([\w-]+)/(?:v\d+/)?([\w-]+)\.(png|jpg|jpeg|webp|mp3)', url)
    if not match or match[1] not in FOLDERS:
        return None
    stem = re.sub(r'-w\d+$', '', match[2])
    return f'media/{FOLDERS[match[1]]}/{stem}.{match[3]}'


def save_media(path, body):
    """按文件签名排除 CDN 错误页，已有资源不重复写入。"""
    dest = WEB / path
    if dest.exists() or not (body.startswith((b'\x89PNG', b'\xff\xd8', b'RIFF', b'ID3'))
                             or (body[:1] == b'\xff' and body[1:2] >= b'\xe0')):
        return
    dest.parent.mkdir(exist_ok=True, parents=True)
    dest.write_bytes(body)


def convert(value, sources):
    """递归本地化动态引用，只保留不带查询参数的静态地址用于补图。"""
    if isinstance(value, list):
        return [convert(item, sources) for item in value]
    if isinstance(value, dict):
        return {k: v if k in ('content', 'title', 'coordinateText') else convert(v, sources)
                for k, v in value.items()
                if k.lower() not in {'token', 'accesstoken', 'cookie', 'authorization', 'uid'}}
    if isinstance(value, str) and value.startswith(('https://', 'http://')) and not any(c.isspace() for c in value):
        url = value.split('?')[0]
        path = local(url)
        if path:
            sources[path] = url
            return path
        # 未识别的外部地址不写入网页，避免留下签名或其他查询凭据。
        print('未识别的媒体路径，暂不导入该地址')
        return ''
    return value


def fill(sources):
    """优先使用已导入的抓包图片，仅为缺失资源请求无凭据的 CDN 地址。"""
    missing = 0
    for path, url in sources.items():
        if local(url) != path:
            continue
        width = {'avatars': 96, 'emojis': 128, 'pictures': 600, 'backgrounds': 600}.get(path.split('/')[1])
        choices = [url]
        if width:
            choices.append(url.replace(Path(url).suffix, f'-w{width}' + Path(url).suffix))
        for address in choices:
            if (WEB / path).exists():
                break
            try:
                with urlopen(address, timeout=8) as response:
                    save_media(path, response.read())
            except (URLError, OSError):
                continue
        if not (WEB / path).exists():
            missing += 1
            print('缺失素材', path)
    print('缺失媒体文件', missing)
    return missing


def collect(posts, authors, backgrounds, music):
    """分别累计头像、文字背景预设和音乐模板。旧动态修改时仍保留历史素材。"""
    for post in posts:
        for person in [post['author'], *(post.get('likedBy') or [])]:
            if not isinstance(person, dict) or not person.get('name') or not person.get('avatar'):
                continue
            avatars = authors.setdefault(person['name'], [])
            if person['avatar'] not in avatars:
                avatars.append(person['avatar'])
        params = post.get('coverParams') or {}
        if post['type'] == 'text':
            preset = {k: v for k, v in params.items() if k not in ('coordinateText', 'type')}
            preset['renderedCover'] = post.get('coverUrl')
            if preset not in backgrounds:
                backgrounds.append(preset)
        for asset in post.get('assets', []):
            if asset.get('type') == 'music':
                item = {**asset, **params, 'title': post.get('title')}
                if item not in music:
                    music.append(item)


def main(rows=None):
    """合并本次及历史批次。时间戳与补图地址留在工具目录，不随网页发布。"""
    DATA.mkdir(exist_ok=True)
    state_file = Path(__file__).with_name('state.json')
    state = json.loads(state_file.read_text('utf8')) if state_file.exists() else {}
    sources = state.setdefault('sources', {})
    times = state.setdefault('times', {})
    posts = {p['id']: p for p in read('posts', {'posts': []})['posts']}
    authors = {a['name']: a['avatars'] for a in read('authors', [])}
    emojis, categories = read('emojis', {}), read('categories', [])
    backgrounds, music = read('backgrounds', []), read('music', [])

    def counts():
        """按最终索引计数，同一批次重复出现的资源只统计一次。"""
        return {'动态': len(posts), '作者': len(authors), '头像': sum(map(len, authors.values())),
                '表情': len(emojis), '背景预设': len(backgrounds), '音乐': len(music),
                '媒体文件': sum(p.is_file() for p in (WEB / 'media').rglob('*'))}

    before = counts()
    pages = {}
    version = None
    for stamp, host, url, body in (records() if rows is None else rows):
        if host == 'web.hycdn.cn':
            path = local('https://' + host + url.path)
            if path:
                save_media(path, body)
            continue
        if url.path == '/page/communication-channel':
            version = re.findall(r'/([^/"]+)/communication_channel/(index\.[\w-]+\.(?:js|css))', body.decode('utf8', 'replace'))
            continue
        api = url.path.removeprefix('/sub-server/communication-channel/api/')
        if api not in ('posts', 'categories', 'emojis'):
            continue
        try:
            payload = json.loads(body)
        except ValueError:
            print('跳过不完整的 JSON', api)
            continue
        if not isinstance(payload, dict) or payload.get('code') != 0:
            continue
        data = payload.get('data')
        if not isinstance(data, dict) or not isinstance(data.get(api), dict if api == 'emojis' else list):
            print('跳过不完整的数据', api)
            continue
        if api == 'posts' and any(not isinstance(p, dict) or not {'id','author','type','content','assets','categories'} <= p.keys() for p in data[api]):
            print('跳过字段不完整的动态页')
            continue
        if api == 'emojis' and not all(isinstance(v, str) for v in data[api].values()):
            continue
        items = convert(payload['data'][api], sources)
        if api == 'posts':
            collect(items, authors, backgrounds, music)
            query = parse_qs(url.query)
            ids = []
            for post in items:
                key = post['id']
                ids.append(key)
                if stamp >= times.get(key, 0) or key not in posts:
                    posts[key] = post
                    times[key] = stamp
            # 只按「全部」列表重排；使用游标连接分页，未出现在新页中的旧动态仍保留。
            if query.get('category', ['all'])[0] == 'all':
                cursor = query.get('cursor', [''])[0]
                pages[cursor] = (ids, payload['data'].get('nextCursor'), stamp)
        elif api == 'emojis':
            for code, path in items.items():
                if stamp >= times.get('emoji:' + code, 0):
                    emojis[code] = path
                    times['emoji:' + code] = stamp
        elif stamp >= times.get('categories', 0):
            categories = items
            times['categories'] = stamp

    if '' in pages and pages[''][2] >= times.get('list', 0):
        times['list'] = pages[''][2]
        order = []
        cursor = ''
        while cursor in pages:
            ids, cursor, _ = pages.pop(cursor)
            order.extend(ids)
        posts = {key: posts[key] for key in [*order, *posts]}
    missing = fill(sources)
    # 公开快照不保留导入账号的点赞，包括本次未更新的历史动态。
    for post in posts.values():
        post['isFavorited'] = False
    write('posts', {'posts': list(posts.values()), 'nextCursor': None, 'hasMore': False})
    write('authors', [{'name': name, 'avatars': paths} for name, paths in authors.items()])
    write('emojis', emojis)
    write('categories', categories)
    write('backgrounds', backgrounds)
    write('music', music)
    state_file.write_text(json.dumps(state, indent=2), 'utf8')
    for label, count in counts().items():
        print(f'{label}  {count - before[label]:+d}  共 {count}')
    codes = set(re.findall(r':([\w-]{2,32}):', '\n'.join(p.get('content') or '' for p in posts.values())))
    if codes - emojis.keys():
        print('缺少表情映射', ', '.join(sorted(codes - emojis.keys())))
    if version:
        changed = any(build != 'm114Lb9F2RNzXrZy' or file not in ('index.b5507e.js', 'index.b74254.css')
                      for build, file in version)
        print('发现其他前端版本，未覆盖本地程序' if changed else '前端版本未变化', version)
    if missing:
        raise SystemExit('索引已更新，但仍有缺失媒体。')
    print('更新完成，请刷新页面。')


if __name__ == '__main__':
    main()
