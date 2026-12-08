# 本地工具

日常开发使用仓库根目录的 npm run dev。build.mjs 构建页面和 Worker，dev.mjs 提供同源本地服务，seed.mjs 首次导入快照。手动同步使用 /admin，详见根目录 README。

旧版 Python 工具可选，依赖 Python 3.10+ 和 requirements.txt 中的 Brotli。在仓库根目录运行 `python tools/get_channel_token.py | python tools/sync_channel.py`，从已忽略的 network-packages/ 读取自行导出的有效频道会话，更新仓库 data/、media/ 与 tools/state.json。不要单独输出、记录或提交令牌。这个流程会改动仓库快照，不会自动覆盖已初始化的本地 D1 或 R2。

update.py 单独运行时为离线导入入口。channel_cache.py 是旧实验，不参与 Worker 同步。工具目录和网络记录均不应部署。
