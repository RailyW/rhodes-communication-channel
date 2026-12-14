// 下载使用浏览器原生 SVG foreignObject 复刻当前卡片，保留 DOM 排版及伪元素。
// 仅获取本页面已有的同源静态素材，玩家自选的 data URL 全程留在内存中。
async function embed(src) {
  if (src.startsWith("data:")) return src;
  const url = new URL(src, document.baseURI);
  if (url.origin !== location.origin) throw Error("非本地素材");
  const response = await fetch(url);
  if (!response.ok) throw Error("素材读取失败");
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// 只内嵌卡片使用的字库和渐变，不引入页面背景、脚本或其他用户的卡片。
async function exportStyle() {
  const sheets = Array.from(document.styleSheets)
    .filter(sheet => sheet.href && /\/(creator|style)\.css$/.test(sheet.href));
  const rules = sheets.flatMap(sheet => Array.from(sheet.cssRules))
    .filter(rule => rule.type !== CSSRule.FONT_FACE_RULE);
  const gradient = await embed("./assets/imgs/cover-gradient.b279aa.png");
  const css = rules.map(rule => rule.cssText).join("\n")
    .replace(/url\([^)]*\)/g, value => value.includes("cover-gradient") ? 'url("' + gradient + '")' : "none");
  const fonts = await Promise.all(["SourceHanSansCN-Medium", "SourceHanSansCN-Bold", "SourceCodePro-Medium"].map(async name => {
    const file = name === "SourceCodePro-Medium" ? name + ".536f6a" : name;
    const src = await embed("./assets/fonts/" + file + ".woff2");
    return `@font-face{font-family:"${name}";src:url("${src}") format("woff2")}`;
  }));
  return css + fonts.join("") + "*{animation:none!important;transition:none!important}.rc-card{filter:none;width:100%;margin:0}";
}

// 保持原始 CSS 像素比例，等比输出高分辨率 PNG。对长文卡片限制画布尺寸。
export async function downloadCard(node, author) {
  await document.fonts.ready;
  const copy = node.cloneNode(true);
  // 移除预览区随屏幕宽度变化的缩放，仍按原卡片的布局尺寸导出。
  copy.style.removeProperty("zoom");
  const width = node.offsetWidth, height = node.offsetHeight;
  const style = document.createElement("style");
  const css = exportStyle();
  await Promise.all([...copy.querySelectorAll("img,image")].map(async el => {
    const attr = el.tagName === "IMG" ? "src" : "href";
    const url = el.getAttribute(attr) || el.getAttribute("xlink:href");
    if (!url) return;
    el.removeAttribute("srcset");
    el.removeAttribute("loading");
    el.removeAttribute("xlink:href");
    el.setAttribute(attr, await embed(url));
  }));
  style.textContent = await css;
  copy.prepend(style);
  const size = getComputedStyle(document.documentElement).fontSize;
  const markup = new XMLSerializer().serializeToString(copy);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" style="font-size:${size}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`;
  const image = new Image();
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await image.decode();
  const canvas = document.createElement("canvas");
  const scale = Math.min(1200 / width, 8192 / height);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.drawImage(image, 0, 0);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw Error("无法生成图片");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = author.replace(/[\\/:*?"<>|]/g, "_") + "-罗德岛动态.png";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
