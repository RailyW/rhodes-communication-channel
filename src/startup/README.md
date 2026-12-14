# 启动与画面缩放

main.tsx 触发启动。外层负责可视区域，ChannelScale 计算布局尺寸，背景和加载界面分别汇报就绪状态。

## 文件职责

- `capabilities.jsx` 根据设备能力与动效偏好选择画质，允许低性能设备降级。
- `ChannelBackground.jsx` 背景画布与动态场景加载，维持原版 WebGL 恢复流程。
- `ChannelScale.tsx` 设置根字号并在布局稳定时移除启动遮罩。
- `controller.js` 初始化宿主、等待资源及首帧，发布启动状态。
- `Loading.jsx` 加载文案打字、进度条与列表页脚。
- `settings.js` 本地配置和素材索引缓存的读取、校验与写入。
- `useInitialLoader.js` 根据首屏列宽预载封面和表情，整合各项进度并分段显示内容。

## 验证

冷启动及刷新时检查进度、原版退出键和卡片入场，调整窗口和浏览器工具栏后检查布局。
