// 计算源矩形与目标矩形之间的缩放、位移和裁剪。
function isPositive(e) {
  return Number.isFinite(e) && e > 0;
}
function isValidRect(e) {
  return Number.isFinite(e.left) && Number.isFinite(e.top) && isPositive(e.width) && isPositive(e.height);
}
function getCornerRadius(e, t) {
  let n =
      null != t
        ? t
        : "u" < typeof window
          ? 16
          : Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize),
    r = isPositive(n) ? n : 16;
  return "".concat(e / r, "rem");
}
function adjustImageRect(e, t) {
  if (!isValidRect(e) || !isPositive(t)) return e;
  let n = e.height * t,
    r = Math.min(e.width, n),
    i = r / t;
  return {
    left: e.left + (e.width - r) / 2,
    top: e.top + (e.height - i) / 2,
    width: r,
    height: i,
  };
}
function rectTransform(e, t) {
  return isValidRect(e) && isValidRect(t)
    ? {
        translateX: t.left - e.left,
        translateY: t.top - e.top,
        scale: t.width / e.width,
      }
    : null;
}

export { adjustImageRect, getCornerRadius, isPositive, isValidRect, rectTransform };
