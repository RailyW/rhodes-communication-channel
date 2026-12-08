"""手动输入频道访问令牌，主动拉取完整的在线快照。"""
import json
import sys
import time
from urllib.parse import urlencode, urlsplit

from getpass import getpass
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError
import update


API = 'https://ak-webview.hypergryph.com/sub-server/communication-channel/api/'


class NoRedirect(HTTPRedirectHandler):
    """凭据仅发给官方频道，不跟随重定向。"""
    def redirect_request(self, *args):
        return None


def request(endpoint, bearer):
    """访问固定频道接口，错误信息不输出请求、凭据或用户信息。"""
    headers = {'Accept': 'application/json'}
    headers['Authorization'] = 'Bearer ' + bearer
    req = Request(API + endpoint, headers=headers)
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


def fetch_all(bearer):
    """先拉完三类数据，任一请求或游标异常时不写入半套索引。"""
    rows = []
    def fetch(key, query=''):
        data = request(key + query, bearer=bearer)
        if not isinstance(data.get(key), dict if key == 'emojis' else list):
            raise SystemExit(f'{key} 响应结构异常')
        url = urlsplit(API + key + query)
        rows.append((time.time(), url.hostname, url, json.dumps({'code': 0, 'data': data}).encode()))
        print(f'在线 {key}  {len(data[key])} 条')
        return data

    fetch('categories')
    fetch('emojis')
    params = {'category': 'all', 'limit': 20}
    seen = set()
    while True:
        page = fetch('posts', '?' + urlencode(params))
        if page.get('hasMore') is False:
            break
        cursor = page.get('nextCursor')
        if not cursor or cursor in seen:
            raise SystemExit('分页游标缺失或重复，未更新。')
        seen.add(cursor)
        params['cursor'] = cursor
    return rows


if __name__ == '__main__':
    access = (getpass('频道 accessToken（输入不回显）: ') if sys.stdin.isatty()
              else sys.stdin.readline()).strip()
    access = access.removeprefix('Bearer ').strip()
    if not access or any(c.isspace() for c in access):
        raise SystemExit('请提供有效的频道访问令牌。')
    update.main(fetch_all(access))
