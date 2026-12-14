import { layoutUnits, notificationApi } from "../bridge/runtime";
import { loadModule } from "../vendor/runtime";
import React from "react";
import { useFlags } from "../startup/capabilities";
import { useChannelViewport } from "../viewport";
import { LayoutObserver } from "../vendor/resize";
import { logicalRect } from "../image/geometry";
import { FeedPlaceholder } from "../startup/Loading";

// 测量卡片尺寸，按原版双列规则维护可见项和滚动锚点。
var feedClass = "fR9sts";
function hasSummary(e) {
  return "music" !== e.type && e.content.trim().length > 0;
}
function sameSize(e, t) {
  return undefined !== e && 1 >= Math.abs(e.width - t);
}
function columnWidth(e, t, n) {
  return Math.floor((e - n * (t - 1)) / t);
}
function masonryLayout(e, t, n, r, i) {
  let o = arguments.length > 5 && undefined !== arguments[5] ? arguments[5] : 0,
    a = arguments.length > 6 ? arguments[6] : undefined,
    s = arguments.length > 7 ? arguments[7] : undefined,
    u = arguments.length > 8 ? arguments[8] : undefined,
    l = columnWidth(n, t, r),
    c = a ? [...a] : Array(t).fill(0),
    f = e.map((e, t) => {
      let n,
        a = Math.min(...c),
        f = c.indexOf(a),
        d = f * (l + r),
        h = c[f],
        p = null == s ? undefined : s.get(e.id),
        g = sameSize(p, l)
          ? p.height
          : ((n = 141 + 79 * !!hasSummary(e)), l / e.coverAspectRatio + (0, layoutUnits.q5)(n));
      c[f] = h + g + i;
      let m = o + t,
        v = null == u ? undefined : u[m];
      return undefined !== v && v.index === m && v.x === d && v.y === h && v.width === l && v.height === g
        ? v
        : {
            index: m,
            x: d,
            y: h,
            width: l,
            height: g,
          };
    }),
    d = [...f].sort((e, t) => e.y - t.y);
  return {
    layouts: f,
    sortedByY: d,
    totalHeight: Math.max(0, c.length > 0 ? Math.max(...c) - i : 0),
    columnHeights: c,
  };
}
function visibleItems(e, t) {
  let n = new Set();
  if (0 === e.length || t.length <= e.length) return n;
  for (let r = 0; r < e.length; r += 1) if (e[r] !== t[r]) return n;
  for (let r = e.length; r < t.length; r += 1) n.add(t[r]);
  return n;
}
loadModule(2158);
let FeedItem = React.memo(function (e) {
    let {
        item,
        layout,
        entryState,
        entryMotionClass,
        isMeasured,
        isRight,
        observeItem,
        onEntryMotionEnd,
        renderItem,
      } = e,
      c = item.id,
      f = React.useCallback(
        (e) => {
          observeItem(e, c);
        },
        [c, observeItem],
      ),
      d = React.useCallback(
        (e) => {
          e.target === e.currentTarget && onEntryMotionEnd(c);
        },
        [c, onEntryMotionEnd],
      );
    return (
      <div
        className={""
          .concat("uXEkRw", " ")
          .concat(isMeasured ? "q36QX0" : "", " ")
          .concat("settled" === entryState ? "" : "eTr3hT")}
        data-item-id={c}
        ref={f}
        style={{
          "--x": "".concat(layout.x, "px"),
          "--y": "".concat(layout.y, "px"),
          "--w": "".concat(layout.width, "px"),
          "--entry-origin": isRight ? "right" : "left",
        }}
      >
        <div
          className={"".concat("bglPNk", " ").concat(entryMotionClass)}
          onAnimationEnd={d}
          onTransitionEnd={d}
        >
          {renderItem(item, layout)}
        </div>
      </div>
    );
  }),
  measuredItems = new Set();
