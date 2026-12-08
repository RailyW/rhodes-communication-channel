function on(e) {
  var t;
  if ("object" != typeof e || null === e) return null;
  let n = null != (t = e.etag) ? t : e.ETag;
  return "string" == typeof n && n.length > 0 ? n : null;
}
let or = "ricc:dev-tier-selection:v1";
function oi(e) {
  return "auto" === e || "high" === e || "medium" === e || "low" === e;
}
function oo() {
  var e;
  let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : i7();
  return null != (e = oe(or, oi, t)) ? e : "auto";
}
function oa(e) {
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
}
let os = (0, React.createContext)(null);
function ou(e) {
  let { children: children, initialReport: initialReport } = e,
    [r, i] = (0, React.useState)(() =>
      null != initialReport
        ? initialReport
        : (function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis,
              t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return iZ && !t
              ? iZ
              : (iZ = (function () {
                  var e, t, n, r, i, o, a;
                  let s,
                    u,
                    l = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis,
                    c = (function (e) {
                      var t, n, r, i, o, a, s, u;
                      let l,
                        c = {
                          webgl: "none",
                          webgl2Creation: {
                            status: "not-attempted",
                            statusMessage: null,
                            error: null,
                          },
                          derivatives: !1,
                          instancing: !1,
                          fragmentHighp: !1,
                        };
                      if (!e) return c;
                      try {
                        l = e.createElement("canvas");
                      } catch (e) {
                        return (
                          (t = iJ({}, c)),
                          (n = n =
                            {
                              webgl2Creation: {
                                status: "not-attempted",
                                statusMessage: null,
                                error:
                                  (i = e) instanceof Error
                                    ? "".concat(i.name, ": ").concat(i.message)
                                    : String(i),
                              },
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
                          t
                        );
                      }
                      ((l.width = 1), (l.height = 1));
                      try {
                        let e = null != (r = l.getContext("webgl")) ? r : l.getContext("experimental-webgl");
                        if (e)
                          try {
                            let t, n;
                            return iJ(
                              {},
                              c,
                              ((n = !!(
                                (t = (o = e).getShaderPrecisionFormat(35632, 36338)) && t.precision > 0
                              )),
                              {
                                webgl: "webgl1",
                                derivatives: !!o.getExtension("OES_standard_derivatives"),
                                instancing:
                                  "function" == typeof o.drawArraysInstanced ||
                                  !!o.getExtension("ANGLE_instanced_arrays"),
                                fragmentHighp: n,
                              }),
                            );
                          } finally {
                            ((a = e),
                              null == (u = a.getExtension("WEBGL_lose_context")) ||
                                null == (s = u.loseContext) ||
                                s.call(u));
                          }
                      } catch (e) {}
                      return c;
                    })(l.document);
                  return {
                    webgl: c.webgl,
                    webgl2Creation: c.webgl2Creation,
                    derivatives: c.derivatives,
                    instancing: c.instancing,
                    fragmentHighp: c.fragmentHighp,
                    translate3d: i1(l, "transform", "translate3d(0, 0, 0)"),
                    cssAnimation: i1(l, "animation-name", "none"),
                    clipPathInsetRound: i1(l, "clip-path", "inset(0 0 0 0 round 8px)"),
                    clipPathCircle: i1(l, "clip-path", "circle(50% at 50% 50%)"),
                    opacityTransition: i1(l, "transition-property", "opacity"),
                    backdropFilter: i1(l, "backdrop-filter", "blur(1px)"),
                    prefersReducedMotion: !!(null == (e = l.matchMedia)
                      ? void 0
                      : e.call(l, "(prefers-reduced-motion: reduce)").matches),
                    device:
                      ((s = null == (i = (t = l).navigator) ? void 0 : i.hardwareConcurrency),
                      (u = null == (o = t.navigator) ? void 0 : o.deviceMemory),
                      {
                        hardwareConcurrency: iX(s),
                        deviceMemory: iX(u),
                        devicePixelRatio: null != (n = iX(t.devicePixelRatio)) ? n : 1,
                        iosVersion: (function (e) {
                          let t = /(?:iPhone|iPad|iPod).*?OS (\d+)/i.exec(e);
                          if (!t) return null;
                          let n = Number(t[1]);
                          return Number.isFinite(n) ? n : null;
                        })(null != (r = null == (a = t.navigator) ? void 0 : a.userAgent) ? r : ""),
                      }),
                  };
                })(e));
          })(),
    ),
    [o, a] = (0, React.useState)(oo),
    [s, u] = (0, React.useState)({});
  ((0, React.useEffect)(
    () =>
      i0("(prefers-reduced-motion: reduce)", (e) => {
        i((t) => {
          var n, r;
          return t.prefersReducedMotion === e
            ? t
            : ((n = oa({}, t)),
              (r = r =
                {
                  prefersReducedMotion: e,
                }),
              Object.getOwnPropertyDescriptors
                ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(r))
                : (function (e) {
                    var t = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                      var n = Object.getOwnPropertySymbols(e);
                      t.push.apply(t, n);
                    }
                    return t;
                  })(Object(r)).forEach(function (e) {
                    Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(r, e));
                  }),
              n);
        });
      }),
    [],
  ),
    (0, React.useEffect)(() => {
      !(function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i7();
        ot(or, e, t);
      })(o);
    }, [o]));
  let l = (0, React.useCallback)((e) => {
      u((t) => {
        let n = oa({}, t);
        return (
          Object.keys(e).forEach((t) => {
            let r = e[t];
            void 0 === r
              ? delete n[t]
              : Object.assign(n, {
                  [t]: r,
                });
          }),
          n
        );
      });
    }, []),
    c = (0, React.useCallback)(() => u({}), []),
    f = (0, React.useMemo)(() => {
      var e, t, n, i, o, a, u, l, c, f, d;
      return {
        webgl: null != (e = s.webgl) ? e : r.webgl,
        webgl2Creation: r.webgl2Creation,
        derivatives: null != (t = s.derivatives) ? t : r.derivatives,
        instancing: null != (n = s.instancing) ? n : r.instancing,
        fragmentHighp: null != (i = s.fragmentHighp) ? i : r.fragmentHighp,
        translate3d: null != (o = s.translate3d) ? o : r.translate3d,
        cssAnimation: null != (a = s.cssAnimation) ? a : r.cssAnimation,
        clipPathInsetRound: null != (u = s.clipPathInsetRound) ? u : r.clipPathInsetRound,
        clipPathCircle: null != (l = s.clipPathCircle) ? l : r.clipPathCircle,
        opacityTransition: null != (c = s.opacityTransition) ? c : r.opacityTransition,
        backdropFilter: null != (f = s.backdropFilter) ? f : r.backdropFilter,
        prefersReducedMotion: null != (d = s.prefersReducedMotion) ? d : r.prefersReducedMotion,
        device: r.device,
      };
    }, [r, s]),
    d = (0, React.useMemo)(() => {
      var e;
      let t, n, i, o, a, s;
      return ((n = iX((e = r.device).hardwareConcurrency)),
      (i = iX(e.deviceMemory)),
      (o = []),
      (null !== i && i <= 2) || (null !== n && n <= 2)
        ? ((t = "low"),
          null !== i && i <= 2 && o.push("low-memory"),
          null !== n && n <= 2 && o.push("low-cores"))
        : (null !== n && n >= 8) || (null !== i && i >= 4)
          ? ((t = "high"),
            null !== n && n >= 8 && o.push("high-cores"),
            null !== i && i >= 4 && o.push("high-memory"))
          : ((t = "medium"), o.push("default-medium")),
      (a = iX(e.iosVersion)),
      (s = "high" === t && null !== a && a < 15),
      {
        hardwareTier: t,
        tier: s ? "medium" : t,
        reasons: o,
        iosLimited: s,
      }).tier;
    }, [r]),
    h = "auto" === o ? d : o,
    p = (0, React.useMemo)(() => {
      var e, t, n, r, i, o, a, s, u;
      let l, c, d, p, g, m, v, y;
      return (
        (e = (l = i4[h]).backgroundEnabled),
        (t = f),
        (c = e && "none" !== t.webgl && t.derivatives ? "webgl1" : "off"),
        (n = l.waterfallEntryMotion),
        (v = "off"),
        (r = f).opacityTransition && (v = "fadeOnly"),
        r.cssAnimation && r.translate3d && (v = "full"),
        (d = i8(n, v, i2)),
        (i = l.coverFlip),
        (y = "crossFade"),
        (o = f).translate3d && (y = "transformOnly"),
        o.translate3d && o.clipPathInsetRound && (y = "clipPath"),
        (p = i8(i, y, i5)),
        (g = i8(l.fluidCover, "none" === f.webgl ? "image" : "animated", i3)),
        (m = null !== (a = f.device.iosVersion) && a < 15),
        {
          background3d: c,
          backdropBlur: "low" !== h && f.backdropFilter,
          backgroundPixelRatioCap:
            ((s = h), (u = f.device.devicePixelRatio), "low" === s ? 1 : Math.min(u, 2)),
          backgroundMaxRenderSize: l.backgroundMaxRenderSize,
          backgroundFrameIntervalMs: m
            ? Math.max(l.backgroundFrameIntervalMs, i9)
            : l.backgroundFrameIntervalMs,
          backgroundEntranceFrameIntervalMs: l.backgroundFrameIntervalMs,
          backgroundGrid: l.backgroundGrid,
          useInstancedLines: "off" !== c && f.instancing,
          waterfallEntryMotion: f.prefersReducedMotion ? "off" : d,
          coverFlip: f.prefersReducedMotion ? "crossFade" : p,
          fluidCover: f.prefersReducedMotion ? i8(g, "staticFrame", i3) : g,
          fluidCoverFrameIntervalMs: l.fluidCoverFrameIntervalMs,
          fluidCoverPixelRatioCap: l.fluidCoverPixelRatioCap,
        }
      );
    }, [f, h]),
    g = (0, React.useMemo)(
      () => ({
        detected: r,
        inferredTier: d,
        tierSelection: o,
        setTierSelection: a,
        override: s,
        patchOverride: l,
        clearOverride: c,
        effectiveCapability: f,
        tier: h,
        flags: p,
      }),
      [c, r, f, p, d, s, l, h, o],
    );
  return (0, jsxRuntime.jsx)(os.Provider, {
    value: g,
    children: children,
  });
}
function ol() {
  let e = (0, React.useContext)(os);
  if (!e) throw Error("useCapability must be used within CapabilityProvider");
  return e;
}
function oc() {
  return ol().flags;
}
var of = s(6658),
  od = s(4277),
  oh = s(3998);
