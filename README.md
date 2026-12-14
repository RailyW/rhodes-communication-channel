# 罗德岛动态频道

本地开发版沿用 React 18.3.1、原版 CSS、字体、渲染资源和交互。Node.js 22.13 及以上即可运行，无需 Cloudflare 账号或频道令牌。

## 本地运行

在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

打开终端打印的地址，默认是 [频道首页](http://127.0.0.1:5173/)。如果 5173 已被占用，服务会自动尝试后续端口。建议使用 Chrome 横屏并开启硬件加速。保存源码后刷新浏览器。Ctrl+C 停止服务。

首次启动会把仓库内的六份 JSON 和 media/ 导入本地 Miniflare 的 D1 和 R2。以后沿用 .wrangler/ 中的数据，手动同步不会修改仓库快照。需要重新导入时先停服，把 .wrangler/ 改名备份，再启动。不要直接将仓库根目录作为静态站点发布。

## 创建动态

点击左下角分类开关上方的「创建动态」。说话人可直接输入，点「预设」选择角色会同时带入名字和头像，也可自选头像。Aa 切换署名颜色。选择「文字封面」后输入标题，选用频道背景或自选背景。选择「图片封面」后从设备上传图片。表情会插入正文光标处。输入标签后按回车确认，点击标签上的 × 可删除。

「下载 PNG」只导出卡片，默认沿用频道的两行摘要，打开右侧正文旁的「显示全文」可展开再下载。「加入本地频道」将卡片放在全部列表顶部，点卡片可看详情，点「编辑 / 下载」可继续修改。作品只在当前页面内存中保留，刷新或关闭页面前请先下载。站点不接收玩家图片或文案。

创作面板使用原版 PostCard 组件，具体实现和导出限制见 [创作模块说明](src/creator/README.md)。

## 手动更新

1. 在项目根目录新建已被 Git 忽略的 .dev.vars，写入一行 `ADMIN_SECRET=自行生成的随机长密码`，替换示例值后重启。也可以直接设置同名环境变量。未配置时管理入口关闭。
2. 在实际启动地址后加上 `/admin` 打开管理页，浏览器弹窗中输入用户名 `admin` 和上述密码。线上只应通过 HTTPS 使用。
3. 粘贴有效的频道 accessToken，可带 Bearer 前缀。此处不接收整份抓包、游戏账号密码或 u8_token。点击同步，保持当前页打开，完成后刷新频道。

Windows 上推荐先自动取令牌，再回到第 3 步粘贴。在仓库根目录运行 `python tools/watch_channel_token.py`（需要 Python 3.10+ 和 requirements.txt 中的 cryptography）。首次运行会生成并信任本地 CA，把系统代理临时指向 127.0.0.1:8088，只拦截 ak-webview.hypergryph.com；启动后进入 PC 游戏客户端打开频道（建议先启动监听器，游戏已运行则关闭频道重新进入），再回终端按回车，脚本输出 accessToken（含剩余有效期）并复制到剪贴板。输入 q 或 Ctrl+C 退出，退出时恢复原系统代理。一次性 CA 只在本机、只对该域名生效，不用时可 `python tools/watch_channel_token.py --uninstall-ca` 删除；异常中断后可用 `--restore` 恢复系统代理。监听器不把令牌写入日志或仓库，详见 [tools/README.md](tools/README.md)。

不用监听器时，可将自备方式取得的 accessToken 粘贴到第 3 步，或运行 `python tools/sync_channel.py` 手动输入令牌更新仓库快照，update.py 可单独离线导入。以上为手动/备选流程，工具说明见 [tools/README.md](tools/README.md)。

管理员密码与频道令牌用途不同。浏览器可能缓存管理员登录状态。频道令牌只在本次获取分页时使用，不写入浏览器存储、D1 或 R2。只向固定频道域名发送令牌，拒绝跳转，下载素材不带令牌。不要把真实凭据、.dev.vars 或网络记录提交到仓库。

管理页逐页获取动态，随后每批检查 6 个素材。D1 的 stage 记录临时保存已清理的内容、游标和公开素材地址，仅用于一次同步。请勿多窗口同时操作。同步中断时重新发起即可，失败不发布半套数据，已经补齐的资源可复用。临时记录受 D1 单行大小限制，适用于当前小型频道。

按官方顺序合并同 ID 动态，未返回的旧动态保留在末尾。保留已有快照的初始收藏，新动态默认未收藏和非新消息，不公开本次账号的收藏状态。访客的收藏仅在当前页面内存生效。游戏客户端专属返回和分享能力保持原状。

## 维护入口

| 文件 | 职责 |
| --- | --- |
| src/order.json、tools/build.mjs | 应用源码顺序、构建入口 |
| src/channel-page.js、src/bootstrap.js | 主页、启动和查询缓存 |
| src/feed/、src/detail/、src/posts/ | 双列列表、详情、动态转换与收藏 |
| src/music/、src/image/、src/text/ | 音乐、图片、表情与富文本 |
| src/channel.js | 原有 window.channel 数据接口 |
| src/vendor/runtime.js、public/ | 原包运行时、动态代码块、React、字体与静态素材 |
| worker/index.ts、data.ts、media.ts | 同源 JSON 和媒体读取，支持音频范围响应 |
| worker/admin.html、admin.ts、sync.ts、upstream.ts | 管理页、鉴权、合并与上游获取 |
| worker/schema.sql、tools/seed.mjs | 初始化 D1 结构及本地快照 |

源码由本地化的官方 m114Lb9F2RNzXrZy 构建包恢复。缺少原始 Source Map，部分局部变量与第三方模块仍为压缩名称。src/order.json 列出的脚本共享原闭包，按顺序拼回运行时的 CHANNEL_SOURCE 标记。新增文件要加入列表，注意共享作用域内的名称。保留编译后的 JSX 调用和原始样式顺序。参照 [原版基准](BASELINE.md) 查看对照方式。

## 构建

`npm run build` 生成 dist/pages/ 和 dist/worker.js。前者只包含展示站静态文件，后者包含管理页及 API。使用 Miniflare 直接运行 Worker，通过 esbuild 打包后端。前端的创作模块由 esbuild 编译 JSX，原版脚本继续按原顺序拼接。可用 `npx tsc --noEmit` 检查 Worker 类型。

后续云端部署时将 /data/*、/media/*、/admin 和 /admin/* 同源路由到 Worker，绑定 DB（D1）、MEDIA（R2）及 ADMIN_SECRET。云端数据库和素材需单独初始化。本地启动、构建均不会部署或修改云端。

本项目包含官方程序和素材，仅供研究。未取得公开再分发授权，请在公开上线前确认许可范围。
