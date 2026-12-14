# 频道前端

入口是根目录 index.html 和 main.tsx。React 18.3.1 和 React DOM 来自 npm，Vite 根据显式 import 建立模块依赖。新增组件直接在使用处导入。保留上游 CSS 的类名、顺序和关键帧，原版选择器与动态加载资源仍需要配套。

## 入口与数据流

- main.tsx 初始化字体、查询缓存和 React 根节点，依次挂载设备能力、布局、流体封面和音频上下文。列表成功后同步详情缓存。
- ChannelPage.jsx 连接查询、分页、首屏动画、分类和作品保存。选中卡片时冻结来源信息，详情退出后清除选择。
- ChannelContext.ts 定义方向和共享状态，providers.jsx 读取方向偏好、安全边距并提供布局上下文。viewport.tsx 把可见区域换算到频道坐标系。
- channel.ts 对接同源快照、IndexedDB 作品和本地点赞。浏览器发布后使列表缓存失效，再按官方位置和作品时间混排。
- i18n.js 提供频道翻译与错误码。style.css 保留上游样式和末尾的移动端修正，创作样式在其后加载。

## 组件索引

| 模块 | 修改入口 |
| --- | --- |
| [启动](startup/README.md) | 背景、设备能力、首屏加载和缩放 |
| [组件](components/README.md) | 标题栏、分类、头像和滚动组件 |
| [列表](feed/README.md) | 双列测量、小卡、分页与刷新 |
| [数据](posts/README.md) | 类型、转换、分类、表情和点赞 |
| [详情](detail/README.md) | 开合阶段、来源交接、正文和曲目 |
| [图片](image/README.md) | 查看器、轮播、手势及坐标换算 |
| [音乐](music/README.md) | 背景音乐、播放器和动态封面 |
| [文字](text/README.md) | 富文本、表情和排版测量 |
| [创作](creator/README.md) | 编辑器、两种预览、保存和 PNG 导出 |
| [宿主](bridge/README.md) | 宿主调用与资源表 |
| [依赖](vendor/README.md) | 原包依赖、资源注册和按需加载 |

## 维护与验证

前端类型配置在 tsconfig.app.json。核心模型、入口、视口、小卡和详情状态机使用 TypeScript，保留的 JS / JSX 模块允许渐进迁移。涉及接口变更时先看 posts/types.ts 与 posts/model.ts，再检查列表、详情和创作预览。原包运行时只供原有资源和依赖使用，业务组件通过 ES 模块加载。

在根目录运行 `npm run dev` 调试，`npm run typecheck` 检查类型，`npm run build:preview` 创建独立静态包。交互回归见 [基准](../BASELINE.md)，上游变化定位见 [工具](../tools/README.md)。
