# 本地工具

日常开发使用仓库根目录的 npm run dev。build.mjs 构建页面和 Worker，dev.mjs 提供同源本地服务，seed.mjs 首次导入快照。手动同步使用 /admin，详见根目录 README。

开发服务使用 dist/dev/，正式构建使用 dist/pages/ 和 dist/worker.js，避免文件重建时覆盖正在上传的产物。构建时逐文件复制 public 下的静态资源，确保 Windows 上已有 dist 目录时也可重复构建。运行 npm run dev 后，服务从 5173 开始尝试监听，端口被占用时依次递增。请使用终端打印的地址。dev.mjs 仅在本机回环地址提供管理入口，不加载管理密码。线上由 Cloudflare Access 保护管理页，本地开发标记不会随构建发布。

update.py 写入 data/posts.json 时将所有动态的 isFavorited 统一设为 false，包含本轮未更新的旧动态。保留 likedBy 中的公开角色，仅由浏览器决定访客是否点过赞。

## 发布

build.mjs 将 public/_worker.js、public/_routes.json 和页面资源复制到 dist/pages，将 worker/index.ts 与依赖打包为 dist/worker.js。根目录执行 `npm run deploy` 先发布独立 Worker，再部署 Pages。seed.mjs 仅在本地开发库首次启动时写入数据，不参与线上部署。

## 创作面板构建

build.mjs 将 src/creator/index.jsx 及其引用的 preview.jsx、export.js 打成 ChannelCreator，放入原频道闭包中，共用页面 React 和 PostCard。创作样式另存为 dist/pages/creator.css，由 index.html 引用。dev.mjs 监听 src 下的修改，Worker 通过只读接口提供作者、背景等索引。无需额外安装前端依赖。

## 自动取令牌（Windows）

watch_channel_token.py 是本地 HTTPS 拦截监听器，可直接取得频道 accessToken。仅支持 Windows（依赖 WinINET 系统代理和当前用户证书存储），需要 Python 3.10+ 和 requirements.txt 中的 cryptography。在仓库根目录运行：

```sh
python tools/watch_channel_token.py
```

首次运行会在 .local/certs/ 生成本地 CA 并通过 certutil 安装到当前用户受信任根（一次性），把 Windows 系统代理临时切到 127.0.0.1:8088，然后启动本地 HTTP 代理。脚本只对 ak-webview.hypergryph.com 做 HTTPS 拦截解析，其它流量按原系统代理或直连隧道转发，不解密、不记录内容。捕获的是频道入口 URL 里的 u8_token、/api/auth/token 的换票结果或页面请求头里的 Bearer 令牌，令牌只保存在内存，不写盘。启动后进入 PC 游戏客户端打开频道，再回终端按回车，脚本输出 accessToken（含剩余有效期）并写入剪贴板，可直接粘贴到 /admin；之后再换一个频道或刷新仍可继续按回车取新的令牌。输入 s 查看状态与已有连接数，c 重新写入剪贴板，q 或 Ctrl+C 退出，退出时恢复原系统代理。日志 .local/watch-token.log 只记主机与状态，不含令牌；.local/ 已在 .gitignore 中。

为保证内嵌浏览器读到新的系统代理，建议先运行监听器再启动游戏；如果游戏已经在运行，先在游戏内关闭频道再重新进入。如果连不上 8088（比如端口被占用），用 --port 换一个即可。

选项：

| 选项 | 说明 |
| --- | --- |
| --port PORT | 本地代理端口，默认 8088 |
| --host HOST | 要拦截的主机，可重复，默认 ak-webview.hypergryph.com |
| --no-proxy-set | 不改系统代理（适合已在模拟器或浏览器里手工配置代理的情况；此时上游为直连） |
| --upstream auto\|direct\|HOST:PORT | 非拦截流量走向，默认 auto（沿用修改前的系统代理），direct 全部直连 |
| --ca-dir DIR | 证书目录，默认 .local/certs |
| --log FILE | 诊断日志，默认 .local/watch-token.log |
| --no-clipboard | 不写剪贴板 |
| --no-ca-install | 不把本地 CA 装入当前用户受信任根（调试/自测用，需自行信任 ca.pem）；只跳过安装，不跳过生成，普通用户不需要 |
| --install-ca | 仅安装本地 CA 后退出 |
| --uninstall-ca | 仅删除本地 CA 后退出；卸载后游戏内频道恢复由官方证书校验 |
| --restore | 恢复上次异常中断时保存的系统代理后退出 |
| --resolve HOST=ADDR[:PORT] | 覆盖出站解析，调试/自测用 |
| --trust FILE | 额外信任上游 CA，调试/自测用 |

注意：

- 一次性 CA 信任有安全含义：只在本机、只对 ak-webview.hypergryph.com 生效。不用时可 --uninstall-ca 删除；CA 私钥在 .local/certs/，已被 Git 忽略，不能提交。
- 只向固定频道域名发送令牌，不接收整份抓包、游戏账号密码或 u8_token 以外的数据；令牌不写浏览器存储、D1、R2，也不记录日志。
- 若游戏内频道打不开或取不到令牌：确认监听器先启动、再进入频道（游戏已运行时关闭频道重新进入）；按 s 看拦截/隧道计数，若计数为 0 说明该客户端没有走系统代理，此方式对它不适用；必要时用 --restore 恢复网络。模拟器（MuMu 等）需要把模拟器 Wi-Fi 代理指向 10.0.2.2:8088，并在模拟器内信任 CA，属于进阶用法。

## 手动/备选流程

原有手动流程仍然可用：日常通过 /admin 粘贴令牌同步（见根目录 README），或运行下面的 sync_channel.py 手动输入令牌更新仓库快照。依赖 Python 3.10+ 和 requirements.txt 中的 Brotli。

在仓库根目录运行 `python tools/sync_channel.py`，按提示手动输入频道 accessToken（不回显），更新仓库 data/、media/ 与 tools/state.json。不再从本地文件查找或换取令牌。不要记录或提交令牌。这个流程会改动仓库快照，不会自动覆盖已初始化的本地 D1 或 R2。

update.py 单独运行时为离线导入入口。channel_cache.py 是旧实验，不参与 Worker 同步。工具目录和网络记录均不应部署。
