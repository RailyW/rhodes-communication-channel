# 罗德岛动态频道

前端使用 Vite、React 18.3.1 和 JSX / TSX，沿用原版 CSS、字体、渲染资源和交互。Node.js 22.13 及以上即可运行，无需 Cloudflare 账号或频道令牌。

## 本地运行

在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

打开终端打印的地址，默认是 [频道首页](http://127.0.0.1:5173/)。如果 5173 已被占用，服务会自动尝试后续端口。建议使用 Chrome 并开启硬件加速。保存前端文件会自动刷新。Ctrl+C 停止服务。

首次启动会把仓库内的六份 JSON 和 media/ 导入本地 Miniflare 的 D1 和 R2。以后沿用 .wrangler/ 中的数据，手动同步不会修改仓库快照。需要重新导入时先停服，把 .wrangler/ 改名备份，再启动。不要直接将仓库根目录作为静态站点发布。

## 横竖屏

首次进入默认竖屏。点击右下角方向按钮切换横竖屏，本站用 localStorage 的 `ricc:orientation:v1` 保存 `portrait` 或 `landscape`。刷新或下次打开时沿用上次选择。浏览器禁止存储时仅在本页生效。

竖屏保持文字正向，宽窗口中双列列表居中收窄。横屏在竖向窗口中将页面顺时针旋转 90°，在横向窗口中直接铺开。调整窗口大小或切换设备模拟时只调整排版，不改变已选方向。

移动浏览器按工具栏之间的实际可见区域计算频道宽高。index.html 的 channel-stage 容纳列表、背景、详情、图片查看器和过渡图层，src/viewport.tsx 将尺寸与旋转状态分发给各组件，src/style.css 负责定位。浏览器根节点保持正向，创作弹窗单独适配。手机横屏以 112 × 60 rem 为布局边界，留出详情面板和两侧按钮的空间。

竖握模拟横屏时，src/style.css 用 `will-change: transform` 提示浏览器分别合成旋转容器、标题栏、分类入口、创建按钮和方向按钮。用 iPhone Safari 验证时，切换方向后先确认控件可见，再点击分类入口。展开菜单时只有「创建动态」应让位，收起后应恢复。仅检查点击是否生效无法发现按钮漏画。

模拟横屏下，src/style.css 对列表详情的暗色遮罩、标题栏、半透明底板和正文单独设置合成提示，创作预览和导出不受影响。在 iOS Safari 和 Chrome 中分别打开图片与文字动态，等动画结束后检查关闭按钮、作者、正文、点赞区和背景明暗，关闭后再打开另一条动态。

src/feed/PostCard.tsx 以图片组件实际使用的封面地址记录加载结果。切换方向时，同一地址继续显示已加载的封面。验证时用高分屏手机在列表和详情间往返，检查连续切换、展开和收起地址栏、横握、竖握以及刷新恢复。

## 点赞与刷新

首次访问时「我的赞」为空。列表和详情页共用同一份点赞状态，取消点赞后会从「我的赞」移除该条动态。公开动态和自创动态都只将已点赞的 ID 数组写入本站 localStorage 的 `ricc:favorites:v1`，不关联游戏账号。不同浏览器配置、域名或端口各自独立，同一浏览器配置下访问同一站点的访客共享记录。清除站点数据会重置点赞。禁用本地存储时，点赞只在当前页面生效。

列表刷新手势复用原版提示「已经是最新啦」，不请求动态、分类或表情。需要读取服务端最新快照时可重新加载网页。

## 创建动态

点击左下角分类开关上方的「创建动态」。说话人可直接输入，点「预设」选择角色会同时带入名字和头像，也可自选头像。Aa 切换署名颜色。在「封面」行切换「文字封面」或「图片封面」。文字封面支持输入标题并选用频道背景或自选背景，图片封面从设备选图。切换时会保留各自的内容。表情会插入正文光标处。输入标签后按回车确认，点击标签上的 × 可删除。

竖屏时预览在上、表单在下，横屏时预览在左、表单在右。预览区可切换「小卡」和「详情弹窗」。也可以点击小卡展开，点详情右上角的 × 返回。两种预览共用当前草稿和点赞状态。

点击「下载 PNG」可直接选择下载小卡或详情弹窗，无需提前切换预览。小卡默认显示两行摘要，打开「显示全文」可导出完整正文。详情图保留弹窗比例和当前滚动位置，背景使用当前封面的模糊效果。

「加入本地频道」将卡片放在全部列表顶部，点卡片可看详情，鼠标悬停在自创卡片上可显示「编辑 / 下载」，触屏点右上角省略号。

左下角选择「我发布的」可单独查看本机作品。已发布的图片、头像、文字、标签和首次发布时间保存在该站点的 IndexedDB，重新打开后仍可编辑。未发布的输入只在当前页面保留。站点不接收玩家图片或文案。清除站点数据会删除本机作品，重要作品请另存 PNG。

「全部」沿用官方返回的列表顺序。发布作品时记下当前第一条官方动态的 ID，作品排在它前面。同一位置的作品按发布时间从新到旧排列。以后官方在列表头部增加内容，旧作品仍在原来的官方动态之前。编辑不改变位置和首次发布时间。

创作面板使用原版 PostCard 组件，具体实现和导出限制见 [创作模块说明](src/creator/README.md)。

## 手动更新

1. 线上打开 [频道管理页](https://rhodes-communication.pages.dev/admin)，输入 Cloudflare Access 白名单里的邮箱，使用邮件中的一次性验证码登录。已登录的会话有效期为 24 小时。
2. 本地开发时直接打开终端显示的地址并进入 /admin。本地只监听回环地址，数据和线上相互独立。两边都无需配置管理密码。
3. 粘贴有效的频道 accessToken，可带 Bearer 前缀。此处不接收整份抓包、游戏账号密码或 u8_token。点击同步，保持当前页打开，完成后刷新频道。

Windows 上推荐先自动取令牌，再回到第 3 步粘贴。在仓库根目录运行 `python tools/watch_channel_token.py`（需要 Python 3.10+ 和 requirements.txt 中的 cryptography）。首次运行会生成并信任本地 CA，把系统代理临时指向 127.0.0.1:8088，只拦截 ak-webview.hypergryph.com；启动后进入 PC 游戏客户端打开频道（建议先启动监听器，游戏已运行则关闭频道重新进入），再回终端按回车，脚本输出 accessToken（含剩余有效期）并复制到剪贴板。输入 q 或 Ctrl+C 退出，退出时恢复原系统代理。一次性 CA 只在本机、只对该域名生效，不用时可 `python tools/watch_channel_token.py --uninstall-ca` 删除；异常中断后可用 `--restore` 恢复系统代理。监听器不把令牌写入日志或仓库，详见 [tools/README.md](tools/README.md)。

不用监听器时，可将自备方式取得的 accessToken 粘贴到第 3 步，或运行 `python tools/sync_channel.py` 手动输入令牌更新仓库快照，update.py 可单独离线导入。以上为手动/备选流程，工具说明见 [tools/README.md](tools/README.md)。

Access 身份用于进入管理页。频道令牌只在本次获取分页时使用，不写入浏览器存储、D1 或 R2。只向固定频道域名发送令牌，拒绝跳转，下载素材不带令牌。不要把真实凭据、.dev.vars 或网络记录提交到仓库。

管理页逐页获取动态，随后每批检查 6 个素材。D1 的 stage 记录临时保存已清理的内容、游标和公开素材地址，仅用于一次同步。请勿多窗口同时操作。同步中断时重新发起即可，失败不发布半套数据，已经补齐的资源可复用。临时记录受 D1 单行大小限制，适用于当前小型频道。

按官方顺序合并同 ID 动态，未返回的旧动态保留在末尾。公开动态不继承游戏账号或历史快照的个人点赞，新动态默认非新消息。保留原动态里的干员点赞名单。游戏客户端专属返回和分享能力保持原状。

## 维护入口

| 文件 | 职责 |
| --- | --- |
| index.html、vite.config.ts、tools/build.mjs | 页面入口、前端分包和构建 |
| src/ChannelPage.jsx、src/main.tsx | 主页、启动和查询缓存 |
| src/providers.jsx、src/viewport.tsx、src/image/geometry.js | 方向偏好、可见区域、坐标换算和频道缩放 |
| src/creator/ | 方向切换按钮、创建与编辑动态、预览和 PNG 下载 |
| src/feed/、src/detail/、src/posts/ | 双列列表、详情、动态转换与收藏 |
| src/music/、src/image/、src/text/ | 音乐、图片、表情与富文本 |
| src/channel.ts | 同源数据接口、IndexedDB 作品读写、列表混排与点赞 |
| src/vendor/runtime.js、public/ | 原包资源加载器、动态代码块、字体、静态素材和 Pages 转发入口 |
| worker/index.ts、data.ts、media.ts | 同源 JSON 和媒体读取，支持音频范围响应 |
| worker/admin.html、admin.ts、sync.ts、upstream.ts | 管理页、鉴权、合并与上游获取 |
| worker/schema.sql、tools/seed.mjs | 初始化 D1 结构及本地快照 |

原始页面来自本地化的 m114Lb9F2RNzXrZy 构建包。前端以 ES 模块导入 React 和各业务组件，入口见 [前端说明](src/README.md)。没有原始 Source Map，部分布局、动效和第三方库保留压缩后的局部命名。对照方式见 [基准说明](BASELINE.md)，分析后续官方包变化见 [本地工具](tools/README.md)。

public/assets/fonts/SourceHanSansCN-Bold.woff2 已对 WOFF2 内部数据做无损 Brotli 重压缩，避免 Pages 沿用首次上传时被截断的缓存。解压后的字体数据与原文件逐字节相同。

## 构建

- `npm run typecheck` 检查前端 TypeScript 和 Worker。普通 JS / JSX 允许混用，由 Vite 打包。
- `npm run build` 在本地用 Vite 输出 dist/pages/ 和 Pages 转发入口，用 esbuild 输出 dist/worker.js。不会执行部署。
- `npm run build:preview` 单独生成 dist/preview/，携带仓库中的 data/ 和 media/ 快照，移除后台转发和管理入口。

## Pages 开发预览

Git 开发分支为 `dev/react`。使用 `npm run deploy:dev` 上传纯静态产物到 Pages 的 `dev` 预览分支，对应 [开发预览](https://dev.rhodes-communication.pages.dev/)。需要已登录的 Wrangler 4。预览与生产数据相互独立，作品、点赞和方向偏好也因域名不同而分开保存。预览页面不会同步线上新增动态，更新快照后需要重新构建预览。

## Cloudflare 部署

[频道首页](https://rhodes-communication.pages.dev/) 由 Pages 提供。Pages、独立 Worker、D1 和私有 R2 桶均命名为 `rhodes-communication`。根目录 wrangler.jsonc 只在 Pages 生产环境中绑定后台。public/_routes.json 选中 /data/*、/media/*、/admin 和 /admin/*，public/_worker.js 将原始请求交给 Worker。后台的 workers.dev 地址与预览地址均已关闭。

安装 Wrangler 4 并登录对应账号后，在仓库根目录运行 `npm run deploy`。命令构建当前工作区，先更新 Worker，再上传 dist/pages 到 Pages 的 main 生产分支。不会推送 Git，也不会用本地快照覆盖线上 D1 或 R2。首次部署已从本地已发布的频道库初始化，后续更新数据使用线上管理页。本地启动、构建不会修改云端。

Access 应用 `rhodes-communication-admin` 保护生产域名下 /admin 及其子路径。仅启用邮箱一次性验证码，管理员邮箱在 Access 的 Allow 策略中维护。新增域名时先配置相应的 Access 路径，再开放管理入口。更换应用或团队时同步更新 worker/wrangler.jsonc 的签发方和应用标识。详见 [后台说明](worker/README.md)。

本项目包含官方程序和素材，仅供研究。未取得公开再分发授权，公开使用前请确认许可范围。
