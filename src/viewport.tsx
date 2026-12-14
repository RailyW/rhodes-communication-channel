import React from "react";

// 维护频道视口，包括旋转方向和移动浏览器工具栏造成的尺寸变化。
// 列表和详情的坐标均以频道左上角为原点。浏览器的 body 保持正向，
// 只旋转同时容纳 React 根节点与频道弹层的容器，避免 Safari 裁剪固定层。
const channelStage = document.getElementById("channel-stage")!;
export interface Viewport {
  width: number;
  height: number;
  inRotate: boolean;
}
const ChannelSize = React.createContext<Viewport | null>(null);
function useChannelViewport() {
  return React.useContext(ChannelSize)!;
}

// Safari 工具栏展开时，布局视口可能比可见区域高。用可见区域定位按钮，
// 手势缩放时则保留布局尺寸，避免将放大操作误认为设备转向。
function readChannelSize() {
  const view = window.visualViewport;
  const visible = view && view.scale === 1 ? view : null;
  return {
    width: Math.round(visible?.width || window.innerWidth),
    height: Math.round(visible?.height || window.innerHeight),
  };
}
function ChannelViewport({ landscape, children }: React.PropsWithChildren<{ landscape: boolean }>) {
  const [screen, setScreen] = React.useState(readChannelSize);
  React.useLayoutEffect(() => {
    // 实际旋转和浏览器工具栏伸缩都可能连续触发尺寸事件，每帧只测一次。
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = readChannelSize();
        if (!next.width || !next.height) return;
        setScreen((old) => (old.width === next.width && old.height === next.height ? old : next));
      });
    }
    window.addEventListener("resize", update);
    window.addEventListener("pageshow", update);
    window.visualViewport?.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
      window.removeEventListener("pageshow", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  // 已经横握时不再旋转。仅对竖握下的横屏模式交换宽高，和触摸坐标换算一致。
  const viewport = React.useMemo(() => {
    const inRotate = landscape && screen.width < screen.height;
    return inRotate
      ? {
          width: screen.height,
          height: screen.width,
          inRotate,
        }
      : {
          ...screen,
          inRotate,
        };
  }, [landscape, screen]);

  // 在各组件读取布局之前同步容器和方向，避免过渡动画拿到上一帧的坐标。
  React.useInsertionEffect(() => {
    document.body.dataset.orientation = landscape ? "landscape" : "portrait";
    document.body.dataset.rotate = viewport.inRotate ? "1" : "0";
    channelStage.style.width = viewport.width + "px";
    channelStage.style.height = viewport.height + "px";
  }, [landscape, viewport]);
  return <ChannelSize.Provider value={viewport}>{children}</ChannelSize.Provider>;
}

export { ChannelViewport, channelStage, useChannelViewport };
