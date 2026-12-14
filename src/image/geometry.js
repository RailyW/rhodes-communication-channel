import { sceneAssets } from "../startup/ChannelBackground";

// 频道与屏幕坐标互转，以及过渡背景的分区测量与绘制。
function logicalRect(e, t) {
  return t.inRotate
    ? {
        left: e.top,
        top: t.height - e.left - e.width,
        width: e.height,
        height: e.width,
      }
    : {
        left: e.left,
        top: e.top,
        width: e.width,
        height: e.height,
      };
}
function logicalPoint(e, t) {
  return t.inRotate
    ? {
        x: e.clientY,
        y: t.height - e.clientX,
      }
    : {
        x: e.clientX,
        y: e.clientY,
      };
}
let imageCache = new WeakMap(),
  pendingImages = new WeakMap();
function resolveImage(e) {
  let t = arguments.length > 1 && undefined !== arguments[1] ? arguments[1] : 0;
  for (let n of e.splice(t)) n.canvas.width = n.canvas.height = 0;
}
function drawGrid(e, t, n, r, i) {
  let o = [0, i, i + n],
    a = [0, i, i + r],
    s = [0, 0, e.width - 1],
    u = [0, 0, e.height - 1],
    l = [i, n, i],
    c = [i, r, i];
  for (let n = 0; n < 3; n++)
    for (let r = 0; r < 3; r++)
      t.drawImage(e, s[r], u[n], 1 === r ? e.width : 1, 1 === n ? e.height : 1, o[r], a[n], l[r], c[n]);
}
function drawRoundedRect(e, t, n, r, i, o) {
  let { width, height } = e,
    u = Math.ceil(3 * n),
    l = [],
    c = 0,
    f = (t, n) => {
      let r = 0 === c ? i : o,
        a = r[0 === c ? 0 : c - 1];
      if (a)
        return (
          (c += 1),
          a.canvas.width !== t && (a.canvas.width = t),
          a.canvas.height !== n && (a.canvas.height = n),
          a
        );
      let s = e.ownerDocument.createElement("canvas");
      s.width = t;
      s.height = n;
      let u = s.getContext("2d");
      if (!u) throw ((s.width = s.height = 0), Error("Canvas 2D 不可用"));
      r.push(u);
      c += 1;
      return u;
    };
  t.save();
  try {
    if (
      (t.clearRect(0, 0, width, height),
      (t.globalCompositeOperation = "source-over"),
      "string" == typeof t.filter && (t.filter = "none"),
      (t.globalAlpha = 1),
      n < 0.01)
    )
      return (t.drawImage(e, 0, 0), 0);
    let i = f(width + 2 * u, height + 2 * u);
    i.clearRect(0, 0, i.canvas.width, i.canvas.height);
    drawGrid(e, i, width, height, u);
    let o = (e, t) => {
      if (e === t) {
        var c;
        let t = null != (c = l.pop()) ? c : f(width, height);
        t.globalAlpha = 1;
        t.globalCompositeOperation = "copy";
        t.drawImage(i.canvas, -u + (r ? e : 0), -u + (r ? 0 : e));
        t.globalCompositeOperation = "source-over";
        return {
          context: t,
          weight: Math.exp(-(e ** 2) / (2 * n ** 2)),
        };
      }
      let d = Math.floor((e + t) / 2),
        h = o(e, d),
        p = o(d + 1, t),
        g = h.weight + p.weight;
      h.context.globalAlpha = g > 0 ? p.weight / g : 0;
      h.context.drawImage(p.context.canvas, 0, 0);
      l.push(p.context);
      return {
        context: h.context,
        weight: g,
      };
    };
    t.drawImage(o(-u, u).context.canvas, 0, 0);
    return c - 1;
  } finally {
    t.restore();
    resolveImage(i, +(c > 0));
  }
}
function drawImageRegion(e, t, n, r, i) {
  if (![r, i].every((e) => Number.isFinite(e) && e >= 0)) throw Error("无效的背景模糊半径");
  n.save();
  try {
    if (
      (n.clearRect(0, 0, e.width, e.height),
      (n.globalAlpha = 1),
      (n.globalCompositeOperation = "source-over"),
      (n.imageSmoothingEnabled = true),
      "string" == typeof n.filter && (n.filter = "none"),
      0 === r && 0 === i)
    )
      n.drawImage(e, 0, 0);
    else if (
      r > 0 &&
      i > 0 &&
      "string" == typeof t.filter &&
      (function (e) {
        let t = imageCache.get(e);
        if (undefined !== t) return t;
        let n = e.createElement("canvas");
        n.width = n.height = 9;
        let r = n.getContext("2d"),
          i = false;
        if (r && "string" == typeof r.filter)
          try {
            r.filter = "blur(1px)";
            r.fillStyle = "#fff";
            r.fillRect(4, 4, 1, 1);
            let e = r.getImageData(3, 4, 2, 1).data;
            i = "blur(1px)" === r.filter && e[3] > 0 && e[7] > 0 && e[7] < 255;
          } catch (e) {
            i = false;
          }
        n.width = n.height = 0;
        imageCache.set(e, i);
        return i;
      })(e.ownerDocument)
    )
      !(function (e, t, n, r, i) {
        let o = Math.max(r, i),
          a = Math.ceil((e.width * o) / r),
          s = Math.ceil((e.height * o) / i),
          u = Math.ceil(3 * o) + 1,
          l = e.ownerDocument.createElement("canvas");
        l.width = a + 2 * u;
        l.height = s + 2 * u;
        try {
          let r = l.getContext("2d");
          if (!r) throw Error("Canvas 2D 不可用");
          drawGrid(e, r, a, s, u);
          t.canvas.width !== a && (t.canvas.width = a);
          t.canvas.height !== s && (t.canvas.height = s);
          t.save();
          try {
            t.clearRect(0, 0, a, s);
            t.globalAlpha = 1;
            t.globalCompositeOperation = "source-over";
            t.filter = "blur(".concat(o, "px)");
            t.drawImage(l, -u, -u);
          } finally {
            t.restore();
          }
          n.drawImage(t.canvas, 0, 0, e.width, e.height);
        } finally {
          l.width = l.height = 0;
        }
      })(e, t, n, r, i);
    else {
      t.canvas.width !== e.width && (t.canvas.width = e.width);
      t.canvas.height !== e.height && (t.canvas.height = e.height);
      let o = e.ownerDocument,
        a = pendingImages.get(o);
      a ||
        ((a = {
          horizontal: [],
          vertical: [],
          shared: [],
        }),
        pendingImages.set(o, a));
      try {
        let o = drawRoundedRect(e, t, r, true, a.horizontal, a.shared),
          s = drawRoundedRect(t.canvas, n, i, false, a.vertical, a.shared);
        resolveImage(a.shared, Math.max(o, s));
      } catch (e) {
        throw (
          resolveImage(a.horizontal),
          resolveImage(a.vertical),
          resolveImage(a.shared),
          pendingImages.delete(o),
          e
        );
      }
    }
  } finally {
    n.restore();
  }
}
function measureCategory(e, t) {
  var n, r, i;
  let o = e.querySelector("[data-backdrop-category]"),
    a = [];
  for (let e of null != (n = null == o ? undefined : o.querySelectorAll("img")) ? n : []) {
    let n = Number(getComputedStyle(e).opacity);
    !e.complete ||
      e.naturalWidth <= 0 ||
      n <= 0 ||
      a.push({
        image: e,
        opacity: n,
        bounds: logicalRect(e.getBoundingClientRect(), t),
      });
  }
  let s = null == o ? undefined : o.querySelector("[data-backdrop-category-label]");
  return {
    icons: a,
    label: s
      ? {
          bounds: logicalRect(s.getBoundingClientRect(), t),
          text: null != (r = null == (i = s.lastElementChild) ? undefined : i.textContent) ? r : "",
        }
      : null,
  };
}
function measureHeader(e, t) {
  let n = e.querySelector("[data-backdrop-header]");
  if (!n) return null;
  let r = getComputedStyle(n),
    i = getComputedStyle(n, "::after"),
    o = (e) => logicalRect(e.getBoundingClientRect(), t);
  return {
    bounds: o(n),
    radius: Number.parseFloat(r.borderTopLeftRadius) || 0,
    color: r.backgroundColor,
    dim: "none" !== i.content && "normal" !== i.content ? 0.3 * (Number.parseFloat(i.opacity) || 0) : 0,
    images: Array.from(n.querySelectorAll("img"))
      .filter((e) => e.complete && e.naturalWidth > 0)
      .map((e) => ({
        image: e,
        bounds: o(e),
      })),
    texts: Array.from(n.querySelectorAll("[data-backdrop-header-text]")).map((e) => {
      var t;
      let n = getComputedStyle(e),
        r = Number.parseFloat(n.fontSize) || 14;
      return {
        bounds: o(e),
        text: null != (t = e.textContent) ? t : "",
        font: "".concat(n.fontWeight, " ").concat(r, "px ").concat(n.fontFamily),
        color: n.color,
        lineHeight: Number.parseFloat(n.lineHeight) || 1.1 * r,
      };
    }),
  };
}
function measureBackdrop(e, t) {
  let n = arguments.length > 2 && undefined !== arguments[2] && arguments[2];
  if (!t) return;
  let { left, top, width, height } = t.bounds;
  if (width <= 0 || height <= 0) return;
  let s = Math.min(t.radius, width / 2, height / 2);
  for (let { image, bounds } of (e.save(),
  e.beginPath(),
  e.moveTo(left + s, top),
  e.arcTo(left + width, top, left + width, top + height, s),
  e.arcTo(left + width, top + height, left, top + height, s),
  e.arcTo(left, top + height, left, top, s),
  e.arcTo(left, top, left + width, top, s),
  e.closePath(),
  e.clip(),
  (e.fillStyle = t.color),
  e.fillRect(left, top, width, height),
  t.images)) {
    let t = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight),
      r = image.naturalWidth * t,
      i = image.naturalHeight * t;
    e.drawImage(image, bounds.left + (bounds.width - r) / 2, bounds.top + (bounds.height - i) / 2, r, i);
  }
  for (let n of t.texts) {
    e.save();
    e.beginPath();
    e.rect(n.bounds.left, n.bounds.top, n.bounds.width, n.bounds.height);
    e.clip();
    e.font = n.font;
    e.fillStyle = n.color;
    e.textAlign = "left";
    e.textBaseline = "top";
    let t = "",
      r = n.bounds.top;
    for (let i of n.text.split(" ")) {
      let o = t ? "".concat(t, " ").concat(i) : i;
      t && e.measureText(o).width > n.bounds.width
        ? (e.fillText(t, n.bounds.left, r), (r += n.lineHeight), (t = i))
        : (t = o);
    }
    t && e.fillText(t, n.bounds.left, r);
    e.restore();
  }
  n &&
    t.dim > 0 &&
    ((e.fillStyle = "rgba(0, 0, 0, ".concat(t.dim, ")")), e.fillRect(left, top, width, height));
  e.restore();
}
function fitRect(e, t, n) {
  let r = Math.min(e, t * n),
    i = r / n;
  return {
    x: (e - r) / 2,
    y: (t - i) / 2,
    width: r,
    height: i,
  };
}
function measureMedia(e, t, n, r, i, o) {
  let a = arguments.length > 6 && undefined !== arguments[6] ? arguments[6] : 0.08,
    s = arguments.length > 7 && undefined !== arguments[7] ? arguments[7] : null,
    u =
      arguments.length > 8 && undefined !== arguments[8]
        ? arguments[8]
        : {
            width: 120,
            height: 80,
          },
    { width, height } = u;
  if (
    ![n.left, n.top, n.width, n.height, r].every(Number.isFinite) ||
    n.width <= 0 ||
    n.height <= 0 ||
    r < 0 ||
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width <= 0 ||
    height <= 0
  )
    throw Error("无效的详情背景尺寸");
  let f = performance.now();
  e.width = width;
  e.height = height;
  let d = e.ownerDocument.createElement("canvas"),
    h = e.ownerDocument.createElement("canvas");
  d.width = h.width = width;
  d.height = h.height = height;
  let p = d.getContext("2d"),
    g = h.getContext("2d"),
    m = e.getContext("2d");
  if (!p || !g || !m) throw Error("Canvas 2D 不可用");
  let v = width / n.width,
    y = height / n.height;
  if (
    ((p.fillStyle = "#d6d6d6"),
    p.fillRect(0, 0, width, height),
    p.save(),
    p.scale(v, y),
    p.translate(-n.left, -n.top),
    i)
  ) {
    let { image, bounds } = i;
    p.drawImage(image, bounds.left, bounds.top, bounds.width, bounds.height);
  }
  let b = 0,
    w = 0;
  for (let e of t) {
    let { bounds, cover, image } = e;
    if (
      ((p.fillStyle = "#fff"),
      p.fillRect(bounds.left, bounds.top, bounds.width, bounds.height),
      cover && cover.width > 0 && cover.height > 0)
    )
      if (
        ((p.fillStyle = "#a5b8bd"),
        p.fillRect(cover.left, cover.top, cover.width, cover.height),
        e.textCover)
      ) {
        let t = (function (e, t) {
          let { bounds: n, background } = t;
          if (n.width <= 0 || n.height <= 0)
            return {
              images: 0,
              blurMs: 0,
            };
          e.save();
          e.beginPath();
          e.rect(n.left, n.top, n.width, n.height);
          e.clip();
          e.fillStyle = t.color;
          e.fillRect(n.left, n.top, n.width, n.height);
          let i = 0;
          for (let { image: o, bounds: a } of (background &&
            background.naturalWidth > 0 &&
            background.naturalHeight > 0 &&
            (e.drawImage(background, n.left, n.top, n.width, n.height), i++),
          t.images))
            (e.drawImage(o, a.left, a.top, a.width, a.height), i++);
          for (let n of ((e.textBaseline = "top"), (e.textAlign = "left"), t.texts))
            ((e.fillStyle = n.color), (e.font = n.font), e.fillText(n.text, n.bounds.left, n.bounds.top));
          e.restore();
          return {
            images: i,
            blurMs: 0,
          };
        })(p, e.textCover);
        b += t.images;
        w += t.blurMs;
      } else if (
        (null == image ? undefined : image.complete) &&
        image.naturalWidth > 0 &&
        image.naturalHeight > 0
      ) {
        let e = fitRect(image.naturalWidth, image.naturalHeight, cover.width / cover.height);
        p.drawImage(image, e.x, e.y, e.width, e.height, cover.left, cover.top, cover.width, cover.height);
        b += 1;
      } else
        ((p.fillStyle = "#566a74"),
          (p.font = "".concat(Math.max(12, 0.07 * bounds.width), "px sans-serif")),
          p.fillText(
            e.coverText,
            cover.left + 0.08 * cover.width,
            cover.top + 0.5 * cover.height,
            0.84 * cover.width,
          ));
    p.fillStyle = "#57aaa8";
    p.font = "".concat(Math.max(10, 0.045 * bounds.width), "px sans-serif");
    p.fillText(
      e.author,
      bounds.left + 0.08 * bounds.width,
      bounds.top + 0.88 * bounds.height,
      0.8 * bounds.width,
    );
  }
  o &&
    (function (e, t) {
      for (let { image, bounds, opacity } of t.icons)
        ((e.globalAlpha = opacity),
          e.drawImage(image, bounds.left, bounds.top, bounds.width, bounds.height));
      if (((e.globalAlpha = 1), !t.label)) return;
      let { bounds, text } = t.label,
        { left, top, width: a, height: s } = bounds,
        u = Math.min(a, s) / 2;
      u <= 0 ||
        (e.beginPath(),
        e.moveTo(left + u, top),
        e.arcTo(left + a, top, left + a, top + s, u),
        e.arcTo(left + a, top + s, left, top + s, u),
        e.arcTo(left, top + s, left, top, u),
        e.arcTo(left, top, left + a, top, u),
        e.closePath(),
        (e.fillStyle = "#fff"),
        e.fill(),
        (e.fillStyle = "#161616"),
        (e.font = "".concat(s / 2, "px sans-serif")),
        (e.textBaseline = "middle"),
        (e.textAlign = "center"),
        e.fillText(text, left + a / 2, top + s / 2, 0.85 * a));
    })(p, o);
  measureBackdrop(p, s);
  p.restore();
  p.fillStyle = "rgba(0, 0, 0, 0.3)";
  p.fillRect(0, 0, width, height);
  let _ = performance.now();
  0 === r ? m.drawImage(d, 0, 0) : drawImageRegion(d, g, m, r * v, r * y);
  m.fillStyle = "rgba(255, 255, 255, ".concat(a, ")");
  m.fillRect(0, 0, width, height);
  return {
    drawMs: _ - f - w,
    blurMs: performance.now() - _ + w,
    images: b,
  };
}
function captureBackdrop(e, t, n, r, i) {
  let o = e.querySelector("[data-backdrop-scene]");
  if (!o) return (i(Error("未找到背景场景")), () => {});
  let a = logicalRect(o.getBoundingClientRect(), t);
  if (
    (null == n ? undefined : n.element) === o &&
    n.bounds.width === a.width &&
    n.bounds.height === a.height
  )
    return (r(n), () => {});
  let s = o.querySelector("canvas"),
    u = null,
    l = false,
    c = () => {
      l = true;
      null !== u && clearTimeout(u);
      null == s || s.removeEventListener(sceneAssets.AG, d);
      o.removeEventListener("load", d, true);
    },
    f = (e) => {
      c();
      i(e instanceof Error ? e : Error("背景静态帧截取失败"));
    },
    d = () => {
      if (!l)
        try {
          let n = e.createElement("canvas");
          n.width = 120;
          n.height = 80;
          let i = n.getContext("2d");
          if (!i) throw Error("背景截图 Canvas 2D 不可用");
          if (a.width <= 0 || a.height <= 0) throw Error("无效背景尺寸");
          let u = Array.from(o.querySelectorAll("img"));
          if (!s && !u.some((e) => e.complete && e.naturalWidth > 0)) return;
          for (let e of ((i.fillStyle = "#bababa"),
          i.fillRect(0, 0, 120, 80),
          i.scale(120 / a.width, 80 / a.height),
          i.translate(-a.left, -a.top),
          s && i.drawImage(s, a.left, a.top, a.width, a.height),
          u)) {
            if (!e.complete || e.naturalWidth <= 0) continue;
            let n = logicalRect(e.getBoundingClientRect(), t);
            if (n.width <= 0 || n.height <= 0) continue;
            let r = getComputedStyle(e);
            i.globalAlpha = Number(r.opacity);
            let o = fitRect(e.naturalWidth, e.naturalHeight, n.width / n.height);
            i.drawImage(e, o.x, o.y, o.width, o.height, n.left, n.top, n.width, n.height);
          }
          c();
          r({
            image: n,
            bounds: a,
            element: o,
          });
        } catch (e) {
          f(e);
        }
    };
  u = setTimeout(() => f(Error("等待背景静态帧超时")), 3e3);
  s
    ? (s.addEventListener(sceneAssets.AG, d), s.dispatchEvent(new Event(sceneAssets.El)))
    : (o.addEventListener("load", d, true), d());
  return c;
}

export {
  captureBackdrop,
  drawImageRegion,
  fitRect,
  logicalPoint,
  logicalRect,
  measureBackdrop,
  measureCategory,
  measureHeader,
  measureMedia,
};
