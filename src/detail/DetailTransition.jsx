import { musicVisuals, portalApi, postFormat } from "../bridge/runtime";
import { logicalRect } from "../image/geometry";
import {
  adjustImageRect,
  getCornerRadius,
  isPositive,
  isValidRect,
  rectTransform,
} from "../image/transition";
import { useCapability } from "../startup/capabilities";
import { channelStage, useChannelViewport } from "../viewport";
import React from "react";
import { detailTransitionReducer, isDetailClosing } from "./transition";
import {
  MusicTransitionCover,
  MusicTransitionMask,
  PictureLayer,
  TransitionCover,
  transitionClasses,
} from "../image/TransitionCover";

// 根据来源小卡测量详情位置，在进入、关闭时播放原版过渡。
let emptyTransitions = [],
  transitionIds = new Set();
let mediaRatio = musicVisuals.vA,
  mediaHeightRatio = musicVisuals.Wu,
  mediaPercent = 100 * mediaHeightRatio;
function safeSize(e) {
  return Number.isFinite(e) && e > 0 ? e : 0;
}
function textureSize(e, t) {
  return Math.max(1, Math.ceil(Math.max(safeSize(e), safeSize(t))));
}
let openDurations = {
    text: 420,
    pic: 380,
    music: 380,
  },
  fadeDurations = {
    text: 120,
    pic: 120,
    music: 120,
  };