function op(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
let startupController = new (class {
  async start(e) {
    let {
      notifyReady: notifyReady,
      onReadyError: onReadyError,
      waitForFrames: waitForFrames,
      waitForTimeout: waitForTimeout,
    } = e;
    if (!this.started) {
      ((this.started = !0), await Promise.race([this.waitForBackground(), waitForTimeout(3e3)]));
      try {
        (await notifyReady(), (this.ready = !0));
      } catch (e) {
        onReadyError(e);
      }
      (await waitForFrames(2, 300), this.markShown());
    }
  }
  waitForBackground() {
    return this.backgroundPrepared
      ? Promise.resolve()
      : new Promise((e) => {
          this.releaseBackgroundWait = e;
        });
  }
  markShown() {
    if (!this.shown) for (let e of ((this.shown = !0), this.listeners)) e();
  }
  constructor() {
    (op(this, "shown", !1),
      op(this, "ready", !1),
      op(this, "started", !1),
      op(this, "backgroundPrepared", !1),
      op(this, "releaseBackgroundWait", null),
      op(this, "listeners", new Set()),
      op(this, "isShown", () => this.shown),
      op(this, "isReady", () => this.ready),
      op(this, "subscribe", (e) => (this.listeners.add(e), () => this.listeners.delete(e))),
      op(this, "markBackgroundPrepared", () => {
        var e;
        this.backgroundPrepared ||
          ((this.backgroundPrepared = !0),
          null == (e = this.releaseBackgroundWait) || e.call(this),
          (this.releaseBackgroundWait = null));
      }));
  }
})();
function om() {
  return (0, React.useSyncExternalStore)(
    startupController.subscribe,
    startupController.isShown,
    startupController.isShown,
  );
}
var ov = s(3254);
function oy(e) {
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
}
function ob(e, t) {
  return (
    (t = null != t ? t : {}),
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
        }),
    e
  );
}
function ow(e, t) {
  return window.setTimeout(e, t);
}
function o_(e) {
  window.clearTimeout(e);
}
function oE() {
  return {
    phase: "healthy",
    generation: 0,
    rebuildAttempts: 0,
  };
}
var oS = s(3227),
  ox = s(4107);
