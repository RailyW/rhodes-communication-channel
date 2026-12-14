import React from "react";
import { channelStage, useChannelViewport } from "../viewport";
import { ChannelContext } from "../ChannelContext";
import { classNames, layoutUnits, portalApi } from "../bridge/runtime";
import { useStartupShown } from "./controller";

// 设置根字号并在布局稳定时移除启动遮罩。
let LayoutContext = React.createContext(false);
function useLayoutReady() {
  return React.useContext(LayoutContext);
}
function ChannelScale({ children }: React.PropsWithChildren) {
  const [ready, setReady] = React.useState(false),
    { width, height } = useChannelViewport(),
    { landscape } = React.useContext(ChannelContext);
  React.useLayoutEffect(() => {
    if (width <= 0 || height <= 0) return;
    // 手机横屏常比游戏的 16:9 更宽。以详情面板和左右按钮作为边界，
    // 横向保留 112rem，纵向保留 60rem，避免浏览器工具栏挤小整条信息流。
    // 桌面保留原版比例，竖排继续收窄双列区。统一交给原字号函数更新测量和动画。
    const compact = landscape && (height <= 540 || matchMedia("(pointer: coarse)").matches);
    const designWidth = landscape ? width : Math.min(width, (height * 4) / 3);
    if (compact) {
      (0, layoutUnits.Z1)((width * 120) / 112, (height * 67.5) / 60, 16);
    } else {
      (0, layoutUnits.Z1)(designWidth, height, 16);
    }
    setReady(true);
  }, [height, width, landscape]);
  return (
    <LayoutContext.Provider value={ready}>
      <div className={classNames()("TC9ped", ready && "mGGvyM")}>{children}</div>
    </LayoutContext.Provider>
  );
}

// 启动页等布局和内容都就绪再淡出，800ms 兜底沿用原版时序。
function StartupCover() {
  const shown = useStartupShown();
  const ready = useLayoutReady();
  const [dismissed, setDismissed] = React.useState(false);
  const leaving = shown && ready;

  React.useLayoutEffect(() => {
    document.getElementById("startup-cover")?.remove();
  }, []);
  React.useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setDismissed(true), 800);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (dismissed) return null;
  return portalApi.createPortal(
    <div
      className={classNames()("TDXnUi", leaving && "cztBE_")}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === "opacity") setDismissed(true);
      }}
    />,
    channelStage,
  );
}

export { ChannelScale, StartupCover, useLayoutReady };
