import React from "react";
import { getCornerRadius } from "./transition";
import { logicalPoint, logicalRect } from "./geometry";

// 区分图片横向翻页与纵向滚动，计算吸附目标及过渡时长。
function copyGesture(e) {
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
function mergeGesture(e, t) {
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
function slideTransform(e) {
  return "".concat(-100 * e, "%");
}
function clamp(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function trackSwipe(e, t, n, r, i, o) {
  if ("vertical" === e.owner)
    return {
      state: e,
      shouldPreventDefault: false,
    };
  let a = t - e.startX,
    s = n - e.startY,
    u = e.owner;
  if ("pending" === u) {
    let t = Math.abs(a),
      n = Math.abs(s);
    if (8 > Math.max(t, n))
      return {
        state: e,
        shouldPreventDefault: false,
      };
    if (t <= 1.1 * n)
      return {
        state: mergeGesture(copyGesture({}, e), {
          owner: "vertical",
        }),
        shouldPreventDefault: false,
      };
    u = "horizontal";
  }
  let l = Math.max(1, r - e.lastTime),
    c = clamp((t - e.lastX) / l, -3, 3),
    f = "horizontal" === e.owner ? 0.55 * e.velocityX + 0.45 * c : c;
  return {
    state: mergeGesture(copyGesture({}, e), {
      owner: u,
      lastX: t,
      lastTime: r,
      offsetX: o <= 1 || (0 === i && a > 0) || (i === o - 1 && a < 0) ? 0 : a,
      velocityX: f,
    }),
    shouldPreventDefault: true,
  };
}
function slideDuration(e, t, n) {
  return n ? 80 : Math.round(clamp(e / Math.max(Math.abs(t), 0.8), 160, 260));
}
function reducedMotion() {
  return (
    "function" == typeof window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
function isGalleryControl(e) {
  return e instanceof Element && null !== e.closest('[data-carousel-gesture-ignore="true"]');
}
function useGallerySwipe(e) {
  var t;
  let n,
    {
      enabled,
      index,
      imageCount,
      layoutViewport,
      gestureRef,
      trackRef,
      wheelNavigation: l = false,
      onIndexChange,
    } = e,
    f =
      ((t = "u" < typeof navigator ? "" : navigator.userAgent),
      (n = /Chrome\/(\d+)/.exec(t)),
      !(/Android/.test(t) && /;\s*wv\)/.test(t) && null !== n && 65 >= Number(n[1]))),
    [d, h] = React.useState("idle"),
    p = React.useRef(enabled),
    g = React.useRef(index),
    m = React.useRef(imageCount),
    v = React.useRef(layoutViewport),
    y = React.useRef(onIndexChange),
    b = React.useRef("idle"),
    w = React.useRef(null),
    _ = React.useRef(0),
    E = React.useRef(index),
    S = React.useRef(null),
    x = React.useRef(0),
    O = React.useRef(0),
    P = React.useRef(null),
    k = React.useRef(0),
    A = React.useRef(0);
  p.current = enabled;
  g.current = index;
  m.current = imageCount;
  v.current = layoutViewport;
  y.current = onIndexChange;
  let j = React.useCallback((e) => {
      b.current !== e && ((b.current = e), h(e));
    }, []),
    C = React.useCallback(() => {
      S.current = null;
      cancelAnimationFrame(x.current);
      x.current = 0;
      P.current && (clearTimeout(P.current), (P.current = null));
    }, []),
    T = React.useCallback(
      (e) => {
        var t;
        _.current = e;
        null == (t = trackRef.current) || t.style.setProperty("--drag-x", getCornerRadius(e));
      },
      [trackRef],
    ),
    R = React.useCallback(
      (e) => {
        _.current = e;
        O.current ||
          (O.current = requestAnimationFrame(() => {
            O.current = 0;
            T(_.current);
          }));
      },
      [T],
    ),
    M = React.useCallback(() => {
      var e;
      let t = null != (e = trackRef.current) ? e : gestureRef.current;
      return t
        ? Math.max(0, logicalRect(t.getBoundingClientRect(), v.current).width || t.clientWidth)
        : 0;
    }, [gestureRef, trackRef]),
    D = React.useCallback(() => {
      if ("settling" !== b.current) return;
      C();
      let e = E.current,
        t = trackRef.current;
      t && t.style.setProperty("--image-offset", slideTransform(e));
      T(0);
      g.current = e;
      w.current = null;
      j("idle");
      y.current(e);
    }, [C, j, trackRef, T]),
    N = React.useCallback(
      (e) => {
        if (
          (cancelAnimationFrame(O.current),
          (O.current = 0),
          C(),
          e.targetIndex === g.current && e.targetOffsetX === _.current)
        ) {
          w.current = null;
          j("idle");
          return;
        }
        E.current = e.targetIndex;
        let t = trackRef.current;
        if (!t) {
          g.current = e.targetIndex;
          y.current(e.targetIndex);
          T(0);
          j("idle");
          return;
        }
        t.style.setProperty("--settle-duration", "".concat(e.durationMs, "ms"));
        S.current = e;
        j("settling");
      },
      [C, j, trackRef, T],
    );
  React.useLayoutEffect(() => {
    let e = S.current;
    if ("settling" === d && e)
      return (
        (x.current = requestAnimationFrame(() => {
          var t;
          x.current = 0;
          null == (t = trackRef.current) ||
            t.style.setProperty("--image-offset", slideTransform(e.targetIndex));
          T(0);
          P.current = setTimeout(D, e.durationMs + 100);
        })),
        C
      );
  }, [C, D, d, trackRef, T]);
  let I = React.useCallback(
      (e) => {
        if (!p.current || "idle" !== b.current) return;
        let t = g.current,
          n = Math.min(Math.max(e, 0), Math.max(0, m.current - 1));
        if (n === t) return;
        let r = (t - n) * M();
        N({
          targetIndex: n,
          targetOffsetX: r,
          durationMs: slideDuration(Math.abs(r - _.current), 0, reducedMotion()),
        });
      },
      [M, N],
    ),
    F = React.useCallback(() => {
      I(g.current - 1);
    }, [I]),
    L = React.useCallback(() => {
      I(g.current + 1);
    }, [I]),
    B = React.useCallback(
      (e) => {
        cancelAnimationFrame(O.current);
        O.current = 0;
        C();
        w.current = null;
        E.current = e;
        let t = trackRef.current;
        t && t.style.setProperty("--image-offset", slideTransform(e));
        T(0);
        j("idle");
      },
      [C, j, trackRef, T],
    );
  React.useLayoutEffect(() => {
    (enabled && "idle" !== b.current) || B(index);
  }, [enabled, index, B]);
  React.useEffect(() => {
    let e = gestureRef.current,
      t = trackRef.current;
    if (!e || !t) return;
    let n = false,
      r = false,
      i = () => {
        window.removeEventListener("touchmove", y);
        window.removeEventListener("touchend", E);
        window.removeEventListener("touchcancel", S);
        n = false;
      },
      o = () => {
        window.removeEventListener("mousemove", x);
        window.removeEventListener("mouseup", P);
        r = false;
      },
      a = () => {
        w.current = null;
        i();
        o();
        "dragging" === b.current &&
          N({
            targetIndex: g.current,
            targetOffsetX: 0,
            durationMs: slideDuration(Math.abs(_.current), 0, reducedMotion()),
          });
      },
      c = (e, t) => {
        var n;
        let r = logicalPoint(e, v.current);
        n = r.x;
        w.current = {
          owner: "pending",
          startX: n,
          startY: r.y,
          lastX: n,
          lastTime: t,
          offsetX: 0,
          velocityX: 0,
        };
      },
      d = (e, t, n) => {
        let r = w.current;
        if (!r) return;
        let a = logicalPoint(e, v.current),
          s = trackSwipe(r, a.x, a.y, t, g.current, m.current);
        if (((w.current = s.state), "vertical" === s.state.owner)) {
          w.current = null;
          i();
          o();
          return;
        }
        s.shouldPreventDefault &&
          (n.cancelable && n.preventDefault(),
          (k.current = Date.now() + 500),
          j("dragging"),
          R(s.state.offsetX));
      },
      h = (e, t) => {
        let n = w.current;
        if (n) {
          if (e && "vertical" !== n.owner) {
            let r = logicalPoint(e, v.current);
            ("pending" === n.owner || r.x !== n.lastX) &&
              (n = trackSwipe(n, r.x, r.y, t, g.current, m.current).state);
          }
          w.current = null;
          "horizontal" === n.owner &&
            (cancelAnimationFrame(O.current),
            (O.current = 0),
            T(n.offsetX),
            N(
              (function (e, t, n, r) {
                let i = arguments.length > 4 && undefined !== arguments[4] && arguments[4],
                  o = Math.max(0, r),
                  a = clamp(0.2 * o, 48, 120),
                  s = Math.abs(e.offsetX) >= a,
                  u =
                    Math.abs(e.offsetX) >= 12 &&
                    Math.abs(e.velocityX) >= 0.5 &&
                    Math.sign(e.offsetX) === Math.sign(e.velocityX),
                  l = e.offsetX < 0 ? 1 : -1,
                  c = clamp(s || u ? t + l : t, 0, Math.max(0, n - 1)),
                  f = (t - c) * o;
                return {
                  targetIndex: c,
                  targetOffsetX: f,
                  durationMs: slideDuration(Math.abs(f - e.offsetX), e.velocityX, i),
                };
              })(n, g.current, m.current, M(), reducedMotion()),
            ));
        }
      };
    function y(e) {
      if (n && p.current) {
        if (1 !== e.touches.length) return void a();
        d(e.touches[0], e.timeStamp, e);
      }
    }
    function E(e) {
      var t;
      if (!n) return;
      let r = null != (t = e.changedTouches[0]) ? t : null;
      i();
      h(r, e.timeStamp);
    }
    function S() {
      n && a();
    }
    function x(e) {
      r && p.current && d(e, e.timeStamp, e);
    }
    function P(e) {
      r && (o(), h(e, e.timeStamp));
    }
    let I = (e) => {
        !p.current ||
          "idle" !== b.current ||
          1 !== e.touches.length ||
          isGalleryControl(e.target) ||
          ((n = true),
          c(e.touches[0], e.timeStamp),
          window.addEventListener("touchmove", y, {
            passive: false,
          }),
          window.addEventListener("touchend", E),
          window.addEventListener("touchcancel", S));
      },
      B = (e) => {
        !p.current ||
          "idle" !== b.current ||
          0 !== e.button ||
          isGalleryControl(e.target) ||
          ((r = true),
          c(e, e.timeStamp),
          window.addEventListener("mousemove", x),
          window.addEventListener("mouseup", P));
      },
      U = (e) => {
        var t, n;
        let r;
        if (!l || !p.current || e.ctrlKey || e.metaKey || m.current <= 1 || isGalleryControl(e.target))
          return;
        let i =
          1 > Math.abs((r = Math.abs((t = e.deltaX)) > Math.abs((n = e.deltaY)) ? t : n))
            ? null
            : r > 0
              ? "next"
              : "previous";
        if (!i) return;
        e.cancelable && e.preventDefault();
        e.stopPropagation();
        let o = Date.now(),
          a = o < A.current;
        A.current = o + 240;
        a || "idle" !== b.current || ("next" === i ? L() : F());
      },
      q = (e) => {
        e.target === t && "transform" === e.propertyName && "settling" === b.current && D();
      };
    f &&
      (e.addEventListener("touchstart", I, {
        passive: true,
      }),
      e.addEventListener("mousedown", B));
    e.addEventListener("wheel", U, {
      passive: false,
    });
    t.addEventListener("transitionend", q);
    return () => {
      e.removeEventListener("touchstart", I);
      e.removeEventListener("mousedown", B);
      e.removeEventListener("wheel", U);
      t.removeEventListener("transitionend", q);
      i();
      o();
      cancelAnimationFrame(O.current);
      C();
    };
  }, [C, f, D, gestureRef, M, L, F, R, j, N, trackRef, l, T]);
  return {
    dragEnabled: f,
    interaction: d,
    consumeSuppressedClick: React.useCallback(() => {
      let e = Date.now() <= k.current;
      k.current = 0;
      return e;
    }, []),
    navigatePrevious: F,
    navigateNext: L,
  };
}

export { slideTransform, useGallerySwipe };
