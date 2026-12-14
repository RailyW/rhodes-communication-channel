import { loadModule } from "../vendor/runtime";
import React from "react";
import { useFlags } from "../startup/capabilities";
import {
  copyPagination,
  copyPull,
  dampDistance,
  initialRetry,
  mergePagination,
  mergePull,
  nextRetry,
  pageRetryPolicy,
  pendingScroll,
  rawDistance,
  runRefresh,
  toRem,
  updatePull,
} from "./refresh";
import { layoutUnits, notificationApi, sharedImages } from "../bridge/runtime";
import { logicalPoint } from "../image/geometry";
import { useChannelViewport } from "../viewport";
import { StagePortal } from "../detail/DetailTransition";
import { translations } from "../i18n";
import { Avatar } from "../components/Avatar";
import { Spinner } from "../components/OutlinedText";

// 管理列表触摸、鼠标拖动及原版刷新反馈。
let refreshIcon = loadModule(6119),
  FeedScroll = React.forwardRef(function (e, t) {
    let {
        mouseEnabled,
        controlledTouch: r = false,
        refreshDisabled: i = false,
        onRefresh,
        threshold: a = 60,
        maxDistance: s = 120,
        scrollContainerRef,
        loading: l = false,
        children,
      } = e,
      { backdropBlur } = useFlags(),
      d = React.useRef(null),
      { status, pullDistance, feedback, showFeedback, playUpdated } = (function (e) {
        let {
            mouseEnabled: t,
            controlledTouch: n = false,
            externalRefreshing: r = false,
            onRefresh: i,
            threshold: o = 60,
            maxDistance: a = 120,
            containerRef,
            scrollContainerRef: u,
            layoutViewport,
          } = e,
          [c, f] = React.useState({
            status: "idle",
            pullDistance: 0,
            feedback: null,
          }),
          d = React.useRef("idle"),
          h = React.useRef(r),
          p = React.useRef(0),
          g = React.useRef(o),
          m = React.useRef(a),
          v = React.useRef(rawDistance(o, a)),
          y = React.useRef(0),
          b = React.useRef(0),
          w = React.useRef(null),
          _ = React.useRef(null),
          E = React.useRef(null),
          S = React.useRef(initialRetry),
          x = React.useRef(true),
          O = React.useRef(i),
          P = React.useRef(layoutViewport),
          k = (0, notificationApi.v$)(),
          A = React.useRef(k);
        g.current = o;
        h.current = r;
        m.current = a;
        v.current = rawDistance(o, a);
        O.current = i;
        P.current = layoutViewport;
        A.current = k;
        let j = React.useCallback((e, t) => {
            cancelAnimationFrame(y.current);
            y.current = 0;
            d.current = e;
            p.current = t;
            f((n) =>
              mergePagination(copyPagination({}, n), {
                status: e,
                pullDistance: t,
              }),
            );
          }, []),
          C = React.useCallback((e) => {
            d.current = "pulling";
            p.current = e;
            y.current ||
              (y.current = requestAnimationFrame(() => {
                y.current = 0;
                f((e) =>
                  mergePagination(copyPagination({}, e), {
                    status: "pulling",
                    pullDistance: p.current,
                  }),
                );
              }));
          }, []),
          T = React.useCallback(() => {
            w.current && (clearTimeout(w.current), (w.current = null));
            f((e) =>
              e.feedback
                ? mergePagination(copyPagination({}, e), {
                    feedback: null,
                  })
                : e,
            );
          }, []),
          R = React.useCallback((e) => {
            w.current && clearTimeout(w.current);
            let t = ++b.current,
              n = mergePagination(copyPagination({}, e), {
                id: t,
              });
            f((e) =>
              mergePagination(copyPagination({}, e), {
                feedback: n,
              }),
            );
            w.current = setTimeout(
              () => {
                w.current = null;
                f((e) => {
                  var n;
                  return (null == (n = e.feedback) ? undefined : n.id) === t
                    ? mergePagination(copyPagination({}, e), {
                        feedback: null,
                      })
                    : e;
                });
              },
              "error" === e.type ? 2e3 : 3e3,
            );
          }, []),
          M = React.useCallback(() => {
            if ("refreshing" !== d.current && !h.current) {
              var e;
              if ((j("refreshing", g.current), (e = S.current), Date.now() < e.retryAt)) {
                E.current = setTimeout(() => {
                  E.current = null;
                  j("idle", 0);
                  R({
                    type: "error",
                  });
                }, 520);
                return;
              }
              runRefresh(O.current).then((e) => {
                var t, n;
                t = S.current;
                n = Date.now();
                S.current = "error" === e.type ? nextRetry(t, pageRetryPolicy, n) : initialRetry;
                x.current && (j("idle", 0), R(e));
              });
            }
          }, [R, j]),
          D = React.useCallback(
            (e) => {
              "refreshing" !== d.current &&
                (_.current && clearTimeout(_.current),
                j("refreshing", g.current),
                (_.current = setTimeout(() => {
                  _.current = null;
                  x.current &&
                    (j("idle", 0),
                    R({
                      type: "updated",
                      authors: e,
                    }));
                }, 520)));
            },
            [R, j],
          );
        React.useEffect(
          () => (
            (x.current = true),
            () => {
              x.current = false;
              cancelAnimationFrame(y.current);
              w.current && clearTimeout(w.current);
              _.current && clearTimeout(_.current);
              E.current && clearTimeout(E.current);
            }
          ),
          [],
        );
        React.useEffect(() => {
          var e, r;
          let i,
            o,
            a,
            l,
            c,
            f = containerRef.current;
          if (!f) return;
          let y = !(null == (e = window.CSS) ? undefined : e.supports("overscroll-behavior-y", "none")),
            b = false,
            w = false,
            _ = pendingScroll(0),
            E = 0,
            S = null,
            x =
              ((r = u.current),
              (i = 0),
              (o = 0),
              (a = 0),
              (l = 0),
              {
                start: () => {
                  var e;
                  c();
                  o = performance.now();
                  a = null != (e = null == r ? undefined : r.scrollTop) ? e : 0;
                },
                record: () => {
                  if (!r) return;
                  let e = performance.now(),
                    t = e - o;
                  t > 0 && (l = Math.max(-3, Math.min(3, (r.scrollTop - a) / t)));
                  o = e;
                  a = r.scrollTop;
                },
                release: () => {
                  if (!r || performance.now() - o > 80 || 0.02 > Math.abs(l)) return;
                  let e = performance.now(),
                    t = (n) => {
                      i = 0;
                      let o = Math.exp(-Math.max(0, n - e) / 325),
                        a = Math.max(0, r.scrollHeight - r.clientHeight),
                        s = r.scrollTop + 325 * l * (1 - o);
                      r.scrollTop = Math.max(0, Math.min(a, s));
                      l *= o;
                      e = Math.max(e, n);
                      s <= 0 || s >= a || 0.02 > Math.abs(l) ? c() : (i = requestAnimationFrame(t));
                    };
                  i = requestAnimationFrame(t);
                },
                stop: (c = () => {
                  cancelAnimationFrame(i);
                  i = 0;
                  l = 0;
                }),
              }),
            O = () => (y ? toRem(P.current.height) : 0),
            k = () => {
              var e, t;
              return null != (e = null == (t = u.current) ? undefined : t.scrollTop) ? e : window.scrollY;
            },
            R = () => {
              let e = u.current;
              return y && e ? toRem(Math.max(0, e.scrollHeight - e.clientHeight)) : 1 / 0;
            },
            D = (e) => toRem(logicalPoint(e, P.current).y),
            N = (e) => {
              let t = (0, layoutUnits.q5)(e);
              u.current ? (u.current.scrollTop = t) : window.scrollTo(window.scrollX, t);
            },
            I = () => {
              b = false;
              _ = pendingScroll(0);
              window.removeEventListener("touchmove", L);
              window.removeEventListener("touchend", B);
              window.removeEventListener("touchcancel", U);
            },
            F = () => {
              x.stop();
              I();
              "pulling" === d.current && j("idle", 0);
            };
          function L(e) {
            if (!b) return;
            if ((w || (w = "refreshing" === d.current), 1 !== e.touches.length)) return void F();
            let t = D(e.touches[0]),
              n = _,
              r = updatePull(_, t, toRem(k()), e.cancelable, m.current, w ? 0 : v.current, R(), O());
            if (((_ = r), r.shouldPreventDefault)) {
              if (
                (e.cancelable && e.preventDefault(),
                null !== r.scrollTopAfter && N(r.scrollTopAfter),
                x.record(),
                w)
              )
                return;
              r.rawDistance > 0
                ? (0 === n.rawDistance && T(), C(r.distance))
                : "pulling" === d.current && C(0);
            } else "native-scroll" === r.owner ? F() : "pulling" === d.current && j("pulling", 0);
          }
          function B(e) {
            var t;
            if (!b) return;
            let n = e.changedTouches[0],
              r = n ? D(n) : null,
              i =
                null === r || ("pull-refresh" !== _.owner && "boundary-scroll" !== _.owner)
                  ? null
                  : updatePull(_, r, toRem(k()), true, m.current, w ? 0 : v.current, R(), O());
            i && null !== i.scrollTopAfter && N(i.scrollTopAfter);
            let o =
                null != (t = null == i ? undefined : i.distance)
                  ? t
                  : "pull-refresh" === _.owner
                    ? p.current
                    : 0,
              a = !w && "pulling" === d.current && o >= g.current,
              s = y && "boundary-scroll" === _.owner;
            I();
            s && x.release();
            a ? M() : "pulling" === d.current && j("idle", 0);
          }
          function U() {
            b && F();
          }
          let q = (e) => {
              if (h.current) return;
              if ((null == z || z.cancel(), x.stop(), "refreshing" === d.current)) {
                e.cancelable && e.deltaY < 0 && 0 >= k() && e.preventDefault();
                return;
              }
              let t = e.deltaY >= 0 && E > 0,
                n = e.deltaY < 0 && 0 >= k();
              if (!t && !n) return;
              e.cancelable && e.preventDefault();
              0 === E && e.deltaY < 0 && T();
              let r = dampDistance(
                (E = (function (e, t, n) {
                  if (n <= 0) return 0;
                  let r = Math.min(Math.abs(t), n);
                  return t < 0 ? Math.min(e + r, n) : Math.max(e - r, 0);
                })(E, toRem(e.deltaY), v.current)),
                m.current,
              );
              r > 0 ? C(r) : j("pulling", 0);
              S && clearTimeout(S);
              S = setTimeout(() => {
                S = null;
                E = 0;
                p.current >= g.current ? M() : "pulling" === d.current && j("idle", 0);
              }, 120);
            },
            W = (e) => {
              h.current ||
                (null == z || z.cancel(),
                H(),
                "pulling" === d.current && j("idle", 0),
                x.start(),
                b && F(),
                1 === e.touches.length &&
                  (y || 4 >= toRem(k())) &&
                  ((b = true),
                  (w = "refreshing" === d.current),
                  (_ = pendingScroll(D(e.touches[0]))),
                  y ||
                    window.addEventListener("touchmove", L, {
                      passive: false,
                    }),
                  window.addEventListener("touchend", B),
                  window.addEventListener("touchcancel", U)));
            };
          function H() {
            S && clearTimeout(S);
            S = null;
            E = 0;
          }
          let V = u.current,
            z =
              t && V
                ? (function (e) {
                    let t,
                      { trigger, scroll, momentum } = e,
                      o = trigger.ownerDocument,
                      a = o.defaultView,
                      s = -1 / 0,
                      u = false,
                      l = false,
                      c = false,
                      f = 0,
                      d = 0,
                      h = pendingScroll(0);
                    function p() {
                      clearTimeout(t);
                      o.removeEventListener("click", g, {
                        capture: true,
                      });
                    }
                    function g(e) {
                      0 !== e.detail && (e.preventDefault(), e.stopImmediatePropagation(), p());
                    }
                    function m(r) {
                      u &&
                        ((u = false),
                        o.removeEventListener("mousemove", y),
                        o.removeEventListener("mouseup", b),
                        trigger.removeAttribute("data-mouse-dragging"),
                        l &&
                          (o.addEventListener("click", g, {
                            capture: true,
                          }),
                          (t = setTimeout(p, 0)),
                          e.onEnd(c ? 0 : d, r),
                          r || 0 !== d || momentum.release()),
                        (l = false));
                    }
                    function v() {
                      momentum.stop();
                      m(true);
                    }
                    function y(t) {
                      if (!u) return;
                      if ((1 & t.buttons) == 0) return void v();
                      let o = e.getY(t);
                      if (!l) {
                        if (6 >= Math.abs(e.toActual(o - f))) return;
                        l = true;
                        trigger.setAttribute("data-mouse-dragging", "true");
                      }
                      t.preventDefault();
                      c || (c = e.isRefreshing());
                      let a = e.getLimits(),
                        s = e.toDesign(Math.max(0, scroll.scrollHeight - scroll.clientHeight)),
                        p = updatePull(
                          h,
                          o,
                          e.toDesign(scroll.scrollTop),
                          true,
                          a.maxDistance,
                          c ? 0 : a.rawLimit,
                          s,
                        );
                      h = p;
                      null !== p.scrollTopAfter && (scroll.scrollTop = e.toActual(p.scrollTopAfter));
                      momentum.record();
                      d !== p.distance && ((d = p.distance), c || e.onPull(d));
                    }
                    function b(e) {
                      0 === e.button && m(false);
                    }
                    function w(t) {
                      if (
                        Date.now() - s < 800 ||
                        (v(), p(), 0 !== t.button || t.ctrlKey || t.metaKey || t.altKey || t.shiftKey)
                      )
                        return;
                      let n = t.target;
                      if (
                        n instanceof Element &&
                        !n.closest(
                          'input, textarea, select, a, [contenteditable]:not([contenteditable="false"]), [data-no-mouse-drag], button:not([data-note-card]), [role="button"]:not([data-note-card])',
                        )
                      ) {
                        var r, a;
                        e.onStart();
                        momentum.start();
                        u = true;
                        c = e.isRefreshing();
                        d = 0;
                        r = (function (e) {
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
                        })({}, pendingScroll((f = e.getY(t))));
                        a = a = {
                          owner: "boundary-scroll",
                        };
                        Object.getOwnPropertyDescriptors
                          ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(a))
                          : (function (e) {
                              var t = Object.keys(e);
                              if (Object.getOwnPropertySymbols) {
                                var n = Object.getOwnPropertySymbols(e);
                                t.push.apply(t, n);
                              }
                              return t;
                            })(Object(a)).forEach(function (e) {
                              Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(a, e));
                            });
                        h = r;
                        o.addEventListener("mousemove", y);
                        o.addEventListener("mouseup", b);
                      }
                    }
                    function _(e) {
                      u && e.preventDefault();
                    }
                    function E() {
                      o.hidden && v();
                    }
                    function S() {
                      s = Date.now();
                    }
                    trigger.addEventListener("touchstart", S, {
                      passive: true,
                    });
                    o.addEventListener("touchend", S, {
                      passive: true,
                    });
                    trigger.addEventListener("mousedown", w);
                    trigger.addEventListener("dragstart", _);
                    null == a || a.addEventListener("blur", v);
                    null == a || a.addEventListener("resize", v);
                    o.addEventListener("visibilitychange", E);
                    return {
                      cancel: v,
                      dispose() {
                        v();
                        p();
                        trigger.removeEventListener("touchstart", S);
                        o.removeEventListener("touchend", S);
                        trigger.removeEventListener("mousedown", w);
                        trigger.removeEventListener("dragstart", _);
                        null == a || a.removeEventListener("blur", v);
                        null == a || a.removeEventListener("resize", v);
                        o.removeEventListener("visibilitychange", E);
                      },
                    };
                  })({
                    trigger: f,
                    scroll: V,
                    momentum: x,
                    getY: D,
                    toDesign: toRem,
                    toActual: layoutUnits.q5,
                    getLimits: () => ({
                      maxDistance: m.current,
                      rawLimit: v.current,
                    }),
                    isRefreshing: () => "refreshing" === d.current || h.current,
                    onStart: () => {
                      null == $ || $.cancel();
                      F();
                      H();
                    },
                    onPull: (e) => {
                      e > 0 && 0 === p.current && T();
                      C(e);
                    },
                    onEnd: (e, t) => {
                      !t && e >= g.current ? M() : "pulling" === d.current && j("idle", 0);
                    },
                  })
                : null,
            $ =
              n && t && V
                ? (function (e) {
                    let t,
                      { scroll } = e,
                      r = scroll.ownerDocument,
                      i = r.defaultView,
                      o = (function (e, t) {
                        let n = [],
                          r = 0,
                          i = 0,
                          o = null,
                          a = null,
                          s = 0,
                          u = 0;
                        function l(e) {
                          null == t || t(e);
                        }
                        function c() {
                          cancelAnimationFrame(r);
                          r = 0;
                          n = [];
                          i = 0;
                          o = null;
                          a = null;
                        }
                        function f(e, t) {
                          c();
                          n = [
                            {
                              offset: e,
                              time: t,
                            },
                          ];
                          s = t;
                          u = e;
                        }
                        return {
                          start: f,
                          record: function (e, t) {
                            let r = n[n.length - 1];
                            if (!r || t < r.time) return void f(e, t);
                            let s = Math.sign(e - r.offset);
                            if (0 === i) {
                              let t = e - u;
                              Math.abs(t) >= 8 && (i = Math.sign(t));
                            } else if (s === i) o && (e - o.offset) * i > 0 && (o = null);
                            else if (
                              0 !== s &&
                              (null != o || (o = r), (o.offset - e) * i >= 8 && t - o.time >= 40)
                            ) {
                              let e = o;
                              n = n.filter((t) => t.time >= e.time);
                              i = s;
                              a = e;
                              o = null;
                            }
                            for (
                              t === r.time && n.pop(),
                                n.push({
                                  offset: e,
                                  time: t,
                                });
                              n.length > 2 && n[1].time <= t - 80;
                            )
                              n.shift();
                          },
                          release: function (t) {
                            var u, f;
                            let d,
                              h = n[0],
                              p = n[n.length - 1];
                            if (!h || !p) return;
                            let g = p.time - h.time,
                              m = o ? (o.offset - p.offset) * i : 0,
                              v = o ? p.time - o.time : 0,
                              y =
                                o && v > 0
                                  ? Math.sign((u = (p.offset - o.offset) / v)) *
                                    Math.min(200 * Math.abs(u), 0.75 * e.clientHeight)
                                  : null,
                              b = g > 0 ? (p.offset - h.offset) / g : 0,
                              w =
                                0 === i
                                  ? 0
                                  : o && m >= 8
                                    ? ((f = o),
                                      (d = n[0]) && !(f.time <= d.time)
                                        ? (f.offset - d.offset) / (f.time - d.time)
                                        : 0)
                                    : m > 0 && Math.sign(b) !== i
                                      ? 0
                                      : b,
                              _ = {
                                durationMs: Math.max(0, t - s),
                                jitter: m,
                                legacyTravel: y,
                                reversal: a && {
                                  distance: Math.abs(p.offset - a.offset),
                                  durationMs: Math.max(0, t - a.time),
                                },
                              };
                            if ((c(), t < p.time || t - p.time > 80 || 0.02 > Math.abs(w)))
                              return void l(
                                mergePull(copyPull({}, _), {
                                  speed: 0,
                                  travel: 0,
                                }),
                              );
                            let E = Math.abs(w),
                              S = Math.min(200, (0.75 * e.clientHeight) / E);
                            if (!(S > 0)) return;
                            let x = Math.sign(w) * E * S;
                            l(
                              mergePull(copyPull({}, _), {
                                speed: w,
                                travel: x,
                              }),
                            );
                            let O = Math.min(900, S * Math.log(E / 0.02)),
                              P = t - p.time,
                              k = e.scrollTop,
                              A = performance.now() - P;
                            r = requestAnimationFrame(function t(n) {
                              r = 0;
                              let i = Math.min(O, Math.max(P, n - A)),
                                o = k + x * (1 - Math.exp(-i / S)),
                                a = Math.max(0, e.scrollHeight - e.clientHeight);
                              e.scrollTop = Math.max(0, Math.min(a, o));
                              i < O && o > 0 && o < a && (r = requestAnimationFrame(t));
                            });
                          },
                          stop: c,
                          isRunning: () => 0 !== r,
                        };
                      })(scroll, e.onMomentumRelease),
                      a = null,
                      s = false,
                      u = false,
                      l = false,
                      c = 0,
                      f = {
                        clientX: 0,
                        clientY: 0,
                      },
                      d = 0,
                      h = 0,
                      p = 0,
                      g = pendingScroll(0);
                    function m() {
                      clearTimeout(t);
                      scroll.removeEventListener("click", v, {
                        capture: true,
                      });
                    }
                    function v(e) {
                      0 !== e.detail && (e.preventDefault(), e.stopImmediatePropagation(), m());
                    }
                    function y() {
                      clearTimeout(t);
                      scroll.addEventListener("click", v, {
                        capture: true,
                      });
                      t = setTimeout(m, 400);
                    }
                    function b() {
                      cancelAnimationFrame(p);
                      p = 0;
                      d = Math.max(
                        0,
                        Math.min(Math.max(0, scroll.scrollHeight - scroll.clientHeight), d),
                      );
                      scroll.scrollTop = d;
                    }
                    function w(t) {
                      let n = arguments.length > 1 && undefined !== arguments[1] ? arguments[1] : 0;
                      null !== a &&
                        ((a = null),
                        r.removeEventListener("touchend", x),
                        r.removeEventListener("touchcancel", _),
                        (s || u) && y(),
                        s &&
                          (t ? (cancelAnimationFrame(p), (p = 0)) : b(),
                          e.onEnd(l ? 0 : h, t),
                          t || 0 !== h || o.release(n)),
                        (s = false));
                    }
                    function _() {
                      o.stop();
                      w(true);
                    }
                    function E(t, r) {
                      l || (l = e.isRefreshing());
                      let i = e.getLimits(),
                        a = updatePull(
                          g,
                          e.getY(t),
                          e.toDesign(d),
                          true,
                          i.maxDistance,
                          l ? 0 : i.rawLimit,
                          e.toDesign(Math.max(0, scroll.scrollHeight - scroll.clientHeight)),
                        );
                      g = a;
                      null !== a.scrollTopAfter && (d = e.toActual(a.scrollTopAfter));
                      o.record(d, r);
                      h !== a.distance && ((h = a.distance), l || e.onPull(h));
                      p || (p = requestAnimationFrame(b));
                    }
                    function S(e) {
                      if (null === a) return;
                      let t = e.touches[0];
                      1 !== e.touches.length || (null == t ? undefined : t.identifier) !== a
                        ? _()
                        : (!s &&
                            6 >=
                              Math.max(
                                Math.abs(t.clientX - f.clientX),
                                Math.abs(t.clientY - f.clientY),
                              )) ||
                          (e.cancelable ? (e.preventDefault(), (s = true), E(t, e.timeStamp)) : _());
                    }
                    function x(t) {
                      if (t.touches.length > 0) return void _();
                      let n = Array.from(t.changedTouches).find((e) => e.identifier === a);
                      n && (s && e.getY(n) !== g.lastY && E(n, t.timeStamp), w(false, t.timeStamp));
                    }
                    function O(t) {
                      u = o.isRunning();
                      _();
                      m();
                      u && y();
                      e.onStart();
                      let i = t.touches[0];
                      if (1 === t.touches.length && i) {
                        var s, p;
                        a = i.identifier;
                        c = e.getY(i);
                        f = {
                          clientX: i.clientX,
                          clientY: i.clientY,
                        };
                        h = 0;
                        l = e.isRefreshing();
                        d = Math.max(0, scroll.scrollTop);
                        s = (function (e) {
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
                        })({}, pendingScroll(c));
                        p = p = {
                          owner: "boundary-scroll",
                        };
                        Object.getOwnPropertyDescriptors
                          ? Object.defineProperties(s, Object.getOwnPropertyDescriptors(p))
                          : (function (e) {
                              var t = Object.keys(e);
                              if (Object.getOwnPropertySymbols) {
                                var n = Object.getOwnPropertySymbols(e);
                                t.push.apply(t, n);
                              }
                              return t;
                            })(Object(p)).forEach(function (e) {
                              Object.defineProperty(s, e, Object.getOwnPropertyDescriptor(p, e));
                            });
                        g = s;
                        o.start(d, t.timeStamp);
                        r.addEventListener("touchend", x);
                        r.addEventListener("touchcancel", _);
                      }
                    }
                    function P() {
                      r.hidden && _();
                    }
                    scroll.addEventListener("touchstart", O, {
                      passive: true,
                    });
                    scroll.addEventListener("touchmove", S, {
                      passive: false,
                    });
                    scroll.addEventListener("wheel", _, {
                      passive: true,
                    });
                    null == i || i.addEventListener("blur", _);
                    null == i || i.addEventListener("resize", _);
                    r.addEventListener("visibilitychange", P);
                    return {
                      cancel: _,
                      dispose() {
                        _();
                        m();
                        scroll.removeEventListener("touchstart", O);
                        scroll.removeEventListener("touchmove", S);
                        scroll.removeEventListener("wheel", _);
                        null == i || i.removeEventListener("blur", _);
                        null == i || i.removeEventListener("resize", _);
                        r.removeEventListener("visibilitychange", P);
                      },
                    };
                  })({
                    scroll: V,
                    getY: D,
                    toDesign: toRem,
                    toActual: layoutUnits.q5,
                    getLimits: () => ({
                      maxDistance: m.current,
                      rawLimit: v.current,
                    }),
                    isRefreshing: () => "refreshing" === d.current || h.current,
                    onStart: () => {
                      null == z || z.cancel();
                      F();
                      H();
                    },
                    onPull: (e) => {
                      e > 0 && 0 === p.current && T();
                      C(e);
                    },
                    onEnd: (e, t) => {
                      !t && e >= g.current ? M() : "pulling" === d.current && j("idle", 0);
                    },
                    onMomentumRelease: (e) => {
                      let t = A.current;
                      if (!t) return;
                      let { travel, jitter, legacyTravel, reversal } = e,
                        a = (e) => Math.round(10 * e) / 10,
                        s = performance.now();
                      t.recordEvent(notificationApi.E4.TouchRelease, a(travel), s, a(e.durationMs));
                      jitter > 0 &&
                        null !== legacyTravel &&
                        t.recordEvent(notificationApi.E4.TouchJitter, a(legacyTravel), s);
                      reversal &&
                        t.recordEvent(
                          notificationApi.E4.TouchReversal,
                          a(reversal.distance),
                          s,
                          a(reversal.durationMs),
                        );
                    },
                  })
                : null;
          !n &&
            y &&
            f.addEventListener("touchmove", L, {
              passive: false,
            });
          n ||
            f.addEventListener("touchstart", W, {
              passive: true,
            });
          f.addEventListener("wheel", q, {
            passive: false,
          });
          return () => {
            null == $ || $.dispose();
            null == z || z.dispose();
            f.removeEventListener("touchstart", W);
            f.removeEventListener("touchmove", L);
            f.removeEventListener("wheel", q);
            S && clearTimeout(S);
            x.stop();
            I();
          };
        }, [t, n, T, containerRef, M, C, u, j]);
        return mergePagination(copyPagination({}, c), {
          showFeedback: R,
          playUpdated: D,
        });
      })({
        mouseEnabled,
        controlledTouch: r,
        externalRefreshing: l || i,
        onRefresh,
        threshold: a,
        maxDistance: s,
        containerRef: d,
        scrollContainerRef,
        layoutViewport: useChannelViewport(),
      });
    React.useImperativeHandle(
      t,
      () => ({
        showUpdated: playUpdated,
        showUpdatedFeedback: (e) =>
          showFeedback({
            type: "updated",
            authors: e,
          }),
        showLatest: () =>
          showFeedback({
            type: "latest",
          }),
        showError: () =>
          showFeedback({
            type: "error",
          }),
      }),
      [playUpdated, showFeedback],
    );
    let y = "refreshing" === status || pullDistance > 0,
      b = !y && l,
      w =
        "refreshing" === status || l
          ? 1
          : (function (e, t, n) {
              if (e <= 0) return 0;
              let r = dampDistance(rawDistance(t, n), n);
              return r <= 0 ? 1 : Math.min(e / r, 1);
            })(pullDistance, a, s);
    return (
      <div ref={d} className="C1gU7I">
        {(null == feedback ? undefined : feedback.type) === "error" && (
          <StagePortal key={feedback.id}>{translations.get("pullRefresh.failed")}</StagePortal>
        )}
        {feedback && "error" !== feedback.type && (
          <div className="GEjXww" key={feedback.id}>
            <div
              className={""
                .concat("_88AC_", " ")
                .concat(backdropBlur ? "" : "kRN9sk", " ")
                .concat("fERKNC", " ")
                .concat("updated" === feedback.type ? "FMf7Do" : "")}
            >
              <span className="ow4Fh5">
                <sharedImages.p src={refreshIcon} />
              </span>
              {"updated" === feedback.type && (
                <span className="mUQGse">
                  {feedback.authors.map((e) => (
                    <Avatar className="reV_kn" src={e.avatar} key={e.id} />
                  ))}
                </span>
              )}
              <span className="v3DM9T">
                {translations.get(
                  "updated" === feedback.type ? "pullRefresh.updated" : "pullRefresh.latest",
                )}
              </span>
            </div>
          </div>
        )}
        <div
          className={""
            .concat("SypO7o", " ")
            .concat(y ? "XokJti" : "", " ")
            .concat("pulling" !== status ? "yjZiF3" : "")}
          style={{
            "--indicator-scale": String(w),
            "--pull-y": (0, layoutUnits.PI)(b ? a : pullDistance),
          }}
        >
          <div className={"".concat("o9FFGH", " ").concat(b ? "UKNtfN" : "")}>
            {(y || b) && (
              <span className="RX46Io">
                <Spinner />
              </span>
            )}
          </div>
          {children}
        </div>
      </div>
    );
  });

export { FeedScroll };
