import { getStorage, readSetting, writeSetting } from "./settings";
import React from "react";

// 根据设备能力与动效偏好选择画质，允许低性能设备降级。
function positiveNumber(e) {
  return "number" == typeof e && Number.isFinite(e) && e > 0 ? e : null;
}
function mergeCapabilities(e) {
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
let cachedCapabilities = null;
function probeDevice(e, t) {
  var n, r;
  let i = arguments.length > 2 && undefined !== arguments[2] ? arguments[2] : globalThis,
    o = null == (n = i.matchMedia) ? undefined : n.call(i, e);
  if (!o) return () => {};
  let a = () => t(o.matches);
  return "function" == typeof o.addEventListener
    ? (o.addEventListener("change", a),
      () => {
        var e;
        return null == (e = o.removeEventListener) ? undefined : e.call(o, "change", a);
      })
    : (null == (r = o.addListener) || r.call(o, a),
      () => {
        var e;
        return null == (e = o.removeListener) ? undefined : e.call(o, a);
      });
}
function supportsStyle(e, t, n) {
  var r;
  let i = null == (r = e.CSS) ? undefined : r.supports;
  return (
    "function" == typeof i &&
    [
      [t, n],
      ["-webkit-".concat(t), n],
      ["".concat(t, ": ").concat(n)],
      ["-webkit-".concat(t, ": ").concat(n)],
    ].some((t) => {
      try {
        return i.apply(e.CSS, t);
      } catch (e) {
        return false;
      }
    })
  );
}
let motionRanks = {
    off: 0,
    fadeOnly: 1,
    full: 2,
  },
  transitionRanks = {
    crossFade: 0,
    transformOnly: 1,
    clipPath: 2,
  },
  backgroundRanks = {
    image: 0,
    staticFrame: 1,
    animated: 2,
  },
  qualityPresets = {
    high: {
      backgroundEnabled: true,
      backgroundMaxRenderSize: {
        width: 2560,
        height: 1440,
      },
      backgroundFrameIntervalMs: 1e3 / 60,
      backgroundGrid: {
        x: 114,
        z: 41,
      },
      waterfallEntryMotion: "full",
      coverFlip: "clipPath",
      fluidCover: "animated",
      fluidCoverFrameIntervalMs: 1e3 / 30,
      fluidCoverPixelRatioCap: 1.5,
    },
    medium: {
      backgroundEnabled: true,
      backgroundMaxRenderSize: {
        width: 2560,
        height: 1440,
      },
      backgroundFrameIntervalMs: 1e3 / 60,
      backgroundGrid: {
        x: 90,
        z: 34,
      },
      waterfallEntryMotion: "full",
      coverFlip: "transformOnly",
      fluidCover: "animated",
      fluidCoverFrameIntervalMs: 1e3 / 30,
      fluidCoverPixelRatioCap: 1.5,
    },
    low: {
      backgroundEnabled: false,
      backgroundMaxRenderSize: {
        width: 1920,
        height: 1080,
      },
      backgroundFrameIntervalMs: 1e3 / 30,
      backgroundGrid: {
        x: 72,
        z: 28,
      },
      waterfallEntryMotion: "fadeOnly",
      coverFlip: "crossFade",
      fluidCover: "animated",
      fluidCoverFrameIntervalMs: 1e3 / 24,
      fluidCoverPixelRatioCap: 1,
    },
  };
function normalizeFlags(e) {
  var t, n;
  let { backgroundEnabled } = e;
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
  })(
    {},
    (function (e, t) {
      if (null == e) return {};
      var n,
        r,
        i,
        o = {};
      if ("u" > typeof Reflect && Reflect.ownKeys) {
        for (i = 0, n = Reflect.ownKeys(Object(e)); i < n.length; i++)
          ((r = n[i]),
            !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (o[r] = e[r]));
        return o;
      }
      if (
        ((o = (function (e, t) {
          if (null == e) return {};
          var n,
            r,
            i = {},
            o = Object.getOwnPropertyNames(e);
          for (r = 0; r < o.length; r++)
            ((n = o[r]),
              !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n]));
          return i;
        })(e, t)),
        Object.getOwnPropertySymbols)
      )
        for (i = 0, n = Object.getOwnPropertySymbols(e); i < n.length; i++)
          ((r = n[i]),
            !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (o[r] = e[r]));
      return o;
    })(e, ["backgroundEnabled"]),
  );
  n = n = {
    background3d: backgroundEnabled ? "webgl1" : "off",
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
  return t;
}
function lowerQuality(e, t, n) {
  return n[e] <= n[t] ? e : t;
}
normalizeFlags(qualityPresets.high);
normalizeFlags(qualityPresets.medium);
normalizeFlags(qualityPresets.low);
let frameInterval = 1e3 / 30;
let tierKey = "ricc:dev-tier-selection:v1";
function isDeviceTier(e) {
  return "auto" === e || "high" === e || "medium" === e || "low" === e;
}
function readDeviceTier() {
  var e;
  let t = arguments.length > 0 && undefined !== arguments[0] ? arguments[0] : getStorage();
  return null != (e = readSetting(tierKey, isDeviceTier, t)) ? e : "auto";
}
function copyFlags(e) {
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
let CapabilityContext = React.createContext(null);
function CapabilityProvider(e) {
  let { children, initialReport } = e,
    [r, i] = React.useState(() =>
      null != initialReport
        ? initialReport
        : (function () {
            let e = arguments.length > 0 && undefined !== arguments[0] ? arguments[0] : globalThis,
              t = arguments.length > 1 && undefined !== arguments[1] && arguments[1];
            return cachedCapabilities && !t
              ? cachedCapabilities
              : (cachedCapabilities = (function () {
                  var e, t, n, r, i, o, a;
                  let s,
                    u,
                    l = arguments.length > 0 && undefined !== arguments[0] ? arguments[0] : globalThis,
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
                          derivatives: false,
                          instancing: false,
                          fragmentHighp: false,
                        };
                      if (!e) return c;
                      try {
                        l = e.createElement("canvas");
                      } catch (e) {
                        t = mergeCapabilities({}, c);
                        n = n = {
                          webgl2Creation: {
                            status: "not-attempted",
                            statusMessage: null,
                            error:
                              (i = e) instanceof Error
                                ? "".concat(i.name, ": ").concat(i.message)
                                : String(i),
                          },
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
                        return t;
                      }
                      l.width = 1;
                      l.height = 1;
                      try {
                        let e =
                          null != (r = l.getContext("webgl")) ? r : l.getContext("experimental-webgl");
                        if (e)
                          try {
                            let t, n;
                            return mergeCapabilities(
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
                            a = e;
                            null == (u = a.getExtension("WEBGL_lose_context")) ||
                              null == (s = u.loseContext) ||
                              s.call(u);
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
                    translate3d: supportsStyle(l, "transform", "translate3d(0, 0, 0)"),
                    cssAnimation: supportsStyle(l, "animation-name", "none"),
                    clipPathInsetRound: supportsStyle(l, "clip-path", "inset(0 0 0 0 round 8px)"),
                    clipPathCircle: supportsStyle(l, "clip-path", "circle(50% at 50% 50%)"),
                    opacityTransition: supportsStyle(l, "transition-property", "opacity"),
                    backdropFilter: supportsStyle(l, "backdrop-filter", "blur(1px)"),
                    prefersReducedMotion: !!(null == (e = l.matchMedia)
                      ? undefined
                      : e.call(l, "(prefers-reduced-motion: reduce)").matches),
                    device:
                      ((s = null == (i = (t = l).navigator) ? undefined : i.hardwareConcurrency),
                      (u = null == (o = t.navigator) ? undefined : o.deviceMemory),
                      {
                        hardwareConcurrency: positiveNumber(s),
                        deviceMemory: positiveNumber(u),
                        devicePixelRatio: null != (n = positiveNumber(t.devicePixelRatio)) ? n : 1,
                        iosVersion: (function (e) {
                          let t = /(?:iPhone|iPad|iPod).*?OS (\d+)/i.exec(e);
                          if (!t) return null;
                          let n = Number(t[1]);
                          return Number.isFinite(n) ? n : null;
                        })(null != (r = null == (a = t.navigator) ? undefined : a.userAgent) ? r : ""),
                      }),
                  };
                })(e));
          })(),
    ),
    [o, a] = React.useState(readDeviceTier),
    [s, u] = React.useState({});
  React.useEffect(
    () =>
      probeDevice("(prefers-reduced-motion: reduce)", (e) => {
        i((t) => {
          var n, r;
          return t.prefersReducedMotion === e
            ? t
            : ((n = copyFlags({}, t)),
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
  );
  React.useEffect(() => {
    !(function (e) {
      let t = arguments.length > 1 && undefined !== arguments[1] ? arguments[1] : getStorage();
      writeSetting(tierKey, e, t);
    })(o);
  }, [o]);
  let l = React.useCallback((e) => {
      u((t) => {
        let n = copyFlags({}, t);
        Object.keys(e).forEach((t) => {
          let r = e[t];
          undefined === r
            ? delete n[t]
            : Object.assign(n, {
                [t]: r,
              });
        });
        return n;
      });
    }, []),
    c = React.useCallback(() => u({}), []),
    f = React.useMemo(() => {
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
    d = React.useMemo(() => {
      var e;
      let t, n, i, o, a, s;
      return ((n = positiveNumber((e = r.device).hardwareConcurrency)),
      (i = positiveNumber(e.deviceMemory)),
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
      (a = positiveNumber(e.iosVersion)),
      (s = "high" === t && null !== a && a < 15),
      {
        hardwareTier: t,
        tier: s ? "medium" : t,
        reasons: o,
        iosLimited: s,
      }).tier;
    }, [r]),
    h = "auto" === o ? d : o,
    p = React.useMemo(() => {
      var e, t, n, r, i, o, a, s, u;
      let l, c, d, p, g, m, v, y;
      e = (l = qualityPresets[h]).backgroundEnabled;
      t = f;
      c = e && "none" !== t.webgl && t.derivatives ? "webgl1" : "off";
      n = l.waterfallEntryMotion;
      v = "off";
      (r = f).opacityTransition && (v = "fadeOnly");
      r.cssAnimation && r.translate3d && (v = "full");
      d = lowerQuality(n, v, motionRanks);
      i = l.coverFlip;
      y = "crossFade";
      (o = f).translate3d && (y = "transformOnly");
      o.translate3d && o.clipPathInsetRound && (y = "clipPath");
      p = lowerQuality(i, y, transitionRanks);
      g = lowerQuality(l.fluidCover, "none" === f.webgl ? "image" : "animated", backgroundRanks);
      m = null !== (a = f.device.iosVersion) && a < 15;
      return {
        background3d: c,
        backdropBlur: "low" !== h && f.backdropFilter,
        backgroundPixelRatioCap:
          ((s = h), (u = f.device.devicePixelRatio), "low" === s ? 1 : Math.min(u, 2)),
        backgroundMaxRenderSize: l.backgroundMaxRenderSize,
        backgroundFrameIntervalMs: m
          ? Math.max(l.backgroundFrameIntervalMs, frameInterval)
          : l.backgroundFrameIntervalMs,
        backgroundEntranceFrameIntervalMs: l.backgroundFrameIntervalMs,
        backgroundGrid: l.backgroundGrid,
        useInstancedLines: "off" !== c && f.instancing,
        waterfallEntryMotion: f.prefersReducedMotion ? "off" : d,
        coverFlip: f.prefersReducedMotion ? "crossFade" : p,
        fluidCover: f.prefersReducedMotion ? lowerQuality(g, "staticFrame", backgroundRanks) : g,
        fluidCoverFrameIntervalMs: l.fluidCoverFrameIntervalMs,
        fluidCoverPixelRatioCap: l.fluidCoverPixelRatioCap,
      };
    }, [f, h]),
    g = React.useMemo(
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
  return <CapabilityContext.Provider value={g}>{children}</CapabilityContext.Provider>;
}
function useCapability() {
  let e = React.useContext(CapabilityContext);
  if (!e) throw Error("useCapability must be used within CapabilityProvider");
  return e;
}
function useFlags() {
  return useCapability().flags;
}

export { CapabilityProvider, probeDevice, useCapability, useFlags };
