# 音频与动态封面

PlaybackProvider 在频道根节点共享播放状态。详情曲目由 detail/useTrackPlayer.js 协调，GPU 封面和静态降级使用同一份参数。

## 文件职责

- `background.js` 频道背景音乐与淡入淡出，响应页面暂停和恢复。
- `FluidCover.jsx` 按播放状态加载流体画布，封面与详情复用同一上下文。
- `MusicCardCover.jsx` 根据流体封面状态切换静态图和动态画布。
- `MusicProgress.jsx` 音乐进度与色调计算。按播放进度更新指示器。
- `PlaybackProvider.jsx` 音量、播放状态及进度同步。将共享播放器提供给页面。

## 验证

打开音乐卡，切换播放和暂停后关闭。检查封面交接、进度条和背景音恢复。浏览器首次交互前可能阻止自动播放。
