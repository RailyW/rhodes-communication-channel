let sJ = [],
  sZ = new Set();
function s0(e) {
  return "unsettling" === e || "handback" === e || "returning" === e || "exited" === e;
}
function s1(e, t) {
  switch (t.type) {
    case "START_MOVE":
      return "measuring" === e ? "moving" : e;
    case "FINISH_MOVE":
      return "moving" === e ? "handoff" : e;
    case "FINISH_HANDOFF":
      return "handoff" === e ? "open" : e;
    case "REQUEST_CLOSE":
      return "open" === e ? "unsettling" : e;
    case "START_HANDBACK":
      return "unsettling" === e ? "handback" : e;
    case "START_RETURN":
      return "handback" === e ? "returning" : e;
    case "FINISH_RETURN":
      return "returning" === e ? "exited" : e;
    case "OPEN_IMMEDIATELY":
      return s0(e) ? e : "open";
    case "EXIT_IMMEDIATELY":
      return "exited";
  }
}
let s2 = sU.vA,
  s5 = sU.Wu,
  s3 = 100 * s5;
function s4(e) {
  return Number.isFinite(e) && e > 0 ? e : 0;
}
function s6(e, t) {
  return Math.max(1, Math.ceil(Math.max(s4(e), s4(t))));
}
let s8 = {
    text: 420,
    pic: 380,
    music: 380,
  },
  s9 = {
    text: 120,
    pic: 120,
    music: 120,
  };
