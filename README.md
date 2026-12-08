# 罗德岛动态频道 · 本地预览

在本目录执行 `python -m http.server 4173 --bind 127.0.0.1`，用 Chrome 打开 http://127.0.0.1:4173/ 。建议横屏，开启硬件加速。直接双击 HTML 无法通过 fetch 读取动态数据。停止服务按 Ctrl+C。

## 文件与数据流

- index.html 加载本地 React 18.3.1、React DOM（react.js、dom.js）、style.css、channel.js 和 app.js。页面的内容安全策略限制资源与网络请求。
- app.js 来自官方 m114Lb9F2RNzXrZy 版本的 index.b5507e.js，保留原版渲染和交互。改动包括本地资源前缀、字体路径、清空 Sentry DSN、将 hd、hw、h_、hE、hS 接入本地用户与数据函数。后续更换版本时这些压缩符号可能变化。
- channel.js 提供本地列表、分类、表情和收藏接口。data/posts.json 初始来自 90 号响应，后续由本地导入工具合并。刷新后恢复快照。无需登录，不使用抓包令牌。
- media 存放动态配图、头像、封面、表情和音乐。部分图片采用频道实际使用的 96 或 600 像素宽版本。assets 存放字体、图标、渐变和背景音乐。
- 160、767、930 开头的脚本和 767 样式由原版运行时按需加载。根目录的 GLB、OTF 与 favicon.png 分别用于场景、字体与站点图标。请保留文件名。

## 验证与限制

检查首屏双列卡片、滚动、打开谬因图片详情、关闭后播放塞壬唱片音乐。已通过频道在线接口确认 25 个表情映射，当前官方分类为空列表。用户昵称为本地占位值。游戏客户端返回、分享等宿主能力未接入。

本目录包含官方程序和素材，仅供本地研究。未取得公开再分发授权。原始抓包位于工程之外，勿将服务根目录设为上级目录。

## 手动更新

在工程外准备好有效的频道会话导出后，双击上级目录的「更新官方素材.bat」，完成后刷新。维护工具和原始抓包都不随网站发布。具体操作见上级 tools/README.md。

- data/posts.json 保存完整的本地动态列表。channel.js 按分类 ID、全部或收藏筛选。收藏操作只影响当前页面内存。
- data/categories.json 与 data/emojis.json 分别提供分类和表情映射。表情以官方编码为键，值为相对于网页入口的文件路径。
- data/authors.json 按名称累计头像。data/backgrounds.json 记录文字背景、封面和渲染参数。data/music.json 收录音频、封面与流体配置。这三份索引供后续创作使用。
- media 下 avatars、emojis、backgrounds、covers、pictures、music 分别存放头像、表情、原始背景、渲染封面、配图和音乐。请与 data 一同保留。
