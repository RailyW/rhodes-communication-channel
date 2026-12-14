# 频道后台

独立 Worker 通过 Pages 的 CHANNEL 服务绑定提供同源接口。线上不开放 Worker 直连地址。D1 与 R2 仅绑定到后台，不向浏览器分发数据库或存储凭据。

## 文件与请求

- index.ts 将 /admin 和全部子路径交给 admin.ts，其余路径仅读取指定的 JSON 和媒体。
- data.ts 定义环境绑定和 D1 查询，schema.sql 创建 posts、metadata 两张表。列表按 sort_order 排序，个人点赞由浏览器决定。
- media.ts 只读 MEDIA 桶内的频道资源，支持音频分段读取、HEAD 和 ETag。
- admin.html 展示状态和手动同步表单。html.d.ts 声明 HTML 文本导入，构建时内联到后台包。
- admin.ts 校验 Cloudflare Access 后才处理管理页、状态查询和同步。同步额外校验来源和 JSON 类型。
- sync.ts 分批获取频道动态与素材，完成后在 D1 中发布。upstream.ts 负责固定上游请求、数据清理与素材复制。
- wrangler.jsonc 指定后台包、D1、R2 和 Access 应用信息。仓库根目录的 wrangler.jsonc 负责 Pages 的生产绑定。

## 身份与发布

Cloudflare Access 的自托管应用覆盖 rhodes-communication.pages.dev/admin 及子路径。仅允许已配置的管理员邮箱使用一次性验证码。后台通过 jose 校验 Cf-Access-Jwt-Assertion 的签名、签发方、应用、有效期与邮箱声明。缺少有效凭据时拒绝访问。频道令牌仅用于向上游获取内容。

本地 npm run dev 由 tools/dev.mjs 为 Miniflare 注入 LOCAL_DEV，限定 HTTP 回环地址。该标记不能配置到线上。本地库和线上库相互独立。

根目录运行 npm run deploy 更新代码。新建环境须先配置 Access、D1 表结构和 R2 素材，再配置服务绑定。常规发布不重置数据。验证时检查首页、/data/posts.json 和音频范围请求，确认未登录访问 /admin、/admin/api/status 和 /admin/api/sync 都会进入 Access，部署独立地址不能匿名访问管理接口。
