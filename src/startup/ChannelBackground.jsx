import { loadModule } from "../vendor/runtime";
import React from "react";
import { sharedImages } from "../bridge/runtime";
import { useFlags } from "./capabilities";
import { deviceUtils, startupController, useStartupShown } from "./controller";

// 背景画布与动态场景加载，维持原版 WebGL 恢复流程。
var backgroundApi = loadModule(3254);
function mergeSettings(e) {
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
function copySettings(e, t) {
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
function scheduleTimer(e, t) {
  return window.setTimeout(e, t);
}
function cancelTimer(e) {
  window.clearTimeout(e);
}
function initialRendererState() {
  return {
    phase: "healthy",
    generation: 0,
    rebuildAttempts: 0,
  };
}
var renderUtils = loadModule(3227),
  sceneAssets = loadModule(4107);
function BackgroundFallback(e) {
  let { onSettled, onError } = e,
    r = React.useRef(null);
  return (
    <div
      ref={r}
      className={"".concat(renderUtils.A.scene, " ").concat(renderUtils.A.sceneVisible)}
      data-backdrop-scene=""
    >
      <sharedImages.p
        className={renderUtils.A.staticImage}
        src={loadModule(8791)}
        draggable={false}
        onStatusChange={(e) => {
          "loaded" === e
            ? (r.current && (0, sceneAssets.bo)(r.current), null == onSettled || onSettled())
            : "failed" === e && (null == onError || onError());
        }}
      />
    </div>
  );
}
function reportBackground(e, t, n, r) {}
function ChannelBackground(e) {
  let { onSettled, onError, ambientMotionPaused: r = false } = e,
    i = useFlags(),
    o = useStartupShown(),
    a = React.useRef(false),
    u = React.useRef(i.backgroundPixelRatioCap),
    [l, c] = React.useState(null),
    f = React.useRef(null),
    [d, h] = React.useState(initialRendererState),
    p = React.useRef(null),
    [SceneRenderer, m] = React.useState(null);
  u.current = i.backgroundPixelRatioCap;
  p.current ||
    (p.current = (function () {
      let {
          initialVisible: e = true,
          schedule: t = scheduleTimer,
          cancelSchedule: n = cancelTimer,
          onStateChange,
          onRestoreTimeout,
          onRebuildStart,
          onFallback,
        } = arguments.length > 0 && undefined !== arguments[0] ? arguments[0] : {},
        s = initialRendererState(),
        u = e,
        l = null,
        c = null,
        f = false,
        d = (e) => {
          s = e;
          null == onStateChange || onStateChange(s);
        },
        h = () => {
          null !== c && (n(c), (c = null));
        },
        p = () => {
          h();
          l = null;
        },
        g = () => {
          p();
          let e = copySettings(mergeSettings({}, s), {
            phase: "fallback",
          });
          d(e);
          null == onFallback || onFallback(e);
        },
        m = () => {
          if ((p(), s.rebuildAttempts >= 2)) return void g();
          let e = {
            phase: "rebuilding",
            generation: s.generation + 1,
            rebuildAttempts: s.rebuildAttempts + 1,
          };
          d(e);
          null == onRebuildStart || onRebuildStart(e);
        },
        v = () => {
          if (((c = null), f || !u)) return;
          let e = l;
          l = null;
          "restore" === e && "waitingRestore" === s.phase
            ? (null == onRestoreTimeout || onRestoreTimeout(s), m())
            : "rebuild" === e && "rebuilding" === s.phase && m();
        },
        y = () => {
          !f && u && l && null === c && (c = t(v, "restore" === l ? 2e3 : 1e3));
        },
        b = (e) => {
          h();
          l = e;
          y();
        },
        w = (e) => !f && "fallback" !== s.phase && e === s.generation;
      return {
        getState: () => s,
        contextLost: (e) =>
          !!w(e) &&
          ("waitingRestore" === s.phase ||
            (p(),
            d(
              copySettings(mergeSettings({}, s), {
                phase: "waitingRestore",
              }),
            ),
            b("restore"),
            true)),
        contextRecovered: (e) =>
          !!w(e) &&
          "waitingRestore" === s.phase &&
          (p(),
          d(
            copySettings(mergeSettings({}, s), {
              phase: "healthy",
              rebuildAttempts: 0,
            }),
          ),
          true),
        rendererReady: (e) =>
          !!w(e) &&
          (p(),
          ("healthy" !== s.phase || 0 !== s.rebuildAttempts) &&
            d(
              copySettings(mergeSettings({}, s), {
                phase: "healthy",
                rebuildAttempts: 0,
              }),
            ),
          true),
        creationFailed: (e) =>
          !!w(e) &&
          (p(),
          0 === s.rebuildAttempts
            ? m()
            : s.rebuildAttempts < 2
              ? (d(
                  copySettings(mergeSettings({}, s), {
                    phase: "rebuilding",
                  }),
                ),
                b("rebuild"))
              : g(),
          true),
        visibilityChanged: (e) => {
          f || u === e || ((u = e) ? y() : h());
        },
        dispose: () => {
          f || ((f = true), p());
        },
      };
    })({
      initialVisible: "hidden" !== document.visibilityState,
      onStateChange: h,
      onRestoreTimeout: (e) => reportBackground("restore-timeout", e, u.current),
      onRebuildStart: (e) => reportBackground("rebuild-start", e, u.current),
      onFallback: (e) => reportBackground("fallback", e, u.current, "已耗尽两次受控重建"),
    }));
  let v = p.current,
    y = null === l && "fallback" !== d.phase && "off" !== i.background3d,
    b = React.useCallback(() => {
      a.current || ((a.current = true), null == onSettled || onSettled());
    }, [onSettled]),
    w = React.useCallback(() => {
      c("background model load failed");
    }, []),
    _ = React.useCallback(
      (e) => {
        v.contextLost(e);
      },
      [v],
    ),
    E = React.useCallback(
      (e) => {
        v.contextRecovered(e);
      },
      [v],
    ),
    S = React.useCallback(
      (e) => {
        v.rendererReady(e);
      },
      [v],
    ),
    x = React.useCallback(
      (e) => {
        var t, n;
        startupController.markBackgroundPrepared();
        f.current =
          null != (t = null == (n = (0, deviceUtils.tX)()) ? undefined : n.statusMessage) ? t : null;
        v.creationFailed(e);
      },
      [v],
    );
  React.useEffect(() => {
    let e = () => {
      v.visibilityChanged("hidden" !== document.visibilityState);
    };
    document.addEventListener("visibilitychange", e);
    return () => {
      document.removeEventListener("visibilitychange", e);
      v.dispose();
    };
  }, [v]);
  React.useEffect(() => {
    if (!y) return void startupController.markBackgroundPrepared();
    let e = false;
    Promise.all([loadModule.e("160"), loadModule.e("767")])
      .then(loadModule.bind(loadModule, 5114))
      .then(
        (t) => {
          let { Background3DScene } = t;
          e || m(() => Background3DScene);
        },
        (t) => {
          e ||
            (v.getState(),
            u.current,
            t instanceof Error ? t.message : String(t),
            c(t instanceof Error ? t.message : String(t)));
        },
      );
    return () => {
      e = true;
    };
  }, [y, v]);
  React.useEffect(() => {
    null !== l && (null == onError || onError());
  }, [l, onError]);
  let O = "fallback" === d.phase || "off" === i.background3d;
  return (React.useEffect(() => {
    var e, t;
    if (O || !SceneRenderer)
      return (0, deviceUtils.ej)(
        ((e = (function (e) {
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
        })({}, (0, backgroundApi.p)(i.background3d))),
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
  }, [SceneRenderer, i.background3d, l, d.phase, O]),
  null !== l) ? null : O ? (
    <BackgroundFallback onSettled={b} onError={onError} key={"settled"} />
  ) : SceneRenderer ? (
    <SceneRenderer
      revealAllowed={o}
      generation={d.generation}
      rebuildAttempt={d.rebuildAttempts}
      forceWebGL1={"webgl1" === i.background3d}
      pixelRatioCap={i.backgroundPixelRatioCap}
      maxRenderSize={i.backgroundMaxRenderSize}
      frameIntervalMs={i.backgroundFrameIntervalMs}
      entranceFrameIntervalMs={i.backgroundEntranceFrameIntervalMs}
      grid={i.backgroundGrid}
      useInstancedLines={i.useInstancedLines}
      ambientMotionPaused={r}
      onSettled={b}
      onLoadFailed={w}
      onContextLost={_}
      onContextRecovered={E}
      onRendererReady={S}
      onRendererCreated={startupController.markBackgroundPrepared}
      onCreationFailed={x}
      key={d.generation}
    />
  ) : null;
}
function mergeProps(e) {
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
function copyProps(e, t) {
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
loadModule(3674);
loadModule(7112);

export { ChannelBackground, copyProps, mergeProps, sceneAssets };