function readTransitionTarget(e, t, n, r) {
  var i, o;
  let a,
    s,
    u =
      ((a = logicalRect(n.getBoundingClientRect(), r)),
      "music" === e.type
        ? a
        : "text" === e.type
          ? adjustImageRect(a, postFormat.PQ)
          : adjustImageRect(a, e.note.coverAspectRatio)),
    l = rectTransform(t, u);
  if (!l) return null;
  let c = Number.isFinite((s = Number.parseFloat(window.getComputedStyle(n).borderTopLeftRadius)))
      ? s
      : 0,
    f = "music" === e.type ? textureSize(u.width, u.height) : 0,
    d = "text" === e.type || "music" === e.type;
  i = (function (e) {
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
      origin: t,
      target: u,
    },
    l,
  );
  o = o = {
    originRadius: d ? e.origin.borderRadius * l.scale : e.origin.borderRadius,
    targetRadius: d ? c : c / l.scale,
    musicCanvasSize: f,
  };
  Object.getOwnPropertyDescriptors
    ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(o))
    : (function (e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t.push.apply(t, n);
        }
        return t;
      })(Object(o)).forEach(function (e) {
        Object.defineProperty(i, e, Object.getOwnPropertyDescriptor(o, e));
      });
  return i;
}
function DetailTransition(e) {
  var t, n, r, i;
  let {
      selection,
      emojis,
      targetRef,
      closeRequested,
      pictureReturnInPlace: l = false,
      captureDetailImage,
      onPhaseChange,
      onExited,
    } = e,
    { flags, effectiveCapability } = useCapability(),
    g = useChannelViewport(),
    [m, v] = React.useReducer(detailTransitionReducer, "measuring"),
    [y, b] = React.useState(null),
    [w, _] = React.useState(null),
    E = React.useRef(m),
    S = React.useRef(y),
    x = React.useRef("crossFade" === flags.coverFlip),
    O = React.useRef(false),
    P = React.useRef(g),
    k = React.useRef(performance.now());
  E.current = m;
  S.current = y;
  x.current = "crossFade" === flags.coverFlip;
  P.current = g;
  let A = (e) => {
      var t, n;
      let r = P.current;
      for (let i of ((emptyTransitions = [
        ((t = (function (e) {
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
          {
            reason: e,
            phase: E.current,
            postType: selection.type,
            elapsedMs: performance.now() - k.current,
            layoutViewport: ""
              .concat(r.width, "x")
              .concat(r.height)
              .concat(r.inRotate ? " rotate" : ""),
          },
        )),
        (n = n =
          {
            at: new Date().toLocaleTimeString("zh-CN", {
              hour12: false,
            }),
            innerWidth: window.innerWidth,
            innerHeight: window.innerHeight,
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
        t),
        ...emptyTransitions,
      ].slice(0, 24)),
      transitionIds))
        i();
    },
    j = React.useRef(A);
  if (
    ((j.current = A),
    React.useEffect(() => {
      onPhaseChange(m);
      "exited" !== m || O.current || ((O.current = true), onExited());
    }, [onExited, onPhaseChange, m]),
    React.useEffect(() => {
      if (((x.current = "crossFade" === flags.coverFlip), x.current)) {
        j.current("crossFadeFlag");
        v({
          type: "OPEN_IMMEDIATELY",
        });
        return;
      }
      "measuring" !== E.current && j.current("remeasure");
      let e = 0,
        t = 0;
      e = requestAnimationFrame(() => {
        t = requestAnimationFrame(() => {
          let e = targetRef.current,
            t = selection.origin.rect;
          if (!e) {
            j.current("missingTarget");
            v({
              type: "OPEN_IMMEDIATELY",
            });
            return;
          }
          if (!isValidRect(t)) {
            j.current("invalidOrigin");
            v({
              type: "OPEN_IMMEDIATELY",
            });
            return;
          }
          let n = readTransitionTarget(selection, t, e, g);
          if (!n) {
            j.current("measureFailed");
            v({
              type: "OPEN_IMMEDIATELY",
            });
            return;
          }
          b(n);
        });
      });
      return () => {
        cancelAnimationFrame(e);
        cancelAnimationFrame(t);
      };
    }, [flags.coverFlip, g, selection, targetRef]),
    React.useLayoutEffect(() => {
      if (!y || "measuring" !== E.current) return;
      let e = requestAnimationFrame(() =>
        v({
          type: "START_MOVE",
        }),
      );
      return () => cancelAnimationFrame(e);
    }, [y]),
    React.useEffect(() => {
      closeRequested &&
        "open" === m &&
        v({
          type: "REQUEST_CLOSE",
        });
    }, [closeRequested, m]),
    React.useEffect(() => {
      if ("moving" !== m) return;
      let e = window.setTimeout(
        () =>
          v({
            type: "FINISH_MOVE",
          }),
        openDurations[selection.type] + 120,
      );
      return () => window.clearTimeout(e);
    }, [m, selection.type]),
    React.useEffect(() => {
      if ("handoff" !== m) return;
      let e = window.setTimeout(
        () =>
          v({
            type: "FINISH_HANDOFF",
          }),
        fadeDurations[selection.type],
      );
      return () => window.clearTimeout(e);
    }, [m, selection.type]),
    React.useEffect(() => {
      var e, t;
      if ("unsettling" !== m) return;
      let n = 0,
        r = 0,
        i = 0,
        a = (e) => {
          i = window.setTimeout(
            () =>
              v({
                type: "EXIT_IMMEDIATELY",
              }),
            e,
          );
        },
        u = selection.origin.sourceElement,
        f = targetRef.current;
      if (x.current || !S.current || !f || !u.isConnected)
        return (a(160 * !x.current), () => window.clearTimeout(i));
      let d = logicalRect(u.getBoundingClientRect(), g);
      if (
        ((e = g.width),
        (t = g.height),
        !isValidRect(d) ||
          !(d.left < e) ||
          !(d.top < t) ||
          !(d.left + d.width > 0) ||
          !(d.top + d.height > 0))
      )
        return (a(160), () => window.clearTimeout(i));
      let h = readTransitionTarget(selection, d, f, g);
      return h
        ? ("pic" !== selection.type || l || _(captureDetailImage()),
          b(h),
          (n = requestAnimationFrame(() => {
            r = requestAnimationFrame(() => {
              v({
                type: "START_HANDBACK",
              });
            });
          })),
          () => {
            cancelAnimationFrame(n);
            cancelAnimationFrame(r);
            window.clearTimeout(i);
          })
        : (a(160), () => window.clearTimeout(i));
    }, [captureDetailImage, g, m, l, selection, targetRef]),
    React.useEffect(() => {
      if ("handback" !== m) return;
      let e = 0,
        t = 0,
        n = () =>
          v({
            type: "START_RETURN",
          }),
        r = window.setTimeout(n, 96);
      e = requestAnimationFrame(() => {
        t = requestAnimationFrame(n);
      });
      return () => {
        cancelAnimationFrame(e);
        cancelAnimationFrame(t);
        window.clearTimeout(r);
      };
    }, [m]),
    React.useEffect(() => {
      if ("returning" !== m) return;
      let e = window.setTimeout(
        () =>
          v({
            type: "FINISH_RETURN",
          }),
        openDurations[selection.type] + 120,
      );
      return () => window.clearTimeout(e);
    }, [m, selection.type]),
    React.useEffect(() => {
      let e = (e) => {
          let t = E.current;
          "open" !== t && "exited" !== t && j.current(e);
          isDetailClosing(t)
            ? v({
                type: "EXIT_IMMEDIATELY",
              })
            : "open" !== t &&
              v({
                type: "OPEN_IMMEDIATELY",
              });
        },
        t = () => e("resize"),
        n = () => {
          "hidden" === document.visibilityState && e("visibilityHidden");
        };
      window.addEventListener("resize", t);
      document.addEventListener("visibilitychange", n);
      return () => {
        window.removeEventListener("resize", t);
        document.removeEventListener("visibilitychange", n);
      };
    }, []),
    !y || "exited" === m)
  )
    return null;
  let C = "failed" === selection.origin.musicCoverStatus,
    T =
      (null == (r = selection.note.coverParams) ? undefined : r.type) === "music"
        ? selection.note.coverParams.fluid
        : postFormat.C6,
    R = "measuring" === m || "moving" === m || "handoff" === m || "handback" === m || "returning" === m,
    M = {
      "--origin-left": getCornerRadius(y.origin.left),
      "--origin-top": getCornerRadius(y.origin.top),
      "--origin-width": getCornerRadius(y.origin.width),
      "--origin-height": getCornerRadius(y.origin.height),
      "--target-width": getCornerRadius(y.target.width),
      "--target-height": getCornerRadius(y.target.height),
      "--translate-x": getCornerRadius(y.translateX),
      "--translate-y": getCornerRadius(y.translateY),
      "--transition-scale": String(y.scale),
      "--transition-inverse-scale": String(isPositive((i = y.scale)) ? 1 / i : 1),
      "--origin-radius": getCornerRadius(y.originRadius),
      "--target-radius": getCornerRadius(y.targetRadius),
      "--transition-duration": "".concat(openDurations[selection.type], "ms"),
      "--cover-fade-duration": "".concat(Math.round(0.55 * openDurations[selection.type]), "ms"),
      "--music-canvas-size": getCornerRadius(y.musicCanvasSize),
      "--music-mask-source": "".concat(72, "%"),
      "--music-mask-clip": "".concat(mediaPercent, "%"),
    };
  return (
    <div
      className={(function (e, t, n) {
        let r = arguments.length > 3 && undefined !== arguments[3] ? arguments[3] : {},
          i = [
            transitionClasses.proxy,
            transitionClasses[t],
            "measuring" !== e && "returning" !== e
              ? transitionClasses.proxyAtTarget
              : transitionClasses.proxyAtSource,
          ];
        n && i.push(transitionClasses.proxyVisible);
        ("measuring" === e || "returning" === e) && i.push(transitionClasses.proxyCoverLook);
        "handback" === e && i.push(transitionClasses.proxyHandback);
        "returning" === e && i.push(transitionClasses.proxyReturning);
        "pic" === t && isDetailClosing(e) && i.push(transitionClasses.pictureClosing);
        r.noClip && i.push(transitionClasses.noClip);
        r.noCircle && i.push(transitionClasses.noCircle);
        r.pictureInPlace && isDetailClosing(e) && i.push(transitionClasses.pictureInPlace);
        return i.join(" ");
      })(m, selection.type, R, {
        noClip: "clipPath" !== flags.coverFlip,
        noCircle: !effectiveCapability.clipPathCircle,
        pictureInPlace: "pic" === selection.type && l,
      })}
      style={M}
      onTransitionEnd={(e) => {
        e.target === e.currentTarget &&
          "transform" === e.propertyName &&
          e.elapsedTime > 0 &&
          ("moving" === m &&
            v({
              type: "FINISH_MOVE",
            }),
          "returning" === m &&
            v({
              type: "FINISH_RETURN",
            }));
      }}
    >
      {"text" === selection.type && (
        <TransitionCover selection={selection} emojis={emojis} className={transitionClasses.textVisual} />
      )}
      {"pic" === selection.type && (
        <PictureLayer
          url={null != (t = selection.origin.pictureFrameUrl) ? t : selection.note.coverUrl}
          detailUrl={w}
          initialLoadStatus={null != (n = selection.origin.pictureLoadStatus) ? n : "loading"}
        />
      )}
      {"music" === selection.type && (
        <MusicTransitionMask
          sourceFrameUrl={selection.origin.musicFrameUrl}
          failed={C}
          params={T}
          className={transitionClasses.musicVisual}
        />
      )}
      <MusicTransitionCover note={selection.note} playIconHidden={C} />
    </div>
  );
}
function StagePortal(e) {
  let { children } = e;
  return portalApi.createPortal(
    <div className="dy2XzY">
      <div className="bdoCZf">
        <span className="KbVpph">{children}</span>
      </div>
    </div>,
    channelStage,
  );
}

export { DetailTransition, StagePortal, mediaHeightRatio, mediaRatio, textureSize };
