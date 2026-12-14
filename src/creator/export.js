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

// 字库文件与预排版用的示例字符一一对应。两处共用清单，避免新增字体只内嵌却未使用。
const exportFonts = [
  ["SourceHanSansCN-Medium", "中"],
  ["SourceHanSansCN-Bold", "中"],
  ["SourceCodePro-Medium", "A"],
];

// 只内嵌卡片使用的字库和渐变，不引入页面背景、脚本或其他用户的卡片。
async function exportStyle() {
  const sheets = Array.from(document.styleSheets)
    .filter(sheet => sheet.href && /\/(creator|style)\.css$/.test(sheet.href));
  const rules = sheets.flatMap(sheet => Array.from(sheet.cssRules))
    .filter(rule => rule.type !== CSSRule.FONT_FACE_RULE);
  const gradient = await embed("./assets/imgs/cover-gradient.b279aa.png");
  const css = rules.map(rule => rule.cssText).join("\n")
    .replace(/url\([^)]*\)/g, value => value.includes("cover-gradient") ? 'url("' + gradient + '")' : "none");
  const fonts = await Promise.all(exportFonts.map(async ([name]) => {
    const file = name === "SourceCodePro-Medium" ? name + ".536f6a" : name;
    const src = await embed("./assets/fonts/" + file + ".woff2");
    // 字库由下方 SVG 内的文字先行使用，保留预览原有的中英文混排顺序。
    return `@font-face{font-display:swap;font-family:"${name}";src:url("${src}") format("woff2")}`;
  }));
  // 小屏下关闭图标的线宽不足 1 CSS 像素，WebKit 导出会舍入为零。
  // 先按四倍厚度布局，再沿各自的局部纵轴缩回，保持原有角度和最终线宽。
  return css + fonts.join("") + `
    *{animation:none!important;transition:none!important}
    .rc-card,.rc-detail.upNkSQ{filter:none;width:100%;margin:0}
    .rc-detail.upNkSQ{height:100%}
    .Zm0vHG:before,.Zm0vHG:after{height:.75rem}
    .Zm0vHG:before{transform:translateY(-50%) rotate(45deg) scaleY(.25)}
    .Zm0vHG:after{transform:translateY(-50%) rotate(-45deg) scaleY(.25)}
  `;
}

// 导出树脱离了编辑器和页面根节点。按相同顺序找到原件和副本中的文本，
// 将预览实际使用的排版和前景色写到副本，保留富文本、标签和点赞的局部样式。
function copyTextStyles(node, copy) {
  const source = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const target = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
  copy.lang = document.documentElement.lang;
  while (source.nextNode()) {
    const el = target.nextNode().parentElement;
    const style = getComputedStyle(source.currentNode.parentElement);
    // 只复制文字属性。预览的缩放和隐藏状态不能带到另一种尺寸的下载图里。
    for (const key of ["fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight",
      "letterSpacing", "wordSpacing", "color", "textRendering", "webkitFontSmoothing"]) {
      el.style[key] = style[key];
    }
  }
}

// 只复制所选作品，不带编辑器控件。详情按官方弹窗的宽高比导出，小卡保留全文开关。
export async function downloadCard(node, author, format) {
  await document.fonts.ready;
  const copy = node.cloneNode(true);
  copyTextStyles(node, copy);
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
    // 正文的行内表情原本异步解码，静态 PNG 只绘制一帧，必须和文字一起出现在首帧。
    if (attr === "src") el.decoding = "sync";
    el.removeAttribute("xlink:href");
    if (!assets.has(url)) assets.set(url, embed(url));
    el.setAttribute(attr, await assets.get(url));
  }));
  style.textContent = await css;
  copy.prepend(style);
  const markup = new XMLSerializer().serializeToString(copy);
  // SVG 图像有独立的字体加载周期。详情正文先匹配英文等宽字体，再为中文寻找思源黑体，
  // 直接绘制首帧可能只得到系统回退字体。让三套字库在正文排版前各自作为首选字体参与布局。
  // 透明文字不占卡片空间，不能用 display:none，否则浏览器会跳过字形选择。
  const samples = exportFonts.map(([name, char]) => `<text font-family="${name}">${char}</text>`).join("");
  const fonts = `<g opacity="0">${samples}</g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" style="font-size:${size}">${fonts}<foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`;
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
