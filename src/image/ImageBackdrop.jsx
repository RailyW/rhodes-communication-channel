import {
  captureBackdrop,
  drawImageRegion,
  fitRect,
  logicalRect,
  measureBackdrop,
  measureCategory,
  measureHeader,
  measureMedia,
} from "./geometry";
import { layoutUnits, portalApi, postFormat } from "../bridge/runtime";
import { useCapability } from "../startup/capabilities";
import React from "react";
import { channelStage, useChannelViewport } from "../viewport";

// 按视口裁剪和绘制大图查看器的模糊背景。
function copyBackdrop(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      ));
    r.forEach(function (t) {
      var r;
      r = n[t];
      t in e
        ? Object.defineProperty(e, t, {
            value: r,
            enumerable: true,
            configurable: true,
            writable: true,
          })
        : (e[t] = r);
    });
  }
  return e;
}
function mergeBackdrop(e, t) {
  t = null != t ? t : {};
  Object.getOwnPropertyDescriptors
    ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
    : (function (e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t.push.apply(t, n);
        }
        return t;
      })(Object(t)).forEach(function (n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
      });
  return e;
}
function intersects(e, t) {
  return (
    e.width > 0 &&
    e.height > 0 &&
    e.left < t.left + t.width &&
    e.left + e.width > t.left &&
    e.top < t.top + t.height &&
    e.top + e.height > t.top
  );
}
function selectVisibleLayers(e, t, n, r) {
  let i = new Map(t.map((e) => [e.id, e])),
    o = [];
  for (let t of e.querySelectorAll("[data-backdrop-card]")) {
    var a, s;
    let e = i.get(null != (a = t.dataset.backdropCard) ? a : "");
    if (!e) continue;
    let u = logicalRect(t.getBoundingClientRect(), r);
    if (!intersects(u, n)) continue;
    let l = t.querySelector("[data-backdrop-cover]"),
      c = null;
    for (let t of "text" === e.type
      ? []
      : null != (s = null == l ? undefined : l.querySelectorAll("img"))
        ? s
        : [])
      t.complete &&
        t.naturalWidth > 0 &&
        (!c || t.naturalWidth * t.naturalHeight > c.naturalWidth * c.naturalHeight) &&
        (c = t);
    o.push({
      textCover:
        "text" === e.type && l
          ? (function (e, t) {
              var n;
              let r = e.querySelector("svg"),
                i = null == r ? undefined : r.querySelector("foreignObject");
              if (!r || !i) return null;
              let o = (e) => logicalRect(e.getBoundingClientRect(), t),
                a = o(r),
                s = Array.from(r.querySelectorAll("image")).find(
                  (e) => Number(getComputedStyle(e).opacity) > 0,
                ),
                u = i.ownerSVGElement,
                l = null == u ? undefined : u.getScreenCTM(),
                c = l ? Math.sqrt(l.a * l.a + l.b * l.b) : 1,
                f = [],
                d = e.ownerDocument,
                h = d.createTreeWalker(i, NodeFilter.SHOW_TEXT),
                p = h.nextNode(),
                g = 240;
              for (; p && g > 0;) {
                let e = p.parentElement;
                if (e && p.textContent) {
                  let n = getComputedStyle(e),
                    r = ""
                      .concat(n.fontWeight, " ")
                      .concat((Number.parseFloat(n.fontSize) || 14) * c, "px ")
                      .concat(n.fontFamily),
                    i = d.createRange(),
                    o = 0,
                    a = -1;
                  for (let e of Array.from(p.textContent)) {
                    if (g-- <= 0) break;
                    i.setStart(p, o);
                    o += e.length;
                    i.setEnd(p, o);
                    let s = logicalRect(i.getBoundingClientRect(), t);
                    if (s.width <= 0 || s.height <= 0) continue;
                    let u = f[a];
                    u && 1 > Math.abs(u.bounds.top - s.top)
                      ? (f[a] = (function (e, t) {
                          t = null != t ? t : {};
                          Object.getOwnPropertyDescriptors
                            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
                            : (function (e) {
                                var t = Object.keys(e);
                                if (Object.getOwnPropertySymbols) {
                                  var n = Object.getOwnPropertySymbols(e);
                                  t.push.apply(t, n);
                                }
                                return t;
                              })(Object(t)).forEach(function (n) {
                                Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
                              });
                          return e;
                        })(
                          (function (e) {
                            for (var t = 1; t < arguments.length; t++) {
                              var n = null != arguments[t] ? arguments[t] : {},
                                r = Object.keys(n);
                              "function" == typeof Object.getOwnPropertySymbols &&
                                (r = r.concat(
                                  Object.getOwnPropertySymbols(n).filter(function (e) {
                                    return Object.getOwnPropertyDescriptor(n, e).enumerable;
                                  }),
                                ));
                              r.forEach(function (t) {
                                var r;
                                r = n[t];
                                t in e
                                  ? Object.defineProperty(e, t, {
                                      value: r,
                                      enumerable: true,
                                      configurable: true,
                                      writable: true,
                                    })
                                  : (e[t] = r);
                              });
                            }
                            return e;
                          })({}, u),
                          {
                            text: u.text + e,
                          },
                        ))
                      : (f.push({
                          text: e,
                          bounds: s,
                          font: r,
                          color: n.color,
                        }),
                        (a = f.length - 1));
                  }
                }
                p = h.nextNode();
              }
              return {
                bounds: a,
                color: getComputedStyle(r).backgroundColor,
                backgroundUrl: null != (n = null == s ? undefined : s.getAttribute("href")) ? n : null,
                background: null,
                blurX: 0,
                blurY: 0,
                backgroundBounds: s ? o(s) : a,
                backgroundRatio:
                  s && s.height.baseVal.value > 0
                    ? s.width.baseVal.value / s.height.baseVal.value
                    : a.width / a.height,
                stops: [],
                images: Array.from(i.querySelectorAll("img"))
                  .filter((e) => e.complete && e.naturalWidth > 0)
                  .map((e) => ({
                    image: e,
                    bounds: o(e),
                  })),
                texts: f,
              };
            })(l, r)
          : null,
      bounds: u,
      cover: l ? logicalRect(l.getBoundingClientRect(), r) : null,
      image: c,
      coverText: (0, postFormat.tC)(e.coverMarkup || e.title).slice(0, 40),
      author: e.author.name.slice(0, 24),
    });
  }
  return o;
}
async function prepareImages(e, t) {
  let n = new Map();
  return Promise.all(
    t.map(async (t) => {
      let r = t.textCover;
      if (!(null == r ? undefined : r.backgroundUrl)) return t;
      let i = n.get(r.backgroundUrl);
      if (!i) {
        var o;
        o = r.backgroundUrl;
        i = new Promise((t) => {
          let n = e.createElement("img"),
            r = (e) => {
              clearTimeout(i);
              n.onload = null;
              n.onerror = null;
              t(e && n.naturalWidth > 0 ? n : null);
            },
            i = setTimeout(() => r(false), 1500);
          n.onload = () => r(true);
          n.onerror = () => r(false);
          n.src = o;
          n.complete && r(n.naturalWidth > 0);
        });
        n.set(r.backgroundUrl, i);
      }
      return mergeBackdrop(copyBackdrop({}, t), {
        textCover: mergeBackdrop(copyBackdrop({}, r), {
          background: await i,
        }),
      });
    }),
  );
}
function paintBackdrop(e, t) {
  let n = t.getContext("2d");
  if (!n) throw Error("Canvas 2D 不可用");
  t.width !== e.width && (t.width = e.width);
  t.height !== e.height && (t.height = e.height);
  let r = n.globalCompositeOperation;
  try {
    n.globalCompositeOperation = "copy";
    n.drawImage(e, 0, 0);
  } finally {
    n.globalCompositeOperation = r;
  }
}
var reportClass = "SFTXJI";
function BackdropReport(e) {
  let { report } = e;
  return (
    <div
      className="AmRFnh"
      data-backdrop-timing={true}
      title={
        "生成 = DOM 采集与画布合成；模糊 = 全部模糊处理。均为主线程提交耗时，不含截帧等待、预览复制及 GPU 完成时间。"
      }
    >
      {(null == report ? undefined : report.status) === "ready"
        ? "生成 "
            .concat((report.collectMs + report.drawMs).toFixed(1), " ms \xb7 模糊 ")
            .concat(report.blurMs.toFixed(1), " ms")
        : "生成 — ms \xb7 模糊 — ms"}
    </div>
  );
}
function tryPaintBackdrop(e, t) {
  try {
    paintBackdrop(e, t);
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : "预览复制失败";
  }
}
var backdropClass = "RaBPQI";
function ImageBackdrop(e) {
  var t, n;
  let { source, sourceElement, onReady } = e,
    { tier } = useCapability(),
    { width, height } = (function (e) {
      switch (e) {
        case "high":
        case "medium":
        case "low":
          return {
            width: 120,
            height: 80,
          };
      }
    })(tier),
    l = React.useRef({
      width,
      height,
    }),
    c = React.useRef({
      source,
      sourceElement,
    }),
    f = React.useRef(null),
    d = React.useRef(null),
    [h, p] = React.useState(false),
    [g, m] = React.useState(null),
    v = React.useRef(false),
    y = React.useRef(0),
    [b, w] = React.useState(false),
    [_, E] = React.useState(null),
    { width: S, height: x, inRotate } = useChannelViewport(),
    P = React.useSyncExternalStore(layoutUnits.zq, layoutUnits.ny, layoutUnits.ny);
  React.useLayoutEffect(() => () => onReady(false), [onReady]);
  React.useLayoutEffect(() => {
    let e = f.current,
      { source: t, sourceElement: n } = c.current,
      r = t.root.current,
      i = null == e ? undefined : e.parentElement;
    if (!e || !r || !i || S <= 0 || x <= 0) return;
    let a = performance.now(),
      l = false,
      h = {
        width: S,
        height: x,
        inRotate,
      },
      g = (n) => {
        var r;
        if (l) return;
        let i = n instanceof Error ? n.message : "大图背景生成失败";
        v.current || (p(false), onReady(false));
        m(i);
        null == (r = t.onReport) ||
          r.call(t, {
            status: "failed",
            size: v.current
              ? {
                  width: e.width,
                  height: e.height,
                }
              : {
                  width,
                  height,
                },
            retainedFrame: v.current,
            cards: 0,
            images: 0,
            collectMs: 0,
            drawMs: 0,
            blurMs: 0,
            totalMs: 0,
            preparationMs: performance.now() - a,
            error: i,
          });
      },
      b = e.ownerDocument.createElement("canvas"),
      _ = captureBackdrop(
        r.ownerDocument,
        h,
        t.backgroundSnapshot.current,
        async (c) => {
          try {
            var f, _, S;
            t.backgroundSnapshot.current = c;
            let g = performance.now(),
              x = logicalRect(i.getBoundingClientRect(), h),
              O = selectVisibleLayers(r, t.notes, x, h),
              k = measureCategory(r.ownerDocument, h),
              A = (function (e, t) {
                let n = null == e ? undefined : e.closest("[data-backdrop-detail-panel]"),
                  r = null == n ? undefined : n.querySelector("[data-backdrop-detail-body]");
                if (!e || !n || !r) throw Error("未找到大图后方的详情内容");
                let i = n.ownerDocument,
                  o = [];
                for (let e of n.querySelectorAll("[data-backdrop-detail-text]")) {
                  let n = logicalRect(e.getBoundingClientRect(), t),
                    r = i.createTreeWalker(e, NodeFilter.SHOW_TEXT),
                    s = r.nextNode(),
                    u = 0;
                  for (; s && o.length < 60 && u < 120;) {
                    var a;
                    u += 1;
                    let e = null == (a = s.textContent) ? undefined : a.trim(),
                      l = s.parentElement;
                    if (e && l) {
                      let r = getComputedStyle(l),
                        a = i.createRange();
                      a.selectNodeContents(s);
                      let u = logicalRect(a.getBoundingClientRect(), t);
                      "hidden" !== r.visibility &&
                        "none" !== r.display &&
                        intersects(u, n) &&
                        o.push({
                          bounds: u,
                          text: e.slice(0, 240),
                          color: r.color,
                          fontSize: Number.parseFloat(r.fontSize) || 14,
                        });
                    }
                    s = r.nextNode();
                  }
                }
                let s = e instanceof HTMLImageElement && e.complete && e.naturalWidth > 0 ? e : null;
                return {
                  panel: logicalRect(n.getBoundingClientRect(), t),
                  body: logicalRect(r.getBoundingClientRect(), t),
                  bodyColor: getComputedStyle(r).backgroundColor,
                  image: s,
                  imageBounds: logicalRect(e.getBoundingClientRect(), t),
                  texts: o,
                };
              })(n, h),
              j = measureHeader(r.ownerDocument, h),
              C = performance.now(),
              T = await prepareImages(r.ownerDocument, O);
            if (l) return;
            let R = performance.now(),
              M = (function (e, t, n, r, i, o, a) {
                let s = arguments.length > 7 && undefined !== arguments[7] ? arguments[7] : null,
                  u =
                    arguments.length > 8 && undefined !== arguments[8]
                      ? arguments[8]
                      : {
                          width: 120,
                          height: 80,
                        },
                  { width: l, height: c } = u,
                  f = performance.now(),
                  d = () => {
                    let t = e.ownerDocument.createElement("canvas");
                    t.width = l;
                    t.height = c;
                    return t;
                  };
                e.width = l;
                e.height = c;
                let h = d(),
                  p = d(),
                  g = d(),
                  m = d(),
                  v = p.getContext("2d"),
                  y = g.getContext("2d"),
                  b = m.getContext("2d"),
                  w = e.getContext("2d");
                if (!v || !y || !b || !w) throw Error("大图背景 Canvas 2D 不可用");
                let _ = measureMedia(h, n, t, 0, r, i, 0, null, {
                    width: l,
                    height: c,
                  }),
                  E = l / t.width,
                  S = c / t.height;
                v.drawImage(h, 0, 0);
                let x = performance.now();
                drawImageRegion(h, y, b, ((18 * a) / 28) * E, ((18 * a) / 28) * S);
                let O = performance.now() - x;
                v.save();
                v.scale(E, S);
                v.translate(-t.left, -t.top);
                let { panel, body, image, imageBounds } = o;
                if (
                  (v.beginPath(),
                  v.rect(panel.left, panel.top, panel.width, panel.height),
                  v.clip(),
                  v.drawImage(m, t.left, t.top, t.width, t.height),
                  (v.fillStyle = "rgba(255, 255, 255, 0.08)"),
                  v.fillRect(panel.left, panel.top, panel.width, panel.height),
                  (v.fillStyle = o.bodyColor),
                  v.fillRect(body.left, body.top, body.width, body.height),
                  image && imageBounds.width > 0 && imageBounds.height > 0)
                ) {
                  let e = fitRect(
                    image.naturalWidth,
                    image.naturalHeight,
                    imageBounds.width / imageBounds.height,
                  );
                  v.drawImage(
                    image,
                    e.x,
                    e.y,
                    e.width,
                    e.height,
                    imageBounds.left,
                    imageBounds.top,
                    imageBounds.width,
                    imageBounds.height,
                  );
                }
                for (let e of o.texts) {
                  v.save();
                  v.beginPath();
                  v.rect(e.bounds.left, e.bounds.top, e.bounds.width, e.bounds.height);
                  v.clip();
                  v.fillStyle = e.color;
                  v.font = "".concat(e.fontSize, "px sans-serif");
                  v.textBaseline = "top";
                  let t = "",
                    n = e.bounds.top;
                  for (let r of Array.from(e.text)) {
                    if (
                      t &&
                      v.measureText(t + r).width > e.bounds.width &&
                      (v.fillText(t, e.bounds.left, n),
                      (n += 1.4 * e.fontSize),
                      (t = ""),
                      n > e.bounds.top + e.bounds.height)
                    )
                      break;
                    t += r;
                  }
                  t && v.fillText(t, e.bounds.left, n);
                  v.restore();
                }
                v.restore();
                v.save();
                v.scale(E, S);
                v.translate(-t.left, -t.top);
                measureBackdrop(v, s, true);
                v.restore();
                let C = performance.now();
                drawImageRegion(p, y, w, a * E, a * S);
                w.fillStyle = "rgba(255, 255, 255, 0.18)";
                w.fillRect(0, 0, l, c);
                return {
                  images: _.images + +!!o.image,
                  drawMs: C - f - O - _.blurMs,
                  blurMs: _.blurMs + O + performance.now() - C,
                };
              })(b, x, T, c, k, A, (0, layoutUnits.q5)(28, P), j, {
                width,
                height,
              }),
              D = performance.now();
            paintBackdrop(b, e);
            let N = performance.now() - D;
            v.current = true;
            y.current += 1;
            p(true);
            m(null);
            onReady(true);
            let I =
              ((_ = (function (e) {
                for (var t = 1; t < arguments.length; t++) {
                  var n = null != arguments[t] ? arguments[t] : {},
                    r = Object.keys(n);
                  "function" == typeof Object.getOwnPropertySymbols &&
                    (r = r.concat(
                      Object.getOwnPropertySymbols(n).filter(function (e) {
                        return Object.getOwnPropertyDescriptor(n, e).enumerable;
                      }),
                    ));
                  r.forEach(function (t) {
                    var r;
                    r = n[t];
                    t in e
                      ? Object.defineProperty(e, t, {
                          value: r,
                          enumerable: true,
                          configurable: true,
                          writable: true,
                        })
                      : (e[t] = r);
                  });
                }
                return e;
              })(
                {
                  status: "ready",
                  size: {
                    width,
                    height,
                  },
                  cards: O.length,
                },
                M,
              )),
              (S = {
                drawMs: M.drawMs + N,
                collectMs: C - g,
                totalMs: C - g + performance.now() - R,
                preparationMs: performance.now() - a,
              }),
              (S = null != S ? S : {}),
              Object.getOwnPropertyDescriptors
                ? Object.defineProperties(_, Object.getOwnPropertyDescriptors(S))
                : (function (e) {
                    var t = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                      var n = Object.getOwnPropertySymbols(e);
                      t.push.apply(t, n);
                    }
                    return t;
                  })(Object(S)).forEach(function (e) {
                    Object.defineProperty(_, e, Object.getOwnPropertyDescriptor(S, e));
                  }),
              _);
            if ((E(I), null == (f = t.onReport) || f.call(t, I), d.current)) {
              let t = tryPaintBackdrop(e, d.current);
              m(t);
              t || w(true);
            }
          } catch (e) {
            g(e);
          }
        },
        g,
      );
    return () => {
      l = true;
      _();
    };
  }, [S, x, inRotate, P, onReady, width, height]);
  return (
    <React.Fragment>
      <canvas
        ref={f}
        width={l.current.width}
        height={l.current.height}
        className={"".concat("kF0qhq", " ").concat(h && source.applyToBackdrop ? backdropClass : "")}
        aria-hidden="true"
        tabIndex={-1}
        data-lightbox-backdrop-canvas={true}
        data-backdrop-frame={y.current}
        data-generation-ms={_ ? _.collectMs + _.drawMs : undefined}
        data-blur-ms={null == _ ? undefined : _.blurMs}
      />
      {source.preview &&
        portalApi.createPortal(
          <aside
            className="tAJsdH"
            aria-label={"大图 Canvas 背景预览"}
            data-lightbox-backdrop-preview={true}
          >
            <div className="UMW1bb" title={null != g ? g : undefined}>
              {g
                ? b
                  ? "大图 Canvas \xb7 沿用上一帧"
                  : "大图 Canvas 预览不可用"
                : h
                  ? "大图 Canvas "
                      .concat(null == _ || null == (t = _.size) ? undefined : t.width, "\xd7")
                      .concat(null == _ || null == (n = _.size) ? undefined : n.height, " \xb7 静态")
                  : "大图 Canvas \xb7 生成中"}
            </div>
            <canvas
              ref={d}
              width={l.current.width}
              height={l.current.height}
              className={"".concat("Lag012", " ").concat(b ? backdropClass : "")}
              aria-hidden="true"
              tabIndex={-1}
            />
            <BackdropReport report={_} />
          </aside>,
          channelStage,
        )}
    </React.Fragment>
  );
}

export {
  BackdropReport,
  ImageBackdrop,
  paintBackdrop,
  prepareImages,
  reportClass,
  selectVisibleLayers,
  tryPaintBackdrop,
};