function s7(e, t, n, r) {
  var i, o;
  let a,
    s,
    u =
      ((a = aW(n.getBoundingClientRect(), r)),
      "music" === e.type ? a : "text" === e.type ? sP(a, iI.PQ) : sP(a, e.note.coverAspectRatio)),
    l = sk(t, u);
  if (!l) return null;
  let c = Number.isFinite((s = Number.parseFloat(window.getComputedStyle(n).borderTopLeftRadius))) ? s : 0,
    f = "music" === e.type ? s6(u.width, u.height) : 0,
    d = "text" === e.type || "music" === e.type;
  return (
    (i = (function (e) {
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
    })(
      {
        origin: t,
        target: u,
      },
      l,
    )),
    (o = o =
      {
        originRadius: d ? e.origin.borderRadius * l.scale : e.origin.borderRadius,
        targetRadius: d ? c : c / l.scale,
        musicCanvasSize: f,
      }),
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
        }),
    i
  );
}
function ue(e) {
  var t, n, r, i;
  let {
      selection: selection,
      emojis: emojis,
      targetRef: targetRef,
      closeRequested: closeRequested,
      pictureReturnInPlace: l = !1,
      captureDetailImage: captureDetailImage,
      onPhaseChange: onPhaseChange,
      onExited: onExited,
    } = e,
    { flags: flags, effectiveCapability: effectiveCapability } = ol(),
    g = useChannelViewport(),
    [m, v] = (0, React.useReducer)(s1, "measuring"),
    [y, b] = (0, React.useState)(null),
    [w, _] = (0, React.useState)(null),
    E = (0, React.useRef)(m),
    S = (0, React.useRef)(y),
    x = (0, React.useRef)("crossFade" === flags.coverFlip),
    O = (0, React.useRef)(!1),
    P = (0, React.useRef)(g),
    k = (0, React.useRef)(performance.now());
  ((E.current = m), (S.current = y), (x.current = "crossFade" === flags.coverFlip), (P.current = g));
  let A = (e) => {
      var t, n;
      let r = P.current;
      for (let i of ((sJ = [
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
              hour12: !1,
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
        ...sJ,
      ].slice(0, 24)),
      sZ))
        i();
    },
    j = (0, React.useRef)(A);
  if (
    ((j.current = A),
    (0, React.useEffect)(() => {
      (onPhaseChange(m), "exited" !== m || O.current || ((O.current = !0), onExited()));
    }, [onExited, onPhaseChange, m]),
    (0, React.useEffect)(() => {
      if (((x.current = "crossFade" === flags.coverFlip), x.current)) {
        (j.current("crossFadeFlag"),
          v({
            type: "OPEN_IMMEDIATELY",
          }));
        return;
      }
      "measuring" !== E.current && j.current("remeasure");
      let e = 0,
        t = 0;
      return (
        (e = requestAnimationFrame(() => {
          t = requestAnimationFrame(() => {
            let e = targetRef.current,
              t = selection.origin.rect;
            if (!e) {
              (j.current("missingTarget"),
                v({
                  type: "OPEN_IMMEDIATELY",
                }));
              return;
            }
            if (!sx(t)) {
              (j.current("invalidOrigin"),
                v({
                  type: "OPEN_IMMEDIATELY",
                }));
              return;
            }
            let n = s7(selection, t, e, g);
            if (!n) {
              (j.current("measureFailed"),
                v({
                  type: "OPEN_IMMEDIATELY",
                }));
              return;
            }
            b(n);
          });
        })),
        () => {
          (cancelAnimationFrame(e), cancelAnimationFrame(t));
        }
      );
    }, [flags.coverFlip, g, selection, targetRef]),
    (0, React.useLayoutEffect)(() => {
      if (!y || "measuring" !== E.current) return;
      let e = requestAnimationFrame(() =>
        v({
          type: "START_MOVE",
        }),
      );
      return () => cancelAnimationFrame(e);
    }, [y]),
    (0, React.useEffect)(() => {
      closeRequested &&
        "open" === m &&
        v({
          type: "REQUEST_CLOSE",
        });
    }, [closeRequested, m]),
    (0, React.useEffect)(() => {
      if ("moving" !== m) return;
      let e = window.setTimeout(
        () =>
          v({
            type: "FINISH_MOVE",
          }),
        s8[selection.type] + 120,
      );
      return () => window.clearTimeout(e);
    }, [m, selection.type]),
    (0, React.useEffect)(() => {
      if ("handoff" !== m) return;
      let e = window.setTimeout(
        () =>
          v({
            type: "FINISH_HANDOFF",
          }),
        s9[selection.type],
      );
      return () => window.clearTimeout(e);
    }, [m, selection.type]),
    (0, React.useEffect)(() => {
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
      let d = aW(u.getBoundingClientRect(), g);
      if (
        ((e = g.width),
        (t = g.height),
        !sx(d) || !(d.left < e) || !(d.top < t) || !(d.left + d.width > 0) || !(d.top + d.height > 0))
      )
        return (a(160), () => window.clearTimeout(i));
      let h = s7(selection, d, f, g);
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
            (cancelAnimationFrame(n), cancelAnimationFrame(r), window.clearTimeout(i));
          })
        : (a(160), () => window.clearTimeout(i));
    }, [captureDetailImage, g, m, l, selection, targetRef]),
    (0, React.useEffect)(() => {
      if ("handback" !== m) return;
      let e = 0,
        t = 0,
        n = () =>
          v({
            type: "START_RETURN",
          }),
        r = window.setTimeout(n, 96);
      return (
        (e = requestAnimationFrame(() => {
          t = requestAnimationFrame(n);
        })),
        () => {
          (cancelAnimationFrame(e), cancelAnimationFrame(t), window.clearTimeout(r));
        }
      );
    }, [m]),
    (0, React.useEffect)(() => {
      if ("returning" !== m) return;
      let e = window.setTimeout(
        () =>
          v({
            type: "FINISH_RETURN",
          }),
        s8[selection.type] + 120,
      );
      return () => window.clearTimeout(e);
    }, [m, selection.type]),
    (0, React.useEffect)(() => {
      let e = (e) => {
          let t = E.current;
          ("open" !== t && "exited" !== t && j.current(e),
            s0(t)
              ? v({
                  type: "EXIT_IMMEDIATELY",
                })
              : "open" !== t &&
                v({
                  type: "OPEN_IMMEDIATELY",
                }));
        },
        t = () => e("resize"),
        n = () => {
          "hidden" === document.visibilityState && e("visibilityHidden");
        };
      return (
        window.addEventListener("resize", t),
        document.addEventListener("visibilitychange", n),
        () => {
          (window.removeEventListener("resize", t), document.removeEventListener("visibilitychange", n));
        }
      );
    }, []),
    !y || "exited" === m)
  )
    return null;
  let C = "failed" === selection.origin.musicCoverStatus,
    T =
      (null == (r = selection.note.coverParams) ? void 0 : r.type) === "music"
        ? selection.note.coverParams.fluid
        : iI.C6,
    R = "measuring" === m || "moving" === m || "handoff" === m || "handback" === m || "returning" === m,
    M = {
      "--origin-left": sO(y.origin.left),
      "--origin-top": sO(y.origin.top),
      "--origin-width": sO(y.origin.width),
      "--origin-height": sO(y.origin.height),
      "--target-width": sO(y.target.width),
      "--target-height": sO(y.target.height),
      "--translate-x": sO(y.translateX),
      "--translate-y": sO(y.translateY),
      "--transition-scale": String(y.scale),
      "--transition-inverse-scale": String(sS((i = y.scale)) ? 1 / i : 1),
      "--origin-radius": sO(y.originRadius),
      "--target-radius": sO(y.targetRadius),
      "--transition-duration": "".concat(s8[selection.type], "ms"),
      "--cover-fade-duration": "".concat(Math.round(0.55 * s8[selection.type]), "ms"),
      "--music-canvas-size": sO(y.musicCanvasSize),
      "--music-mask-source": "".concat(72, "%"),
      "--music-mask-clip": "".concat(s3, "%"),
    };
  return (0, jsxRuntime.jsxs)("div", {
    className: (function (e, t, n) {
      let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        i = [sR.proxy, sR[t], "measuring" !== e && "returning" !== e ? sR.proxyAtTarget : sR.proxyAtSource];
      return (
        n && i.push(sR.proxyVisible),
        ("measuring" === e || "returning" === e) && i.push(sR.proxyCoverLook),
        "handback" === e && i.push(sR.proxyHandback),
        "returning" === e && i.push(sR.proxyReturning),
        "pic" === t && s0(e) && i.push(sR.pictureClosing),
        r.noClip && i.push(sR.noClip),
        r.noCircle && i.push(sR.noCircle),
        r.pictureInPlace && s0(e) && i.push(sR.pictureInPlace),
        i.join(" ")
      );
    })(m, selection.type, R, {
      noClip: "clipPath" !== flags.coverFlip,
      noCircle: !effectiveCapability.clipPathCircle,
      pictureInPlace: "pic" === selection.type && l,
    }),
    style: M,
    onTransitionEnd: (e) => {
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
    },
    children: [
      "text" === selection.type &&
        (0, jsxRuntime.jsx)(sX, {
          selection: selection,
          emojis: emojis,
          className: sR.textVisual,
        }),
      "pic" === selection.type &&
        (0, jsxRuntime.jsx)(s$, {
          url: null != (t = selection.origin.pictureFrameUrl) ? t : selection.note.coverUrl,
          detailUrl: w,
          initialLoadStatus: null != (n = selection.origin.pictureLoadStatus) ? n : "loading",
        }),
      "music" === selection.type &&
        (0, jsxRuntime.jsx)(sW, {
          sourceFrameUrl: selection.origin.musicFrameUrl,
          failed: C,
          params: T,
          className: sR.musicVisual,
        }),
      (0, jsxRuntime.jsx)(sD, {
        note: selection.note,
        playIconHidden: C,
      }),
    ],
  });
}
function ut(e) {
  let { children: children } = e;
  return (0, a3.createPortal)(
    (0, jsxRuntime.jsx)("div", {
      className: "dy2XzY",
      children: (0, jsxRuntime.jsx)("div", {
        className: "bdoCZf",
        children: (0, jsxRuntime.jsx)("span", {
          className: "KbVpph",
          children: children,
        }),
      }),
    }),
    channelStage,
  );
}
let un = "#62DBD2";
function ur(e, t, n) {
  let r = n;
  return (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6)
    ? e + (t - e) * 6 * r
    : r < 0.5
      ? t
      : r < 2 / 3
        ? e + (t - e) * (2 / 3 - r) * 6
        : e;
}
let ui = {
    r: Number.parseInt((_ = un.replace("#", "")).slice(0, 2), 16),
    g: Number.parseInt(_.slice(2, 4), 16),
    b: Number.parseInt(_.slice(4, 6), 16),
  },
  uo = (function (e, t, n) {
    let r = e / 255,
      i = t / 255,
      o = n / 255,
      a = Math.max(r, i, o),
      s = Math.min(r, i, o),
      u = (a + s) / 2;
    if (a === s)
      return {
        h: 0,
        s: 0,
        l: u,
      };
    let l = a - s;
    return {
      h:
        360 *
        (a === r ? ((i - o) / l + 6 * (i < o)) / 6 : a === i ? ((o - r) / l + 2) / 6 : ((r - i) / l + 4) / 6),
      s: u > 0.5 ? l / (2 - a - s) : l / (a + s),
      l: u,
    };
  })(ui.r, ui.g, ui.b),
  ua = "data-progress-instant";
