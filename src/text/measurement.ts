/** 字体加载完毕后才缓存排版结果，避免回退字体影响换行与点赞摘要。 */
export function fontsReady() {
  return typeof document === "undefined" || !document.fonts || document.fonts.status === "loaded";
}

/** 首次测量已使用最终字体时，跳过 ResizeObserver 的首次通知，后续布局变化照常重测。 */
export function onLayoutChange(measure: () => void, skipInitial: boolean) {
  return () => {
    if (skipInitial) {
      skipInitial = false;
      return;
    }
    measure();
  };
}
