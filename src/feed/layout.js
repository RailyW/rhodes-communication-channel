var pM = "fR9sts";
function pD(e) {
  return "music" !== e.type && e.content.trim().length > 0;
}
function pN(e, t) {
  return void 0 !== e && 1 >= Math.abs(e.width - t);
}
function columnWidth(e, t, n) {
  return Math.floor((e - n * (t - 1)) / t);
}
function pF(e, t, n, r, i) {
  let o = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
    a = arguments.length > 6 ? arguments[6] : void 0,
    s = arguments.length > 7 ? arguments[7] : void 0,
    u = arguments.length > 8 ? arguments[8] : void 0,
    l = columnWidth(n, t, r),
    c = a ? [...a] : Array(t).fill(0),
    f = e.map((e, t) => {
      let n,
        a = Math.min(...c),
        f = c.indexOf(a),
        d = f * (l + r),
        h = c[f],
        p = null == s ? void 0 : s.get(e.id),
        g = pN(p, l) ? p.height : ((n = 141 + 79 * !!pD(e)), l / e.coverAspectRatio + (0, au.q5)(n));
      c[f] = h + g + i;
      let m = o + t,
        v = null == u ? void 0 : u[m];
      return void 0 !== v && v.index === m && v.x === d && v.y === h && v.width === l && v.height === g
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
function pL(e, t) {
  let n = new Set();
  if (0 === e.length || t.length <= e.length) return n;
  for (let r = 0; r < e.length; r += 1) if (e[r] !== t[r]) return n;
  for (let r = e.length; r < t.length; r += 1) n.add(t[r]);
  return n;
}
s(2158);
let FeedItem = (0, React.memo)(function (e) {
    let {
        item: item,
        layout: layout,
        entryState: entryState,
        entryMotionClass: entryMotionClass,
        isMeasured: isMeasured,
        isRight: isRight,
        observeItem: observeItem,
        onEntryMotionEnd: onEntryMotionEnd,
        renderItem: renderItem,
      } = e,
      c = item.id,
      f = (0, React.useCallback)(
        (e) => {
          observeItem(e, c);
        },
        [c, observeItem],
      ),
      d = (0, React.useCallback)(
        (e) => {
          e.target === e.currentTarget && onEntryMotionEnd(c);
        },
        [c, onEntryMotionEnd],
      );
    return (0, jsxRuntime.jsx)("div", {
      className: ""
        .concat("uXEkRw", " ")
        .concat(isMeasured ? "q36QX0" : "", " ")
        .concat("settled" === entryState ? "" : "eTr3hT"),
      "data-item-id": c,
      ref: f,
      style: {
        "--x": "".concat(layout.x, "px"),
        "--y": "".concat(layout.y, "px"),
        "--w": "".concat(layout.width, "px"),
        "--entry-origin": isRight ? "right" : "left",
      },
      children: (0, jsxRuntime.jsx)("div", {
        className: "".concat("bglPNk", " ").concat(entryMotionClass),
        onAnimationEnd: d,
        onTransitionEnd: d,
        children: renderItem(item, layout),
      }),
    });
  }),
  pU = new Set();
function FeedLayout(e) {
  var t;
  let n,
    r,
    i,
    o,
    a,
    s,
    {
      items: items,
      renderItem: renderItem,
      footer: footer,
      paginationLoading: f = !1,
      paginationReserved: d = !1,
      scrollContainerRef: scrollContainerRef,
      entryMotionPaused: p = !1,
      onColumnWidthChange: onColumnWidthChange,
      onPaginationPreparingChange: onPaginationPreparingChange,
    } = e,
    { waterfallEntryMotion: waterfallEntryMotion } = oc(),
    {
      containerRef: containerRef,
      containerTopRef: containerTopRef,
      measuredSizesRef: measuredSizesRef,
      containerWidth: containerWidth,
      viewportHeight: viewportHeight,
      rootFontSize: rootFontSize,
      measureVersion: measureVersion,
      observeItem: observeItem,
      measureMissingItems: measureMissingItems,
    } = (function (e) {
      let t = useChannelViewport(),
        n = (0, React.useRef)(null),
        r = (0, React.useRef)(0),
        i = (0, React.useRef)(new Map()),
        o = (0, React.useRef)(null),
        a = (0, React.useRef)(new Map()),
        s = (0, React.useRef)(0),
        u = (0, React.useRef)(0),
        [l, c] = (0, React.useState)(0),
        [f, d] = (0, React.useState)(800),
        [h, p] = (0, React.useState)(16),
        [g, m] = (0, React.useState)(0);
      (0, React.useEffect)(() => {
        let e = new aj((e) => {
          let t = !1;
          for (let n of e) {
            let e = n.target.dataset.itemId;
            if (!e) continue;
            let r = {
                width: n.contentRect.width,
                height: n.contentRect.height,
              },
              o = i.current.get(e);
            (void 0 === o || Math.abs(o.width - r.width) > 1 || Math.abs(o.height - r.height) > 1) &&
              (i.current.set(e, r), (t = !0));
          }
          t &&
            (window.cancelAnimationFrame(s.current),
            (s.current = window.requestAnimationFrame(() => {
              m((e) => e + 1);
            })));
        });
        return (
          (o.current = e),
          () => {
            (e.disconnect(), window.cancelAnimationFrame(s.current));
          }
        );
      }, []);
      let v = (0, React.useCallback)((e, t) => {
          let n = o.current;
          if (!n) return;
          let r = a.current.get(t);
          r !== e && (r && n.unobserve(r), e ? (n.observe(e), a.current.set(t, e)) : a.current.delete(t));
        }, []),
        y = (0, React.useCallback)((e) => {
          if (e <= 0) return;
          let t = !1;
          for (let [n, r] of a.current) {
            if (pN(i.current.get(n), e)) continue;
            let o = {
              width: r.offsetWidth,
              height: r.offsetHeight,
            };
            !(o.width <= 0) && !(o.height <= 0) && pN(o, e) && (i.current.set(n, o), (t = !0));
          }
          t && m((e) => e + 1);
        }, []);
      return (
        (0, React.useEffect)(() => {
          let i = n.current;
          if (!i) return;
          let o = () => {
            let n = e.current,
              o = window.getComputedStyle(i),
              a = i.clientWidth - Number.parseFloat(o.paddingLeft) - Number.parseFloat(o.paddingRight);
            if (!Number.isFinite(a) || a <= 0 || (n && n.clientHeight <= 0)) return;
            let s = Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize);
            (c((e) => (Math.abs(e - a) > 0.5 ? a : e)),
              p((e) => (Math.abs(e - s) > 0.01 ? s : e)),
              n && d((e) => (Math.abs(e - n.clientHeight) > 0.5 ? n.clientHeight : e)),
              (r.current = aW(i.getBoundingClientRect(), t).top + (n ? n.scrollTop : window.scrollY)));
          };
          o();
          let a = new aj(() => {
            (window.cancelAnimationFrame(u.current), (u.current = window.requestAnimationFrame(o)));
          });
          a.observe(i);
          let s = e.current;
          return (
            s && a.observe(s),
            () => {
              (a.disconnect(), window.cancelAnimationFrame(u.current));
            }
          );
        }, [t, e]),
        {
          containerRef: n,
          containerTopRef: r,
          measuredSizesRef: i,
          containerWidth: l,
          viewportHeight: f,
          rootFontSize: h,
          measureVersion: g,
          observeItem: v,
          measureMissingItems: y,
        }
      );
    })(scrollContainerRef),
    k = (0, React.useRef)(null),
    A = (0, React.useRef)([]),
    j = (function (e) {
      let t = (0, od.v$)(),
        [n, r] = (0, React.useState)(0),
        i = (0, React.useRef)(0),
        o = (0, React.useCallback)(() => {
          (null == t || t.recordScroll(0),
            i.current ||
              (i.current = requestAnimationFrame(() => {
                let t = e.current;
                (r(t ? Math.min(Math.max(0, t.scrollTop), Math.max(0, t.scrollHeight - t.clientHeight)) : 0),
                  (i.current = 0));
              })));
        }, [e, t]);
      return (
        (0, React.useEffect)(() => {
          let t = e.current;
          if (t)
            return (
              t.addEventListener("scroll", o, {
                passive: !0,
              }),
              () => {
                (t.removeEventListener("scroll", o), i.current && cancelAnimationFrame(i.current));
              }
            );
        }, [e, o]),
        n
      );
    })(scrollContainerRef),
    C = (0, React.useRef)(j),
    T = j - C.current,
    R = T > 0 ? "down" : T < 0 ? "up" : "idle",
    M = (0, React.useRef)(new Map()),
    D = (0, React.useRef)(items),
    N = (0, React.useRef)(new Set()),
    I = (0, React.useRef)(new Map()),
    F = (0, React.useRef)(p),
    [, L] = (0, React.useState)(0),
    B = (0, React.useCallback)((e) => {
      let t = !1;
      for (let [n, r] of I.current)
        (window.clearTimeout(r),
          e && "pending" === M.current.get(n) && (M.current.set(n, "settled"), (t = !0)));
      return (I.current.clear(), t);
    }, []),
    U = (0, React.useCallback)((e) => {
      "animating" === M.current.get(e) && (N.current.delete(e), M.current.set(e, "settled"), L((e) => e + 1));
    }, []);
  ((0, React.useEffect)(() => {
    C.current = j;
  }, [j]),
    (0, React.useEffect)(() => {
      let e = new Set();
      for (let t of items) e.add(t.id);
      for (let t of measuredSizesRef.current.keys()) e.has(t) || measuredSizesRef.current.delete(t);
      for (let t of N.current) e.has(t) || N.current.delete(t);
      for (let t of M.current.keys())
        if (!e.has(t)) {
          M.current.delete(t);
          let e = I.current.get(t);
          void 0 !== e && (window.clearTimeout(e), I.current.delete(t));
        }
    }, [items, measuredSizesRef]),
    (0, React.useEffect)(
      () => () => {
        B(!1);
      },
      [B],
    ),
    (0, React.useEffect)(() => {
      let e = () => {
          let e = B(!0);
          for (let [t, n] of M.current) "animating" === n && (M.current.set(t, "settled"), (e = !0));
          e && L((e) => e + 1);
        },
        t = () => {
          "hidden" === document.visibilityState && e();
        },
        n = () => {
          L((e) => e + 1);
        };
      return (
        document.addEventListener("visibilitychange", t),
        window.addEventListener("pagehide", e),
        window.addEventListener("pageshow", n),
        () => {
          (document.removeEventListener("visibilitychange", t),
            window.removeEventListener("pagehide", e),
            window.removeEventListener("pageshow", n));
        }
      );
    }, [B]));
  let q = (0, React.useMemo)(() => 2, [containerWidth]),
    W = (0, au.q5)(60, rootFontSize),
    H = columnWidth(containerWidth, q, W);
  (0, React.useLayoutEffect)(() => {
    H > 0 && (null == onColumnWidthChange || onColumnWidthChange(H));
  }, [H, onColumnWidthChange]);
  let V = measuredSizesRef.current,
    z = containerTopRef.current,
    { sortedByY: sortedByY, totalHeight: totalHeight } = (0, React.useMemo)(() => {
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
                  void 0 !== n &&
                  e.id === n.id &&
                  e.coverAspectRatio === n.coverAspectRatio &&
                  pD(e) === pD(n)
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
        let e = pF(items.slice(r.itemCount), q, containerWidth, W, W, r.itemCount, r.columnHeights, V),
          t = {
            layouts: [...r.layouts, ...e.layouts],
            sortedByY: (function (e, t) {
              let n = Array(e.length + t.length),
                r = 0,
                i = 0,
                o = 0;
              for (; r < e.length && i < t.length;) e[r].y <= t[i].y ? (n[o++] = e[r++]) : (n[o++] = t[i++]);
              for (; r < e.length;) n[o++] = e[r++];
              for (; i < t.length;) n[o++] = t[i++];
              return n;
            })(r.sortedByY, e.sortedByY),
            totalHeight: e.totalHeight,
            columnHeights: e.columnHeights,
            itemCount: items.length,
            items: items,
            columnCount: q,
            containerWidth: containerWidth,
            gap: W,
            measureVersion: measureVersion,
          };
        return (
          (k.current = t),
          {
            sortedByY: t.sortedByY,
            totalHeight: t.totalHeight,
          }
        );
      }
      let o = pF(items, q, containerWidth, W, W, 0, void 0, V, null == r ? void 0 : r.layouts);
      return (
        (t = (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {},
              r = Object.keys(n);
            ("function" == typeof Object.getOwnPropertySymbols &&
              (r = r.concat(
                Object.getOwnPropertySymbols(n).filter(function (e) {
                  return Object.getOwnPropertyDescriptor(n, e).enumerable;
                }),
              )),
              r.forEach(function (t) {
                var r;
                ((r = n[t]),
                  t in e
                    ? Object.defineProperty(e, t, {
                        value: r,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                      })
                    : (e[t] = r));
              }));
          }
          return e;
        })({}, o)),
        (n = n =
          {
            itemCount: items.length,
            items: items,
            columnCount: q,
            containerWidth: containerWidth,
            gap: W,
            measureVersion: measureVersion,
          }),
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
            }),
        (k.current = t),
        {
          sortedByY: o.sortedByY,
          totalHeight: o.totalHeight,
        }
      );
    }, [items, q, containerWidth, W, measureVersion, V]),
    Y = (0, React.useMemo)(() => {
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
        ? pU
        : pL(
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
                  isMeasured: pN(V.get(t.id), e.width),
                },
              ]
            : [];
        })
      : [],
    ee =
      p ||
      (F.current &&
        !(function (e, t) {
          if (t <= 0) return !1;
          let n = !1;
          for (let r of e) if (!(r.viewportY >= t) && ((n = !0), !r.isMeasured)) return !1;
          return n;
        })(Z, viewportHeight)),
    et = F.current && !ee;
  (0, React.useEffect)(() => {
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
            ((void 0 === n || Math.abs(e.viewportY - n) > 1) && ((o += 1), (n = e.viewportY)),
              r.set(e.id, 200 * o));
          return r;
        })(Z, viewportHeight)
      : void 0,
    er =
      ((t = ee || et),
      (o = (i =
        !(r = (n = (0, React.useRef)()).current) ||
        r.containerWidth !== containerWidth ||
        r.viewportHeight !== viewportHeight ||
        r.rootFontSize !== rootFontSize)
        ? {
            containerWidth: containerWidth,
            viewportHeight: viewportHeight,
            rootFontSize: rootFontSize,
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
          ? void 0
          : ((a = !1),
            {
              shouldSettle: (e, t, n, r) => !r && (n || (a = !0), n && e < viewportHeight && e + t > 0),
              hasPendingMeasurements: () => a,
            })),
      (0, React.useLayoutEffect)(() => {
        if (i || s || (null == r ? void 0 : r.pending)) {
          var e, t, a;
          ((t = (function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = null != arguments[t] ? arguments[t] : {},
                r = Object.keys(n);
              ("function" == typeof Object.getOwnPropertySymbols &&
                (r = r.concat(
                  Object.getOwnPropertySymbols(n).filter(function (e) {
                    return Object.getOwnPropertyDescriptor(n, e).enumerable;
                  }),
                )),
                r.forEach(function (t) {
                  var r;
                  ((r = n[t]),
                    t in e
                      ? Object.defineProperty(e, t, {
                          value: r,
                          enumerable: !0,
                          configurable: !0,
                          writable: !0,
                        })
                      : (e[t] = r));
                }));
            }
            return e;
          })({}, o)),
            (a = a =
              {
                pending: null != (e = null == s ? void 0 : s.hasPendingMeasurements()) && e,
              }),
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
                }),
            (n.current = t));
        }
      }, [i, o, s, null == r ? void 0 : r.pending]),
      null == s ? void 0 : s.shouldSettle),
    ei = (function (e) {
      let t,
        {
          items: n,
          layouts: layouts,
          containerRef: i,
          scrollTop: scrollTop,
          columnWidth: a,
          enabled: enabled,
          onPreparingChange: onPreparingChange,
        } = e,
        l = (0, React.useRef)(n),
        c = (0, React.useRef)(a),
        [f, d] = (0, React.useState)(null),
        h =
          l.current === n
            ? new Set()
            : pL(
                l.current.map((e) => e.id),
                n.map((e) => e.id),
              ),
        p =
          l.current !== n &&
          (n.length < l.current.length ||
            l.current.some((e, t) => {
              var r;
              return e.id !== (null == (r = n[t]) ? void 0 : r.id);
            })),
        g =
          f &&
          !layouts.some((e) => {
            var t;
            return f.targets.includes(null == (t = n[e.index]) ? void 0 : t.id);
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
      return (
        (0, React.useLayoutEffect)(() => {
          ((l.current = n), (c.current = a), m ? d(null) : v && d(v));
        }),
        (0, React.useLayoutEffect)(() => {
          null == onPreparingChange || onPreparingChange(b);
        }, [b, onPreparingChange]),
        (0, React.useLayoutEffect)(() => {
          if (!f) return;
          let e = i.current;
          return e
            ? (function (e, t) {
                let n = !1,
                  r = 0,
                  i = 0,
                  o = Date.now() + 1500,
                  a = new Map(),
                  s = new Map(),
                  u = () => {
                    for (let t of ((n = !0),
                    clearTimeout(m),
                    cancelAnimationFrame(r),
                    g.disconnect(),
                    document.removeEventListener("visibilitychange", c),
                    e))
                      (t.removeEventListener("load", f, !0), t.removeEventListener("error", f, !0));
                    for (let e of s.values()) ((e.onload = null), (e.onerror = null));
                    (a.clear(), s.clear());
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
                    if (!e.complete) return !1;
                    if (e.naturalWidth <= 0 || "function" != typeof e.decode) return !0;
                    let t = e.currentSrc || e.src,
                      r = a.get(e);
                    if ((null == r ? void 0 : r.source) === t) return r.ready;
                    let i = {
                      source: t,
                      ready: !1,
                    };
                    a.set(e, i);
                    let o = () => {
                      n || a.get(e) !== i || ((i.ready = !0), f());
                    };
                    return (e.decode().then(o, o), !1);
                  },
                  h = (e) => {
                    let t = !e.querySelector('[data-entry-cover-status="loading"]');
                    for (let n of e.querySelectorAll("img")) d(n) || (t = !1);
                    for (let n of e.querySelectorAll("image")) {
                      let e = n.getAttribute("href") || n.getAttribute("xlink:href");
                      if (!e) continue;
                      let r = s.get(e);
                      (r || ((r = new Image()), s.set(e, r), (r.onload = f), (r.onerror = f), (r.src = e)),
                        d(r) || (t = !1));
                    }
                    return t;
                  };
                function p() {
                  if (((r = 0), n)) return;
                  if (Date.now() >= o) return void l();
                  let t = !0;
                  for (let n of e) h(n) || (t = !1);
                  if (!t) {
                    i = 0;
                    return;
                  }
                  (i += 1) >= 2 ? l() : (r = requestAnimationFrame(p));
                }
                let g = new MutationObserver(f),
                  m = setTimeout(l, 1500);
                for (let t of e)
                  (t.addEventListener("load", f, !0),
                    t.addEventListener("error", f, !0),
                    g.observe(t, {
                      subtree: !0,
                      childList: !0,
                      attributes: !0,
                      attributeFilter: ["src", "srcset", "href", "xlink:href", "data-entry-cover-status"],
                    }));
                return (document.addEventListener("visibilitychange", c), f(), u);
              })(
                [...e.querySelectorAll("[data-item-id]")].filter((e) => {
                  var t;
                  return f.targets.includes(null != (t = e.dataset.itemId) ? t : "");
                }),
                () => d((e) => (e === f ? null : e)),
              )
            : void d(null);
        }, [f, i]),
        (0, React.useLayoutEffect)(
          () => () => (null == onPreparingChange ? void 0 : onPreparingChange(!1)),
          [onPreparingChange],
        ),
        y
      );
    })({
      items: items,
      layouts: Y,
      containerRef: containerRef,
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
    let n = null == en ? void 0 : en.get(t.id),
      r = pN(measuredSizesRef.current.get(t.id), e.width),
      i = J.has(t.id) || N.current.has(t.id),
      o = null == er ? void 0 : er(e.y - Q, e.height, r, i || I.current.has(t.id));
    es.push({
      layout: e,
      item: t,
      isMeasured: r,
      initialEntryDelay: n,
      entryState:
        "off" === waterfallEntryMotion || o
          ? "settled"
          : ee || (null == ei ? void 0 : ei.ids.has(t.id))
            ? "pending"
            : (function (e, t, n, r) {
                let i = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
                  o = !(arguments.length > 5) || void 0 === arguments[5] || arguments[5],
                  a = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "full";
                return "off" === a || n <= 0
                  ? "settled"
                  : i && !o
                    ? "pending"
                    : void 0 === e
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
  return (
    (0, React.useLayoutEffect)(() => {
      for (let e of J) N.current.add(e);
      for (let { item: item, entryState: entryState } of es)
        (M.current.set(item.id, entryState), "pending" !== entryState && N.current.delete(item.id));
      if (ee) B(!1);
      else if (et)
        for (let { item: item, initialEntryDelay: initialEntryDelay } of (B(!1), es)) {
          if (void 0 === initialEntryDelay || initialEntryDelay <= 0) continue;
          let n = window.setTimeout(() => {
            (I.current.delete(item.id),
              "pending" === M.current.get(item.id) && (M.current.set(item.id, "animating"), L((e) => e + 1)));
          }, initialEntryDelay);
          I.current.set(item.id, n);
        }
      ((F.current = ee), (D.current = items));
    }),
    (0, jsxRuntime.jsxs)("div", {
      ref: containerRef,
      className: "EaUQwa",
      children: [
        (0, jsxRuntime.jsx)("div", {
          className: null === eo ? pM : "".concat(pM, " ").concat("GBdokp"),
          style: {
            "--total-h": "".concat(null != eo ? eo : totalHeight, "px"),
          },
          children: es.map((e) => {
            let { layout: layout, item: item, entryState: entryState, isMeasured: isMeasured } = e,
              o = layout.x + layout.width / 2 > containerWidth / 2;
            return (0, jsxRuntime.jsx)(
              FeedItem,
              {
                item: item,
                layout: layout,
                entryState: entryState,
                entryMotionClass: (null == ei ? void 0 : ei.ids.has(item.id))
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
                          : "eWz0RY",
                isMeasured: isMeasured,
                isRight: o,
                observeItem: observeItem,
                onEntryMotionEnd: U,
                renderItem: renderItem,
              },
              item.id,
            );
          }),
        }),
        containerWidth > 0 &&
          (0, jsxRuntime.jsx)("div", {
            className: "".concat("FICBOC", " ").concat(ee ? "cxBmNk" : ""),
            "aria-hidden": ee || void 0,
            children: footer,
          }),
        containerWidth > 0 &&
          (d || ea) &&
          (0, jsxRuntime.jsx)("div", {
            className: "CukbNE",
            "data-pagination-slot": "",
            children: ea && (0, jsxRuntime.jsx)(s_, {}),
          }),
      ],
    })
  );
}