function oO(e) {
  let { onSettled: onSettled, onError: onError } = e,
    r = (0, React.useRef)(null);
  return (0, jsxRuntime.jsx)("div", {
    ref: r,
    className: "".concat(oS.A.scene, " ").concat(oS.A.sceneVisible),
    "data-backdrop-scene": "",
    children: (0, jsxRuntime.jsx)(oh.p, {
      className: oS.A.staticImage,
      src: s(8791),
      draggable: !1,
      onStatusChange: (e) => {
        "loaded" === e
          ? (r.current && (0, ox.bo)(r.current), null == onSettled || onSettled())
          : "failed" === e && (null == onError || onError());
      },
    }),
  });
}
function oP(e, t, n, r) {}
function ok(e) {
  let { onSettled: onSettled, onError: onError, ambientMotionPaused: r = !1 } = e,
    i = oc(),
    o = om(),
    a = (0, React.useRef)(!1),
    u = (0, React.useRef)(i.backgroundPixelRatioCap),
    [l, c] = (0, React.useState)(null),
    f = (0, React.useRef)(null),
    [d, h] = (0, React.useState)(oE),
    p = (0, React.useRef)(null),
    [g, m] = (0, React.useState)(null);
  ((u.current = i.backgroundPixelRatioCap),
    p.current ||
      (p.current = (function () {
        let {
            initialVisible: e = !0,
            schedule: t = ow,
            cancelSchedule: n = o_,
            onStateChange: onStateChange,
            onRestoreTimeout: onRestoreTimeout,
            onRebuildStart: onRebuildStart,
            onFallback: onFallback,
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          s = oE(),
          u = e,
          l = null,
          c = null,
          f = !1,
          d = (e) => {
            ((s = e), null == onStateChange || onStateChange(s));
          },
          h = () => {
            null !== c && (n(c), (c = null));
          },
          p = () => {
            (h(), (l = null));
          },
          g = () => {
            p();
            let e = ob(oy({}, s), {
              phase: "fallback",
            });
            (d(e), null == onFallback || onFallback(e));
          },
          m = () => {
            if ((p(), s.rebuildAttempts >= 2)) return void g();
            let e = {
              phase: "rebuilding",
              generation: s.generation + 1,
              rebuildAttempts: s.rebuildAttempts + 1,
            };
            (d(e), null == onRebuildStart || onRebuildStart(e));
          },
          v = () => {
            if (((c = null), f || !u)) return;
            let e = l;
            ((l = null),
              "restore" === e && "waitingRestore" === s.phase
                ? (null == onRestoreTimeout || onRestoreTimeout(s), m())
                : "rebuild" === e && "rebuilding" === s.phase && m());
          },
          y = () => {
            !f && u && l && null === c && (c = t(v, "restore" === l ? 2e3 : 1e3));
          },
          b = (e) => {
            (h(), (l = e), y());
          },
          w = (e) => !f && "fallback" !== s.phase && e === s.generation;
        return {
          getState: () => s,
          contextLost: (e) =>
            !!w(e) &&
            ("waitingRestore" === s.phase ||
              (p(),
              d(
                ob(oy({}, s), {
                  phase: "waitingRestore",
                }),
              ),
              b("restore"),
              !0)),
          contextRecovered: (e) =>
            !!w(e) &&
            "waitingRestore" === s.phase &&
            (p(),
            d(
              ob(oy({}, s), {
                phase: "healthy",
                rebuildAttempts: 0,
              }),
            ),
            !0),
          rendererReady: (e) =>
            !!w(e) &&
            (p(),
            ("healthy" !== s.phase || 0 !== s.rebuildAttempts) &&
              d(
                ob(oy({}, s), {
                  phase: "healthy",
                  rebuildAttempts: 0,
                }),
              ),
            !0),
          creationFailed: (e) =>
            !!w(e) &&
            (p(),
            0 === s.rebuildAttempts
              ? m()
              : s.rebuildAttempts < 2
                ? (d(
                    ob(oy({}, s), {
                      phase: "rebuilding",
                    }),
                  ),
                  b("rebuild"))
                : g(),
            !0),
          visibilityChanged: (e) => {
            f || u === e || ((u = e) ? y() : h());
          },
          dispose: () => {
            f || ((f = !0), p());
          },
        };
      })({
        initialVisible: "hidden" !== document.visibilityState,
        onStateChange: h,
        onRestoreTimeout: (e) => oP("restore-timeout", e, u.current),
        onRebuildStart: (e) => oP("rebuild-start", e, u.current),
        onFallback: (e) => oP("fallback", e, u.current, "已耗尽两次受控重建"),
      })));
  let v = p.current,
    y = null === l && "fallback" !== d.phase && "off" !== i.background3d,
    b = (0, React.useCallback)(() => {
      a.current || ((a.current = !0), null == onSettled || onSettled());
    }, [onSettled]),
    w = (0, React.useCallback)(() => {
      c("background model load failed");
    }, []),
    _ = (0, React.useCallback)(
      (e) => {
        v.contextLost(e);
      },
      [v],
    ),
    E = (0, React.useCallback)(
      (e) => {
        v.contextRecovered(e);
      },
      [v],
    ),
    S = (0, React.useCallback)(
      (e) => {
        v.rendererReady(e);
      },
      [v],
    ),
    x = (0, React.useCallback)(
      (e) => {
        var t, n;
        (startupController.markBackgroundPrepared(),
          (f.current = null != (t = null == (n = (0, of.tX)()) ? void 0 : n.statusMessage) ? t : null),
          v.creationFailed(e));
      },
      [v],
    );
  ((0, React.useEffect)(() => {
    let e = () => {
      v.visibilityChanged("hidden" !== document.visibilityState);
    };
    return (
      document.addEventListener("visibilitychange", e),
      () => {
        (document.removeEventListener("visibilitychange", e), v.dispose());
      }
    );
  }, [v]),
    (0, React.useEffect)(() => {
      if (!y) return void startupController.markBackgroundPrepared();
      let e = !1;
      return (
        Promise.all([s.e("160"), s.e("767")])
          .then(s.bind(s, 5114))
          .then(
            (t) => {
              let { Background3DScene: Background3DScene } = t;
              e || m(() => Background3DScene);
            },
            (t) => {
              e ||
                (v.getState(),
                u.current,
                t instanceof Error ? t.message : String(t),
                c(t instanceof Error ? t.message : String(t)));
            },
          ),
        () => {
          e = !0;
        }
      );
    }, [y, v]),
    (0, React.useEffect)(() => {
      null !== l && (null == onError || onError());
    }, [l, onError]));
  let O = "fallback" === d.phase || "off" === i.background3d;
  return ((0, React.useEffect)(() => {
    var e, t;
    if (O || !g)
      return (0, of.ej)(
        ((e = (function (e) {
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
        })({}, (0, ov.p)(i.background3d))),
        (t = t =
          {
            status: O ? "static" : "initializing",
            staticImageSize: O
              ? {
                  width: 1920,
                  height: 1080,
                }
              : null,
            reason:
              null !== l
                ? "module-load-failed"
                : "fallback" === d.phase
                  ? "recovery-exhausted"
                  : "off" === i.background3d
                    ? "budget-or-capability"
                    : null,
            statusMessage: null != l ? l : "fallback" === d.phase ? f.current : null,
          }),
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
            }),
        e),
      ).clear;
  }, [g, i.background3d, l, d.phase, O]),
  null !== l)
    ? null
    : O
      ? (0, jsxRuntime.jsx)(
          oO,
          {
            onSettled: b,
            onError: onError,
          },
          "settled",
        )
      : g
        ? (0, jsxRuntime.jsx)(
            g,
            {
              revealAllowed: o,
              generation: d.generation,
              rebuildAttempt: d.rebuildAttempts,
              forceWebGL1: "webgl1" === i.background3d,
              pixelRatioCap: i.backgroundPixelRatioCap,
              maxRenderSize: i.backgroundMaxRenderSize,
              frameIntervalMs: i.backgroundFrameIntervalMs,
              entranceFrameIntervalMs: i.backgroundEntranceFrameIntervalMs,
              grid: i.backgroundGrid,
              useInstancedLines: i.useInstancedLines,
              ambientMotionPaused: r,
              onSettled: b,
              onLoadFailed: w,
              onContextLost: _,
              onContextRecovered: E,
              onRendererReady: S,
              onRendererCreated: startupController.markBackgroundPrepared,
              onCreationFailed: x,
            },
            d.generation,
          )
        : null;
}
function oA(e) {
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
}
function oj(e, t) {
  return (
    (t = null != t ? t : {}),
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
        }),
    e
  );
}
(s(3674), s(7112));
var oC,
  oT,
  oR,
  oM,
  oD,
  oN,
  oI = {};
((oI.d = (e, t, n) => {
  var r = (t, n) => {
    for (var r in t)
      oI.o(t, r) &&
        !oI.o(e, r) &&
        Object.defineProperty(e, r, {
          enumerable: !0,
          [n]: t[r],
        });
  };
  (r(t, "get"), r(n, "value"));
}),
  (oI.g = (() => {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return Function("return this")();
    } catch (e) {
      if ("object" == typeof window) return window;
    }
  })()),
  (oI.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)));
var oF = {};
oI.d(oF, {
  A: () => aa,
});