function us(e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  if (!e) return;
  n ? e.removeAttribute(ua) : e.setAttribute(ua, "");
  let r = Math.round((Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0) * 1e4) / 1e4;
  e.style.setProperty("--progress", String(r));
}
function uu(e) {
  let t,
    {
      progressRef: progressRef,
      src: src,
      hue: hue,
      playRequested: playRequested,
      interactive: interactive,
      visible: visible,
      closing: u = !1,
      scaleEnter: l = !1,
      failureNoticeId: c = null,
      onToggle: onToggle,
    } = e,
    d = (0, React.useRef)(playRequested);
  u || (d.current = playRequested);
  let h = d.current,
    p = {
      "--progress-fill":
        170 ===
        (t = (function (e) {
          if (!Number.isFinite(e)) return 170;
          let t = e % 360;
          return t < 0 ? t + 360 : t;
        })(hue))
          ? un
          : (function (e) {
              let t,
                n,
                r,
                { h: i, s: o, l: a } = e,
                s = (((i % 360) + 360) % 360) / 360;
              if (0 === o) ((t = a), (n = a), (r = a));
              else {
                let e = a < 0.5 ? a * (1 + o) : a + o - a * o,
                  i = 2 * a - e;
                ((t = ur(i, e, s + 1 / 3)), (n = ur(i, e, s)), (r = ur(i, e, s - 1 / 3)));
              }
              let u = (e) =>
                Math.round(255 * e)
                  .toString(16)
                  .padStart(2, "0");
              return "#".concat(u(t)).concat(u(n)).concat(u(r)).toUpperCase();
            })({
              h: (uo.h + (t - 170) + 360) % 360,
              s: uo.s,
              l: uo.l,
            }),
    };
  return (0, jsxRuntime.jsxs)("div", {
    ref: progressRef,
    className: "".concat("nA776e", " ").concat(visible ? "bT3uM5" : ""),
    style: p,
    children: [
      (0, jsxRuntime.jsxs)("button", {
        type: "button",
        className: "pjETU7",
        onClick: onToggle,
        disabled: !(interactive && src),
        children: [
          (0, jsxRuntime.jsx)("span", {
            className: "dn4wyB",
            children: (0, jsxRuntime.jsx)("span", {
              className: "NQq7i0",
            }),
          }),
          (0, jsxRuntime.jsx)("span", {
            className: "".concat("tigzoR", " ").concat(l ? "U_HNVl" : ""),
            children: (0, jsxRuntime.jsx)(sq, {
              isPlaying: h,
            }),
          }),
        ],
      }),
      null !== c &&
        (0, jsxRuntime.jsx)(
          ut,
          {
            children: translations.get("noteDetail.musicLoadFailed"),
          },
          c,
        ),
    ],
  });
}
function ul(e) {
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
function uc(e, t) {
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
function uf(e, t) {
  return (
    e.width > 0 &&
    e.height > 0 &&
    e.left < t.left + t.width &&
    e.left + e.width > t.left &&
    e.top < t.top + t.height &&
    e.top + e.height > t.top
  );
}
function ud(e, t, n, r) {
  let i = new Map(t.map((e) => [e.id, e])),
    o = [];
  for (let t of e.querySelectorAll("[data-backdrop-card]")) {
    var a, s;
    let e = i.get(null != (a = t.dataset.backdropCard) ? a : "");
    if (!e) continue;
    let u = aW(t.getBoundingClientRect(), r);
    if (!uf(u, n)) continue;
    let l = t.querySelector("[data-backdrop-cover]"),
      c = null;
    for (let t of "text" === e.type
      ? []
      : null != (s = null == l ? void 0 : l.querySelectorAll("img"))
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
                i = null == r ? void 0 : r.querySelector("foreignObject");
              if (!r || !i) return null;
              let o = (e) => aW(e.getBoundingClientRect(), t),
                a = o(r),
                s = Array.from(r.querySelectorAll("image")).find(
                  (e) => Number(getComputedStyle(e).opacity) > 0,
                ),
                u = i.ownerSVGElement,
                l = null == u ? void 0 : u.getScreenCTM(),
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
                    (i.setStart(p, o), (o += e.length), i.setEnd(p, o));
                    let s = aW(i.getBoundingClientRect(), t);
                    if (s.width <= 0 || s.height <= 0) continue;
                    let u = f[a];
                    u && 1 > Math.abs(u.bounds.top - s.top)
                      ? (f[a] = (function (e, t) {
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
                        })(
                          (function (e) {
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
                backgroundUrl: null != (n = null == s ? void 0 : s.getAttribute("href")) ? n : null,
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
      cover: l ? aW(l.getBoundingClientRect(), r) : null,
      image: c,
      coverText: (0, iI.tC)(e.coverMarkup || e.title).slice(0, 40),
      author: e.author.name.slice(0, 24),
    });
  }
  return o;
}
async function uh(e, t) {
  let n = new Map();
  return Promise.all(
    t.map(async (t) => {
      let r = t.textCover;
      if (!(null == r ? void 0 : r.backgroundUrl)) return t;
      let i = n.get(r.backgroundUrl);
      if (!i) {
        var o;
        ((o = r.backgroundUrl),
          (i = new Promise((t) => {
            let n = e.createElement("img"),
              r = (e) => {
                (clearTimeout(i),
                  (n.onload = null),
                  (n.onerror = null),
                  t(e && n.naturalWidth > 0 ? n : null));
              },
              i = setTimeout(() => r(!1), 1500);
            ((n.onload = () => r(!0)),
              (n.onerror = () => r(!1)),
              (n.src = o),
              n.complete && r(n.naturalWidth > 0));
          })),
          n.set(r.backgroundUrl, i));
      }
      return uc(ul({}, t), {
        textCover: uc(ul({}, r), {
          background: await i,
        }),
      });
    }),
  );
}
function up(e, t) {
  let n = t.getContext("2d");
  if (!n) throw Error("Canvas 2D 不可用");
  (t.width !== e.width && (t.width = e.width), t.height !== e.height && (t.height = e.height));
  let r = n.globalCompositeOperation;
  try {
    ((n.globalCompositeOperation = "copy"), n.drawImage(e, 0, 0));
  } finally {
    n.globalCompositeOperation = r;
  }
}
var ug = "SFTXJI";
function um(e) {
  let { report: report } = e;
  return (0, jsxRuntime.jsx)("div", {
    className: "AmRFnh",
    "data-backdrop-timing": !0,
    title:
      "生成 = DOM 采集与画布合成；模糊 = 全部模糊处理。均为主线程提交耗时，不含截帧等待、预览复制及 GPU 完成时间。",
    children:
      (null == report ? void 0 : report.status) === "ready"
        ? "生成 "
            .concat((report.collectMs + report.drawMs).toFixed(1), " ms \xb7 模糊 ")
            .concat(report.blurMs.toFixed(1), " ms")
        : "生成 — ms \xb7 模糊 — ms",
  });
}
function uv(e, t) {
  try {
    return (up(e, t), null);
  } catch (e) {
    return e instanceof Error ? e.message : "预览复制失败";
  }
}
var uy = "RaBPQI";
function ub(e) {
  var t, n;
  let { source: source, sourceElement: sourceElement, onReady: onReady } = e,
    { tier: tier } = ol(),
    { width: width, height: height } = (function (e) {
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
    l = (0, React.useRef)({
      width: width,
      height: height,
    }),
    c = (0, React.useRef)({
      source: source,
      sourceElement: sourceElement,
    }),
    f = (0, React.useRef)(null),
    d = (0, React.useRef)(null),
    [h, p] = (0, React.useState)(!1),
    [g, m] = (0, React.useState)(null),
    v = (0, React.useRef)(!1),
    y = (0, React.useRef)(0),
    [b, w] = (0, React.useState)(!1),
    [_, E] = (0, React.useState)(null),
    { width: S, height: x, inRotate: inRotate } = useChannelViewport(),
    P = (0, React.useSyncExternalStore)(au.zq, au.ny, au.ny);
  return (
    (0, React.useLayoutEffect)(() => () => onReady(!1), [onReady]),
    (0, React.useLayoutEffect)(() => {
      let e = f.current,
        { source: t, sourceElement: n } = c.current,
        r = t.root.current,
        i = null == e ? void 0 : e.parentElement;
      if (!e || !r || !i || S <= 0 || x <= 0) return;
      let a = performance.now(),
        l = !1,
        h = {
          width: S,
          height: x,
          inRotate: inRotate,
        },
        g = (n) => {
          var r;
          if (l) return;
          let i = n instanceof Error ? n.message : "大图背景生成失败";
          (v.current || (p(!1), onReady(!1)),
            m(i),
            null == (r = t.onReport) ||
              r.call(t, {
                status: "failed",
                size: v.current
                  ? {
                      width: e.width,
                      height: e.height,
                    }
                  : {
                      width: width,
                      height: height,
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
              }));
        },
        b = e.ownerDocument.createElement("canvas"),
        _ = a1(
          r.ownerDocument,
          h,
          t.backgroundSnapshot.current,
          async (c) => {
            try {
              var f, _, S;
              t.backgroundSnapshot.current = c;
              let g = performance.now(),
                x = aW(i.getBoundingClientRect(), h),
                O = ud(r, t.notes, x, h),
                k = aQ(r.ownerDocument, h),
                A = (function (e, t) {
                  let n = null == e ? void 0 : e.closest("[data-backdrop-detail-panel]"),
                    r = null == n ? void 0 : n.querySelector("[data-backdrop-detail-body]");
                  if (!e || !n || !r) throw Error("未找到大图后方的详情内容");
                  let i = n.ownerDocument,
                    o = [];
                  for (let e of n.querySelectorAll("[data-backdrop-detail-text]")) {
                    let n = aW(e.getBoundingClientRect(), t),
                      r = i.createTreeWalker(e, NodeFilter.SHOW_TEXT),
                      s = r.nextNode(),
                      u = 0;
                    for (; s && o.length < 60 && u < 120;) {
                      var a;
                      u += 1;
                      let e = null == (a = s.textContent) ? void 0 : a.trim(),
                        l = s.parentElement;
                      if (e && l) {
                        let r = getComputedStyle(l),
                          a = i.createRange();
                        a.selectNodeContents(s);
                        let u = aW(a.getBoundingClientRect(), t);
                        "hidden" !== r.visibility &&
                          "none" !== r.display &&
                          uf(u, n) &&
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
                    panel: aW(n.getBoundingClientRect(), t),
                    body: aW(r.getBoundingClientRect(), t),
                    bodyColor: getComputedStyle(r).backgroundColor,
                    image: s,
                    imageBounds: aW(e.getBoundingClientRect(), t),
                    texts: o,
                  };
                })(n, h),
                j = aX(r.ownerDocument, h),
                C = performance.now(),
                T = await uh(r.ownerDocument, O);
              if (l) return;
              let R = performance.now(),
                M = (function (e, t, n, r, i, o, a) {
                  let s = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                    u =
                      arguments.length > 8 && void 0 !== arguments[8]
                        ? arguments[8]
                        : {
                            width: 120,
                            height: 80,
                          },
                    { width: l, height: c } = u,
                    f = performance.now(),
                    d = () => {
                      let t = e.ownerDocument.createElement("canvas");
                      return ((t.width = l), (t.height = c), t);
                    };
                  ((e.width = l), (e.height = c));
                  let h = d(),
                    p = d(),
                    g = d(),
                    m = d(),
                    v = p.getContext("2d"),
                    y = g.getContext("2d"),
                    b = m.getContext("2d"),
                    w = e.getContext("2d");
                  if (!v || !y || !b || !w) throw Error("大图背景 Canvas 2D 不可用");
                  let _ = a0(h, n, t, 0, r, i, 0, null, {
                      width: l,
                      height: c,
                    }),
                    E = l / t.width,
                    S = c / t.height;
                  v.drawImage(h, 0, 0);
                  let x = performance.now();
                  aY(h, y, b, ((18 * a) / 28) * E, ((18 * a) / 28) * S);
                  let O = performance.now() - x;
                  (v.save(), v.scale(E, S), v.translate(-t.left, -t.top));
                  let { panel: panel, body: body, image: image, imageBounds: imageBounds } = o;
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
                    let e = aZ(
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
                    (v.save(),
                      v.beginPath(),
                      v.rect(e.bounds.left, e.bounds.top, e.bounds.width, e.bounds.height),
                      v.clip(),
                      (v.fillStyle = e.color),
                      (v.font = "".concat(e.fontSize, "px sans-serif")),
                      (v.textBaseline = "top"));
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
                    (t && v.fillText(t, e.bounds.left, n), v.restore());
                  }
                  (v.restore(),
                    v.save(),
                    v.scale(E, S),
                    v.translate(-t.left, -t.top),
                    aJ(v, s, !0),
                    v.restore());
                  let C = performance.now();
                  return (
                    aY(p, y, w, a * E, a * S),
                    (w.fillStyle = "rgba(255, 255, 255, 0.18)"),
                    w.fillRect(0, 0, l, c),
                    {
                      images: _.images + +!!o.image,
                      drawMs: C - f - O - _.blurMs,
                      blurMs: _.blurMs + O + performance.now() - C,
                    }
                  );
                })(b, x, T, c, k, A, (0, au.q5)(28, P), j, {
                  width: width,
                  height: height,
                }),
                D = performance.now();
              up(b, e);
              let N = performance.now() - D;
              ((v.current = !0), (y.current += 1), p(!0), m(null), onReady(!0));
              let I =
                ((_ = (function (e) {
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
                })(
                  {
                    status: "ready",
                    size: {
                      width: width,
                      height: height,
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
                let t = uv(e, d.current);
                (m(t), t || w(!0));
              }
            } catch (e) {
              g(e);
            }
          },
          g,
        );
      return () => {
        ((l = !0), _());
      };
    }, [S, x, inRotate, P, onReady, width, height]),
    (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
      children: [
        (0, jsxRuntime.jsx)("canvas", {
          ref: f,
          width: l.current.width,
          height: l.current.height,
          className: "".concat("kF0qhq", " ").concat(h && source.applyToBackdrop ? uy : ""),
          "aria-hidden": "true",
          tabIndex: -1,
          "data-lightbox-backdrop-canvas": !0,
          "data-backdrop-frame": y.current,
          "data-generation-ms": _ ? _.collectMs + _.drawMs : void 0,
          "data-blur-ms": null == _ ? void 0 : _.blurMs,
        }),
        source.preview &&
          (0, a3.createPortal)(
            (0, jsxRuntime.jsxs)("aside", {
              className: "tAJsdH",
              "aria-label": "大图 Canvas 背景预览",
              "data-lightbox-backdrop-preview": !0,
              children: [
                (0, jsxRuntime.jsx)("div", {
                  className: "UMW1bb",
                  title: null != g ? g : void 0,
                  children: g
                    ? b
                      ? "大图 Canvas \xb7 沿用上一帧"
                      : "大图 Canvas 预览不可用"
                    : h
                      ? "大图 Canvas "
                          .concat(null == _ || null == (t = _.size) ? void 0 : t.width, "\xd7")
                          .concat(null == _ || null == (n = _.size) ? void 0 : n.height, " \xb7 静态")
                      : "大图 Canvas \xb7 生成中",
                }),
                (0, jsxRuntime.jsx)("canvas", {
                  ref: d,
                  width: l.current.width,
                  height: l.current.height,
                  className: "".concat("Lag012", " ").concat(b ? uy : ""),
                  "aria-hidden": "true",
                  tabIndex: -1,
                }),
                (0, jsxRuntime.jsx)(um, {
                  report: _,
                }),
              ],
            }),
            channelStage,
          ),
      ],
    })
  );
}
function uw(e) {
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
function u_(e, t) {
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
function uE(e) {
  return "".concat(-100 * e, "%");
}
function uS(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function ux(e, t, n, r, i, o) {
  if ("vertical" === e.owner)
    return {
      state: e,
      shouldPreventDefault: !1,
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
        shouldPreventDefault: !1,
      };
    if (t <= 1.1 * n)
      return {
        state: u_(uw({}, e), {
          owner: "vertical",
        }),
        shouldPreventDefault: !1,
      };
    u = "horizontal";
  }
  let l = Math.max(1, r - e.lastTime),
    c = uS((t - e.lastX) / l, -3, 3),
    f = "horizontal" === e.owner ? 0.55 * e.velocityX + 0.45 * c : c;
  return {
    state: u_(uw({}, e), {
      owner: u,
      lastX: t,
      lastTime: r,
      offsetX: o <= 1 || (0 === i && a > 0) || (i === o - 1 && a < 0) ? 0 : a,
      velocityX: f,
    }),
    shouldPreventDefault: !0,
  };
}
function uO(e, t, n) {
  return n ? 80 : Math.round(uS(e / Math.max(Math.abs(t), 0.8), 160, 260));
}
function uP() {
  return (
    "function" == typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
function uk(e) {
  return e instanceof Element && null !== e.closest('[data-carousel-gesture-ignore="true"]');
}
