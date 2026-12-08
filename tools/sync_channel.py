"""第二步：从标准输入接收频道访问令牌，主动拉取完整的在线快照。"""
import json
import sys
import time
from urllib.parse import urlencode, urlsplit

from get_channel_token import API, request
import update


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
    if sys.stdin.isatty():
        raise SystemExit('请用管道传入频道访问令牌。')
    access = sys.stdin.readline().strip()
    if not access:
        raise SystemExit('没有取得频道访问令牌，未更新。')
    update.main(fetch_all(access))
