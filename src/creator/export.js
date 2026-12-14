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
    .filter(sheet => sheet.href && /\/(?:style|creator|index-[\w-]+)\.css$/.test(new URL(sheet.href).pathname));
  const rules = sheets.flatMap(sheet => Array.from(sheet.cssRules))
    .filter(rule => rule.type !== CSSRule.FONT_FACE_RULE);
  const gradient = await embed("./assets/imgs/cover-gradient.b279aa.png");
  const css = rules.map(rule => rule.cssText).join("\n")
    .replace(/url\([^)]*\)/g, value => value.includes("cover-gradient") ? 'url("' + gradient + '")' : "none");
  const fonts = await Promise.all(["SourceHanSansCN-Medium", "SourceHanSansCN-Bold", "SourceCodePro-Medium"].map(async name => {
    const file = name === "SourceCodePro-Medium" ? name + ".536f6a" : name;
    const src = await embed("./assets/fonts/" + file + ".woff2");
    // SVG 有单独的字体加载周期。解码大字库时允许回退字体，避免首次绘制正文透明。
    return `@font-face{font-display:swap;font-family:"${name}";src:url("${src}") format("woff2")}`;
  }));
  return css + fonts.join("") + "*{animation:none!important;transition:none!important}.rc-card,.rc-detail.upNkSQ{filter:none;width:100%;margin:0}.rc-detail.upNkSQ{height:100%}";
}

// 只复制所选作品，不带编辑器控件。详情按官方弹窗的宽高比导出，小卡保留全文开关。
export async function downloadCard(node, author, format) {
  await document.fonts.ready;
  const copy = node.cloneNode(true);
  // 移除预览区随屏幕宽度变化的缩放，仍按原卡片的布局尺寸导出。
  copy.style.removeProperty("zoom");
  const width = node.offsetWidth, height = node.offsetHeight;
  const size = getComputedStyle(document.documentElement).fontSize;
  // cloneNode 不复制滚动位置。保留详情正文当前可见的部分和原版弹窗比例。
  if (format === "detail") {
    const scroll = node.querySelector(".aEuLBc .jQLmyF");
    if (scroll?.scrollTop) {
      copy.querySelector(".aEuLBc .kxOdg5").style.transform = "translateY(-" + scroll.scrollTop + "px)";
    }
  }
  const style = document.createElement("style");
  const css = exportStyle();
  // 同一封面会在详情背景和正文中各用一次，同一次下载只读一次素材。
  const assets = new Map();
  await Promise.all([...copy.querySelectorAll("img,image")].map(async el => {
    const attr = el.tagName === "IMG" ? "src" : "href";
    const url = el.getAttribute(attr) || el.getAttribute("xlink:href");
    if (!url) return;
    el.removeAttribute("srcset");
    el.removeAttribute("loading");
    el.removeAttribute("xlink:href");
    if (!assets.has(url)) assets.set(url, embed(url));
    el.setAttribute(attr, await assets.get(url));
  }));
  style.textContent = await css;
  copy.prepend(style);
  const markup = new XMLSerializer().serializeToString(copy);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" style="font-size:${size}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`;
  const image = new Image();
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  await image.decode();
  const canvas = document.createElement("canvas");
  const scale = Math.min((format === "detail" ? 1720 : 1200) / width, 8192 / height);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.drawImage(image, 0, 0);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw Error("无法生成图片");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = author.replace(/[\\/:*?"<>|]/g, "_") + (format === "detail" ? "-罗德岛动态-详情.png" : "-罗德岛动态.png");
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
