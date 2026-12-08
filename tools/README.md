# 频道在线同步

在上级目录双击「更新官方素材.bat」。依赖 Python 3.10+ 和 requirements.txt 中的 Brotli。命令行等价调用为 `python tools/get_channel_token.py | python tools/sync_channel.py`。不要把第一步的输出重定向到日志或文件。

## 两个独立入口

- get_channel_token.py 在 network-packages 中识别用户导出的频道入口、user-notice 或 auth/token 请求响应。支持拆分和 Session TXT。按时间选取凭据，已有近期频道访问令牌时可直接传递，否则通过官方频道 auth/token 换票。标准输出仅传递访问令牌，状态信息走标准错误。没有接入客户端自动导出，新登录不会自动替换旧抓包。
- sync_channel.py 从标准输入读一行频道访问令牌，在线请求 categories、emojis 和 posts。按 category=all 与 nextCursor 翻页，直到 hasMore 为 false。鉴权失败或游标异常直接停止，不读取客户端内容缓存。令牌只发送给频道 API，不附加到 CDN 请求。

## 资源与维护

update.py 负责把在线响应合并到工程 data 和 media，按动态 ID 更新并保留历史素材。state.json 保存版本时间与公开素材 URL。单独运行 update.py 为旧版离线 TXT 导入入口。channel_cache.py 是此前的缓存实验，在线流程未导入该模块。不要部署 network-packages、工具或身份凭据。网站只需要工程目录。

验证时检查在线返回数量和缺失媒体数。新增为零仅表示与已有素材一致。若换票失败，需要新的有效频道会话导出，程序不会代替玩家登录。