function FeedLayout(e) {
  var t;
  let n,
    r,
    i,
    o,
    a,
    s,
    {
      items,
      renderItem,
      footer,
      paginationLoading: f = false,
      paginationReserved: d = false,
      scrollContainerRef,
      entryMotionPaused: p = false,
      onColumnWidthChange,
      onPaginationPreparingChange,
    } = e,
    { waterfallEntryMotion } = useFlags(),
    {
      containerRef,
      containerTopRef,
      measuredSizesRef,
      containerWidth,
      viewportHeight,
      rootFontSize,
      measureVersion,
      observeItem,
      measureMissingItems,
    } = (function (e) {
      let t = useChannelViewport(),
        n = React.useRef(null),
        r = React.useRef(0),
        i = React.useRef(new Map()),
        o = React.useRef(null),
        a = React.useRef(new Map()),
        s = React.useRef(0),
        u = React.useRef(0),
        [l, c] = React.useState(0),
        [f, d] = React.useState(800),
        [h, p] = React.useState(16),
        [g, m] = React.useState(0);
      React.useEffect(() => {
        let e = new LayoutObserver((e) => {
          let t = false;
          for (let n of e) {
            let e = n.target.dataset.itemId;
            if (!e) continue;
            let r = {
                width: n.contentRect.width,
                height: n.contentRect.height,
              },
              o = i.current.get(e);
            (undefined === o || Math.abs(o.width - r.width) > 1 || Math.abs(o.height - r.height) > 1) &&
              (i.current.set(e, r), (t = true));
          }
          t &&
            (window.cancelAnimationFrame(s.current),
            (s.current = window.requestAnimationFrame(() => {
              m((e) => e + 1);
            })));
        });
        o.current = e;
        return () => {
          e.disconnect();
          window.cancelAnimationFrame(s.current);
        };
      }, []);
      let v = React.useCallback((e, t) => {
          let n = o.current;
          if (!n) return;
          let r = a.current.get(t);
          r !== e && (r && n.unobserve(r), e ? (n.observe(e), a.current.set(t, e)) : a.current.delete(t));
        }, []),
        y = React.useCallback((e) => {
          if (e <= 0) return;
          let t = false;
          for (let [n, r] of a.current) {
            if (sameSize(i.current.get(n), e)) continue;
            let o = {
              width: r.offsetWidth,
              height: r.offsetHeight,
            };
            !(o.width <= 0) && !(o.height <= 0) && sameSize(o, e) && (i.current.set(n, o), (t = true));
          }
          t && m((e) => e + 1);
        }, []);
      React.useEffect(() => {
        let i = n.current;
        if (!i) return;
        let o = () => {
          let n = e.current,
            o = window.getComputedStyle(i),
            a = i.clientWidth - Number.parseFloat(o.paddingLeft) - Number.parseFloat(o.paddingRight);
          if (!Number.isFinite(a) || a <= 0 || (n && n.clientHeight <= 0)) return;
          let s = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize);
          c((e) => (Math.abs(e - a) > 0.5 ? a : e));
          p((e) => (Math.abs(e - s) > 0.01 ? s : e));
          n && d((e) => (Math.abs(e - n.clientHeight) > 0.5 ? n.clientHeight : e));
          r.current = logicalRect(i.getBoundingClientRect(), t).top + (n ? n.scrollTop : window.scrollY);
        };
        o();
        let a = new LayoutObserver(() => {
          window.cancelAnimationFrame(u.current);
          u.current = window.requestAnimationFrame(o);
        });
        a.observe(i);
        let s = e.current;
        s && a.observe(s);
        return () => {
          a.disconnect();
          window.cancelAnimationFrame(u.current);
        };
      }, [t, e]);
      return {
        containerRef: n,
        containerTopRef: r,
        measuredSizesRef: i,
        containerWidth: l,
        viewportHeight: f,
        rootFontSize: h,
        measureVersion: g,
        observeItem: v,
        measureMissingItems: y,
      };
    })(scrollContainerRef),
    k = React.useRef(null),
    A = React.useRef([]),
    j = (function (e) {
      let t = (0, notificationApi.v$)(),
        [n, r] = React.useState(0),
        i = React.useRef(0),
        o = React.useCallback(() => {
          null == t || t.recordScroll(0);
          i.current ||
            (i.current = requestAnimationFrame(() => {
              let t = e.current;
              r(t ? Math.min(Math.max(0, t.scrollTop), Math.max(0, t.scrollHeight - t.clientHeight)) : 0);
              i.current = 0;
            }));
        }, [e, t]);
      React.useEffect(() => {
        let t = e.current;
        if (t)
          return (
            t.addEventListener("scroll", o, {
              passive: true,
            }),
            () => {
              t.removeEventListener("scroll", o);
              i.current && cancelAnimationFrame(i.current);
            }
          );
      }, [e, o]);
      return n;
    })(scrollContainerRef),
    C = React.useRef(j),
    T = j - C.current,
    R = T > 0 ? "down" : T < 0 ? "up" : "idle",
    M = React.useRef(new Map()),
    D = React.useRef(items),
    N = React.useRef(new Set()),
    I = React.useRef(new Map()),
    F = React.useRef(p),
    [, L] = React.useState(0),
    B = React.useCallback((e) => {
      let t = false;
      for (let [n, r] of I.current)
        (window.clearTimeout(r),
          e && "pending" === M.current.get(n) && (M.current.set(n, "settled"), (t = true)));
      I.current.clear();
      return t;
    }, []),
    U = React.useCallback((e) => {
      "animating" === M.current.get(e) &&
        (N.current.delete(e), M.current.set(e, "settled"), L((e) => e + 1));
    }, []);
  React.useEffect(() => {
    C.current = j;
  }, [j]);
  React.useEffect(() => {
    let e = new Set();
    for (let t of items) e.add(t.id);
    for (let t of measuredSizesRef.current.keys()) e.has(t) || measuredSizesRef.current.delete(t);
    for (let t of N.current) e.has(t) || N.current.delete(t);
    for (let t of M.current.keys())
      if (!e.has(t)) {
        M.current.delete(t);
        let e = I.current.get(t);
        undefined !== e && (window.clearTimeout(e), I.current.delete(t));
      }
  }, [items, measuredSizesRef]);
  React.useEffect(
    () => () => {
      B(false);
    },
    [B],
  );
  React.useEffect(() => {
    let e = () => {
        let e = B(true);
        for (let [t, n] of M.current) "animating" === n && (M.current.set(t, "settled"), (e = true));
        e && L((e) => e + 1);
      },
      t = () => {
        "hidden" === document.visibilityState && e();
      },
      n = () => {
        L((e) => e + 1);
      };
    document.addEventListener("visibilitychange", t);
    window.addEventListener("pagehide", e);
    window.addEventListener("pageshow", n);
    return () => {
      document.removeEventListener("visibilitychange", t);
      window.removeEventListener("pagehide", e);
      window.removeEventListener("pageshow", n);
    };
  }, [B]);
  let q = React.useMemo(() => 2, [containerWidth]),
    W = (0, layoutUnits.q5)(60, rootFontSize),
    H = columnWidth(containerWidth, q, W);
  React.useLayoutEffect(() => {
    H > 0 && (null == onColumnWidthChange || onColumnWidthChange(H));
  }, [H, onColumnWidthChange]);
  let V = measuredSizesRef.current,
    z = containerTopRef.current,
    { sortedByY, totalHeight } = React.useMemo(() => {
      var e, t, n;
      if (containerWidth <= 0)
        return {
          sortedByY: [],
          totalHeight: 0,
        };
      let r = k.current,
        i =
          r &&
          r.columnCount === q &&
          r.containerWidth === containerWidth &&
          r.gap === W &&
          r.measureVersion === measureVersion &&
          ((e = r.items) === items ||
            (!(e.length > items.length) &&
              e.every((e, t) => {
                let n = items[t];
                return (
                  undefined !== n &&
                  e.id === n.id &&
                  e.coverAspectRatio === n.coverAspectRatio &&
                  hasSummary(e) === hasSummary(n)
                );
              })));
      if (i && r.itemCount === items.length)
        return (
          (r.items = items),
          {
            sortedByY: r.sortedByY,
            totalHeight: r.totalHeight,
          }
        );
      if (i && r.itemCount < items.length) {
        let e = masonryLayout(
            items.slice(r.itemCount),
            q,
            containerWidth,
            W,
            W,
            r.itemCount,
            r.columnHeights,
            V,
          ),
          t = {
            layouts: [...r.layouts, ...e.layouts],
            sortedByY: (function (e, t) {
              let n = Array(e.length + t.length),
                r = 0,
                i = 0,
                o = 0;
              for (; r < e.length && i < t.length;)
                e[r].y <= t[i].y ? (n[o++] = e[r++]) : (n[o++] = t[i++]);
              for (; r < e.length;) n[o++] = e[r++];
              for (; i < t.length;) n[o++] = t[i++];
              return n;
            })(r.sortedByY, e.sortedByY),
            totalHeight: e.totalHeight,
            columnHeights: e.columnHeights,
            itemCount: items.length,
            items,
            columnCount: q,
            containerWidth,
            gap: W,
            measureVersion,
          };
        k.current = t;
        return {
          sortedByY: t.sortedByY,
          totalHeight: t.totalHeight,
        };
      }
      let o = masonryLayout(
        items,
        q,
        containerWidth,
        W,
        W,
        0,
        undefined,
        V,
        null == r ? undefined : r.layouts,
      );
      t = (function (e) {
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
      })({}, o);
      n = n = {
        itemCount: items.length,
        items,
        columnCount: q,
        containerWidth,
        gap: W,
        measureVersion,
      };
      Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
        : (function (e) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
              var n = Object.getOwnPropertySymbols(e);
              t.push.apply(t, n);
            }
            return t;
          })(Object(n)).forEach(function (e) {
            Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
          });
      k.current = t;
      return {
        sortedByY: o.sortedByY,
        totalHeight: o.totalHeight,
      };
    }, [items, q, containerWidth, W, measureVersion, V]),
    Y = React.useMemo(() => {
      let e, t;
      if (0 === sortedByY.length) return [];
      let n = j - z,
        r =
          ((e = (function (e, t) {
            let n = 0,
              r = e.length;
            for (; n < r;) {
              let i = (n + r) >>> 1;
              e[i].y + e[i].height <= t ? (n = i + 1) : (r = i);
            }
            return n;
          })(sortedByY, n - viewportHeight)),
          (t = (function (e, t) {
            let n = 0,
              r = e.length;
            for (; n < r;) {
              let i = (n + r) >>> 1;
              e[i].y < t ? (n = i + 1) : (r = i);
            }
            return n;
          })(sortedByY, n + viewportHeight + +viewportHeight)),
          sortedByY.slice(e, t)),
        i = A.current;
      return i.length === r.length && i.every((e, t) => e === r[t]) ? i : ((A.current = r), r);
    }, [sortedByY, j, viewportHeight, z]),
    Q = j - z,
    X = D.current,
    J =
      X === items
        ? measuredItems
        : visibleItems(
            X.map((e) => e.id),
            items.map((e) => e.id),
          ),
    Z = F.current
      ? Y.flatMap((e) => {
          let t = items[e.index];
          return t
            ? [
                {
                  id: t.id,
                  viewportY: e.y - Q,
                  isMeasured: sameSize(V.get(t.id), e.width),
                },
              ]
            : [];
        })
      : [],
    ee =
      p ||
      (F.current &&
        !(function (e, t) {
          if (t <= 0) return false;
          let n = false;
          for (let r of e) if (!(r.viewportY >= t) && ((n = true), !r.isMeasured)) return false;
          return n;
        })(Z, viewportHeight)),
    et = F.current && !ee;
  React.useEffect(() => {
    ee && !p && measureMissingItems(H);
  }, [ee, p, measureMissingItems, H]);
  let en = et
      ? (function (e, t) {
          let n,
            r = new Map();
          if (t <= 0) return r;
          let i = e.filter((e) => e.viewportY < t).sort((e, t) => e.viewportY - t.viewportY),
            o = -1;
          for (let e of i)
            ((undefined === n || Math.abs(e.viewportY - n) > 1) && ((o += 1), (n = e.viewportY)),
              r.set(e.id, 200 * o));
          return r;
        })(Z, viewportHeight)
      : undefined,
    er =
      ((t = ee || et),
      (o = (i =
        !(r = (n = React.useRef()).current) ||
        r.containerWidth !== containerWidth ||
        r.viewportHeight !== viewportHeight ||
        r.rootFontSize !== rootFontSize)
        ? {
            containerWidth,
            viewportHeight,
            rootFontSize,
          }
        : r),
      (s =
        t ||
        !r ||
        r.containerWidth <= 0 ||
        r.viewportHeight <= 0 ||
        o.containerWidth <= 0 ||
        o.viewportHeight <= 0 ||
        (!r.pending &&
          r.containerWidth === o.containerWidth &&
          r.viewportHeight === o.viewportHeight &&
          r.rootFontSize === o.rootFontSize)
          ? undefined
          : ((a = false),
            {
              shouldSettle: (e, t, n, r) => !r && (n || (a = true), n && e < viewportHeight && e + t > 0),
              hasPendingMeasurements: () => a,
            })),
      React.useLayoutEffect(() => {
        if (i || s || (null == r ? undefined : r.pending)) {
          var e, t, a;
          t = (function (e) {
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
          })({}, o);
          a = a = {
            pending: null != (e = null == s ? undefined : s.hasPendingMeasurements()) && e,
          };
          Object.getOwnPropertyDescriptors
            ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(a))
            : (function (e) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                  var n = Object.getOwnPropertySymbols(e);
                  t.push.apply(t, n);
                }
                return t;
              })(Object(a)).forEach(function (e) {
                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(a, e));
              });
          n.current = t;
        }
      }, [i, o, s, null == r ? undefined : r.pending]),
      null == s ? undefined : s.shouldSettle),
    ei = (function (e) {
      let t,
        { items: n, layouts, containerRef: i, scrollTop, columnWidth: a, enabled, onPreparingChange } = e,
        l = React.useRef(n),
        c = React.useRef(a),
        [f, d] = React.useState(null),
        h =
          l.current === n
            ? new Set()
            : visibleItems(
                l.current.map((e) => e.id),
                n.map((e) => e.id),
              ),
        p =
          l.current !== n &&
          (n.length < l.current.length ||
            l.current.some((e, t) => {
              var r;
              return e.id !== (null == (r = n[t]) ? undefined : r.id);
            })),
        g =
          f &&
          !layouts.some((e) => {
            var t;
            return f.targets.includes(null == (t = n[e.index]) ? undefined : t.id);
          }),
        m = !enabled || p || g || c.current !== a,
        v = m
          ? null
          : 0 ===
              (t = layouts
                .filter((e) => {
                  let t = n[e.index];
                  return t && e.y + e.height > scrollTop && h.has(t.id);
                })
                .slice(0, 3)).length
            ? null
            : {
                ids: h,
                targets: t.map((e) => n[e.index].id),
              },
        y = m ? null : null != v ? v : f,
        b = null !== y;
      React.useLayoutEffect(() => {
        l.current = n;
        c.current = a;
        m ? d(null) : v && d(v);
      });
      React.useLayoutEffect(() => {
        null == onPreparingChange || onPreparingChange(b);
      }, [b, onPreparingChange]);
      React.useLayoutEffect(() => {
        if (!f) return;
        let e = i.current;
        return e
          ? (function (e, t) {
              let n = false,
                r = 0,
                i = 0,
                o = Date.now() + 1500,
                a = new Map(),
                s = new Map(),
                u = () => {
                  for (let t of ((n = true),
                  clearTimeout(m),
                  cancelAnimationFrame(r),
                  g.disconnect(),
                  document.removeEventListener("visibilitychange", c),
                  e))
                    (t.removeEventListener("load", f, true), t.removeEventListener("error", f, true));
                  for (let e of s.values()) ((e.onload = null), (e.onerror = null));
                  a.clear();
                  s.clear();
                },
                l = () => {
                  n || (u(), t());
                };
              function c() {
                Date.now() >= o && l();
              }
              function f() {
                !n && ((i = 0), r || (r = requestAnimationFrame(p)));
              }
              let d = (e) => {
                  if (!e.complete) return false;
                  if (e.naturalWidth <= 0 || "function" != typeof e.decode) return true;
                  let t = e.currentSrc || e.src,
                    r = a.get(e);
                  if ((null == r ? undefined : r.source) === t) return r.ready;
                  let i = {
                    source: t,
                    ready: false,
                  };
                  a.set(e, i);
                  let o = () => {
                    n || a.get(e) !== i || ((i.ready = true), f());
                  };
                  e.decode().then(o, o);
                  return false;
                },
                h = (e) => {
                  let t = !e.querySelector('[data-entry-cover-status="loading"]');
                  for (let n of e.querySelectorAll("img")) d(n) || (t = false);
                  for (let n of e.querySelectorAll("image")) {
                    let e = n.getAttribute("href") || n.getAttribute("xlink:href");
                    if (!e) continue;
                    let r = s.get(e);
                    r || ((r = new Image()), s.set(e, r), (r.onload = f), (r.onerror = f), (r.src = e));
                    d(r) || (t = false);
                  }
                  return t;
                };
              function p() {
                if (((r = 0), n)) return;
                if (Date.now() >= o) return void l();
                let t = true;
                for (let n of e) h(n) || (t = false);
                if (!t) {
                  i = 0;
                  return;
                }
                (i += 1) >= 2 ? l() : (r = requestAnimationFrame(p));
              }
              let g = new MutationObserver(f),
                m = setTimeout(l, 1500);
              for (let t of e)
                (t.addEventListener("load", f, true),
                  t.addEventListener("error", f, true),
                  g.observe(t, {
                    subtree: true,
                    childList: true,
                    attributes: true,
                    attributeFilter: ["src", "srcset", "href", "xlink:href", "data-entry-cover-status"],
                  }));
              document.addEventListener("visibilitychange", c);
              f();
              return u;
            })(
              [...e.querySelectorAll("[data-item-id]")].filter((e) => {
                var t;
                return f.targets.includes(null != (t = e.dataset.itemId) ? t : "");
              }),
              () => d((e) => (e === f ? null : e)),
            )
          : void d(null);
      }, [f, i]);
      React.useLayoutEffect(
        () => () => (null == onPreparingChange ? undefined : onPreparingChange(false)),
        [onPreparingChange],
      );
      return y;
    })({
      items,
      layouts: Y,
      containerRef,
      columnWidth: H,
      scrollTop: Q,
      enabled: !ee && "off" !== waterfallEntryMotion,
      onPreparingChange: onPaginationPreparingChange,
    }),
    eo = ei
      ? (function (e, t, n) {
          let r = 0;
          for (let i of e) {
            let e = t[i.index];
            e && !n.has(e.id) && (r = Math.max(r, i.y + i.height));
          }
          return r;
        })(sortedByY, items, ei.ids)
      : null,
    ea = f || null !== ei,
    es = [];
  for (let e of Y) {
    let t = items[e.index];
    if (!t) continue;
    let n = null == en ? undefined : en.get(t.id),
      r = sameSize(measuredSizesRef.current.get(t.id), e.width),
      i = J.has(t.id) || N.current.has(t.id),
      o = null == er ? undefined : er(e.y - Q, e.height, r, i || I.current.has(t.id));
    es.push({
      layout: e,
      item: t,
      isMeasured: r,
      initialEntryDelay: n,
      entryState:
        "off" === waterfallEntryMotion || o
          ? "settled"
          : ee || (null == ei ? undefined : ei.ids.has(t.id))
            ? "pending"
            : (function (e, t, n, r) {
                let i = arguments.length > 4 && undefined !== arguments[4] && arguments[4],
                  o = !(arguments.length > 5) || undefined === arguments[5] || arguments[5],
                  a = arguments.length > 6 && undefined !== arguments[6] ? arguments[6] : "full";
                return "off" === a || n <= 0
                  ? "settled"
                  : i && !o
                    ? "pending"
                    : undefined === e
                      ? i && t < n
                        ? "animating"
                        : t < n
                          ? "settled"
                          : "pending"
                      : "up" === r && t < n
                        ? "settled"
                        : "animating" === e
                          ? e
                          : "settled" === e && t >= n
                            ? "pending"
                            : "pending" === e && ((i && t < n) || ("down" === r && t <= 0.75 * n))
                              ? "animating"
                              : e;
              })(
                M.current.get(t.id),
                e.y - Q,
                viewportHeight,
                R,
                0 === n || i,
                !i || r,
                waterfallEntryMotion,
              ),
    });
  }
  React.useLayoutEffect(() => {
    for (let e of J) N.current.add(e);
    for (let { item, entryState } of es)
      (M.current.set(item.id, entryState), "pending" !== entryState && N.current.delete(item.id));
    if (ee) B(false);
    else if (et)
      for (let { item, initialEntryDelay } of (B(false), es)) {
        if (undefined === initialEntryDelay || initialEntryDelay <= 0) continue;
        let n = window.setTimeout(() => {
          I.current.delete(item.id);
          "pending" === M.current.get(item.id) && (M.current.set(item.id, "animating"), L((e) => e + 1));
        }, initialEntryDelay);
        I.current.set(item.id, n);
      }
    F.current = ee;
    D.current = items;
  });
  return (
    <div ref={containerRef} className="EaUQwa">
      <div
        className={null === eo ? feedClass : "".concat(feedClass, " ").concat("GBdokp")}
        style={{
          "--total-h": "".concat(null != eo ? eo : totalHeight, "px"),
        }}
      >
        {es.map((e) => {
          let { layout, item, entryState, isMeasured } = e,
            o = layout.x + layout.width / 2 > containerWidth / 2;
          return (
            <FeedItem
              item={item}
              layout={layout}
              entryState={entryState}
              entryMotionClass={
                (null == ei ? undefined : ei.ids.has(item.id))
                  ? "oFqLWY"
                  : "settled" === entryState || "off" === waterfallEntryMotion
                    ? ""
                    : "fadeOnly" === waterfallEntryMotion
                      ? "pending" === entryState
                        ? "kNay9j"
                        : "Np3Bfw"
                      : "pending" === entryState
                        ? o
                          ? "ytGUr2"
                          : "pDzohs"
                        : o
                          ? "gpBaAV"
                          : "eWz0RY"
              }
              isMeasured={isMeasured}
              isRight={o}
              observeItem={observeItem}
              onEntryMotionEnd={U}
              renderItem={renderItem}
              key={item.id}
            />
          );
        })}
      </div>
      {containerWidth > 0 && (
        <div
          className={"".concat("FICBOC", " ").concat(ee ? "cxBmNk" : "")}
          aria-hidden={ee || undefined}
        >
          {footer}
        </div>
      )}
      {containerWidth > 0 && (d || ea) && (
        <div className="CukbNE" data-pagination-slot="">
          {ea && <FeedPlaceholder />}
        </div>
      )}
    </div>
  );
}

export { FeedLayout };
