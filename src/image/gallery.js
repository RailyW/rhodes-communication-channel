function uA(e) {
  var t;
  let n,
    {
      enabled: enabled,
      index: index,
      imageCount: imageCount,
      layoutViewport: layoutViewport,
      gestureRef: gestureRef,
      trackRef: trackRef,
      wheelNavigation: l = !1,
      onIndexChange: onIndexChange,
    } = e,
    f =
      ((t = "u" < typeof navigator ? "" : navigator.userAgent),
      (n = /Chrome\/(\d+)/.exec(t)),
      !(/Android/.test(t) && /;\s*wv\)/.test(t) && null !== n && 65 >= Number(n[1]))),
    [d, h] = (0, React.useState)("idle"),
    p = (0, React.useRef)(enabled),
    g = (0, React.useRef)(index),
    m = (0, React.useRef)(imageCount),
    v = (0, React.useRef)(layoutViewport),
    y = (0, React.useRef)(onIndexChange),
    b = (0, React.useRef)("idle"),
    w = (0, React.useRef)(null),
    _ = (0, React.useRef)(0),
    E = (0, React.useRef)(index),
    S = (0, React.useRef)(null),
    x = (0, React.useRef)(0),
    O = (0, React.useRef)(0),
    P = (0, React.useRef)(null),
    k = (0, React.useRef)(0),
    A = (0, React.useRef)(0);
  ((p.current = enabled),
    (g.current = index),
    (m.current = imageCount),
    (v.current = layoutViewport),
    (y.current = onIndexChange));
  let j = (0, React.useCallback)((e) => {
      b.current !== e && ((b.current = e), h(e));
    }, []),
    C = (0, React.useCallback)(() => {
      ((S.current = null),
        cancelAnimationFrame(x.current),
        (x.current = 0),
        P.current && (clearTimeout(P.current), (P.current = null)));
    }, []),
    T = (0, React.useCallback)(
      (e) => {
        var t;
        ((_.current = e), null == (t = trackRef.current) || t.style.setProperty("--drag-x", sO(e)));
      },
      [trackRef],
    ),
    R = (0, React.useCallback)(
      (e) => {
        ((_.current = e),
          O.current ||
            (O.current = requestAnimationFrame(() => {
              ((O.current = 0), T(_.current));
            })));
      },
      [T],
    ),
    M = (0, React.useCallback)(() => {
      var e;
      let t = null != (e = trackRef.current) ? e : gestureRef.current;
      return t ? Math.max(0, aW(t.getBoundingClientRect(), v.current).width || t.clientWidth) : 0;
    }, [gestureRef, trackRef]),
    D = (0, React.useCallback)(() => {
      if ("settling" !== b.current) return;
      C();
      let e = E.current,
        t = trackRef.current;
      (t && t.style.setProperty("--image-offset", uE(e)),
        T(0),
        (g.current = e),
        (w.current = null),
        j("idle"),
        y.current(e));
    }, [C, j, trackRef, T]),
    N = (0, React.useCallback)(
      (e) => {
        if (
          (cancelAnimationFrame(O.current),
          (O.current = 0),
          C(),
          e.targetIndex === g.current && e.targetOffsetX === _.current)
        ) {
          ((w.current = null), j("idle"));
          return;
        }
        E.current = e.targetIndex;
        let t = trackRef.current;
        if (!t) {
          ((g.current = e.targetIndex), y.current(e.targetIndex), T(0), j("idle"));
          return;
        }
        (t.style.setProperty("--settle-duration", "".concat(e.durationMs, "ms")),
          (S.current = e),
          j("settling"));
      },
      [C, j, trackRef, T],
    );
  (0, React.useLayoutEffect)(() => {
    let e = S.current;
    if ("settling" === d && e)
      return (
        (x.current = requestAnimationFrame(() => {
          var t;
          ((x.current = 0),
            null == (t = trackRef.current) || t.style.setProperty("--image-offset", uE(e.targetIndex)),
            T(0),
            (P.current = setTimeout(D, e.durationMs + 100)));
        })),
        C
      );
  }, [C, D, d, trackRef, T]);
  let I = (0, React.useCallback)(
      (e) => {
        if (!p.current || "idle" !== b.current) return;
        let t = g.current,
          n = Math.min(Math.max(e, 0), Math.max(0, m.current - 1));
        if (n === t) return;
        let r = (t - n) * M();
        N({
          targetIndex: n,
          targetOffsetX: r,
          durationMs: uO(Math.abs(r - _.current), 0, uP()),
        });
      },
      [M, N],
    ),
    F = (0, React.useCallback)(() => {
      I(g.current - 1);
    }, [I]),
    L = (0, React.useCallback)(() => {
      I(g.current + 1);
    }, [I]),
    B = (0, React.useCallback)(
      (e) => {
        (cancelAnimationFrame(O.current), (O.current = 0), C(), (w.current = null), (E.current = e));
        let t = trackRef.current;
        (t && t.style.setProperty("--image-offset", uE(e)), T(0), j("idle"));
      },
      [C, j, trackRef, T],
    );
  return (
    (0, React.useLayoutEffect)(() => {
      (enabled && "idle" !== b.current) || B(index);
    }, [enabled, index, B]),
    (0, React.useEffect)(() => {
      let e = gestureRef.current,
        t = trackRef.current;
      if (!e || !t) return;
      let n = !1,
        r = !1,
        i = () => {
          (window.removeEventListener("touchmove", y),
            window.removeEventListener("touchend", E),
            window.removeEventListener("touchcancel", S),
            (n = !1));
        },
        o = () => {
          (window.removeEventListener("mousemove", x), window.removeEventListener("mouseup", P), (r = !1));
        },
        a = () => {
          ((w.current = null),
            i(),
            o(),
            "dragging" === b.current &&
              N({
                targetIndex: g.current,
                targetOffsetX: 0,
                durationMs: uO(Math.abs(_.current), 0, uP()),
              }));
        },
        c = (e, t) => {
          var n;
          let r = aH(e, v.current);
          ((n = r.x),
            (w.current = {
              owner: "pending",
              startX: n,
              startY: r.y,
              lastX: n,
              lastTime: t,
              offsetX: 0,
              velocityX: 0,
            }));
        },
        d = (e, t, n) => {
          let r = w.current;
          if (!r) return;
          let a = aH(e, v.current),
            s = ux(r, a.x, a.y, t, g.current, m.current);
          if (((w.current = s.state), "vertical" === s.state.owner)) {
            ((w.current = null), i(), o());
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
              let r = aH(e, v.current);
              ("pending" === n.owner || r.x !== n.lastX) &&
                (n = ux(n, r.x, r.y, t, g.current, m.current).state);
            }
            ((w.current = null),
              "horizontal" === n.owner &&
                (cancelAnimationFrame(O.current),
                (O.current = 0),
                T(n.offsetX),
                N(
                  (function (e, t, n, r) {
                    let i = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
                      o = Math.max(0, r),
                      a = uS(0.2 * o, 48, 120),
                      s = Math.abs(e.offsetX) >= a,
                      u =
                        Math.abs(e.offsetX) >= 12 &&
                        Math.abs(e.velocityX) >= 0.5 &&
                        Math.sign(e.offsetX) === Math.sign(e.velocityX),
                      l = e.offsetX < 0 ? 1 : -1,
                      c = uS(s || u ? t + l : t, 0, Math.max(0, n - 1)),
                      f = (t - c) * o;
                    return {
                      targetIndex: c,
                      targetOffsetX: f,
                      durationMs: uO(Math.abs(f - e.offsetX), e.velocityX, i),
                    };
                  })(n, g.current, m.current, M(), uP()),
                )));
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
        (i(), h(r, e.timeStamp));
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
            uk(e.target) ||
            ((n = !0),
            c(e.touches[0], e.timeStamp),
            window.addEventListener("touchmove", y, {
              passive: !1,
            }),
            window.addEventListener("touchend", E),
            window.addEventListener("touchcancel", S));
        },
        B = (e) => {
          !p.current ||
            "idle" !== b.current ||
            0 !== e.button ||
            uk(e.target) ||
            ((r = !0),
            c(e, e.timeStamp),
            window.addEventListener("mousemove", x),
            window.addEventListener("mouseup", P));
        },
        U = (e) => {
          var t, n;
          let r;
          if (!l || !p.current || e.ctrlKey || e.metaKey || m.current <= 1 || uk(e.target)) return;
          let i =
            1 > Math.abs((r = Math.abs((t = e.deltaX)) > Math.abs((n = e.deltaY)) ? t : n))
              ? null
              : r > 0
                ? "next"
                : "previous";
          if (!i) return;
          (e.cancelable && e.preventDefault(), e.stopPropagation());
          let o = Date.now(),
            a = o < A.current;
          ((A.current = o + 240), a || "idle" !== b.current || ("next" === i ? L() : F()));
        },
        q = (e) => {
          e.target === t && "transform" === e.propertyName && "settling" === b.current && D();
        };
      return (
        f &&
          (e.addEventListener("touchstart", I, {
            passive: !0,
          }),
          e.addEventListener("mousedown", B)),
        e.addEventListener("wheel", U, {
          passive: !1,
        }),
        t.addEventListener("transitionend", q),
        () => {
          (e.removeEventListener("touchstart", I),
            e.removeEventListener("mousedown", B),
            e.removeEventListener("wheel", U),
            t.removeEventListener("transitionend", q),
            i(),
            o(),
            cancelAnimationFrame(O.current),
            C());
        }
      );
    }, [C, f, D, gestureRef, M, L, F, R, j, N, trackRef, l, T]),
    {
      dragEnabled: f,
      interaction: d,
      consumeSuppressedClick: (0, React.useCallback)(() => {
        let e = Date.now() <= k.current;
        return ((k.current = 0), e);
      }, []),
      navigatePrevious: F,
      navigateNext: L,
    }
  );
}
function uj(e, t, n, r) {
  var i, o;
  let a = sk(e, t);
  return a
    ? ((i = (function (e) {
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
          origin: e,
          target: t,
        },
        a,
      )),
      (o = o =
        {
          originRadius: n,
          targetRadius: r / a.scale,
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
      i)
    : null;
}
function uC(e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 200,
    r = !1,
    i = () => {
      r || ((r = !0), globalThis.clearTimeout(o), t());
    },
    o = globalThis.setTimeout(i, n);
  return (
    Promise.all(
      e.map((e) =>
        "function" == typeof (null == e ? void 0 : e.decode) ? e.decode().catch(() => void 0) : void 0,
      ),
    ).then(i),
    () => {
      ((r = !0), globalThis.clearTimeout(o));
    }
  );
}
function uT(e, t) {
  return 1 >= Math.abs(e - t);
}
var uR = "LjvrfM",
  uM = "ROc3Ie",
  uD = "Jj7WV0";
function uN(e) {
  let {
    images: images,
    activeIndex: activeIndex,
    fallbackUrl: fallbackUrl,
    visible: visible,
    interaction: interaction,
    trackRef: trackRef,
    imageRefs: imageRefs,
    onActiveImageLoad: onActiveImageLoad,
  } = e;
  return (0, jsxRuntime.jsx)("div", {
    ref: trackRef,
    className: ""
      .concat("GS6npD", " ")
      .concat(visible ? "eaSPFj" : "", " ")
      .concat("dragging" === interaction ? "OZGpYr" : "", " ")
      .concat("settling" === interaction ? "GKNjV9" : ""),
    style: {
      "--image-offset": uE(activeIndex),
      "--drag-x": "0rem",
      "--settle-duration": "260ms",
    },
    children: images.map((e, t) =>
      (0, jsxRuntime.jsx)(
        "div",
        {
          className: "RBWrVw",
          children:
            uT(t, activeIndex) &&
            (0, jsxRuntime.jsx)(oh.p, {
              ref: (e) => {
                let n = imageRefs.current;
                n && (n[t] = e);
              },
              className: "fYQhLs",
              src: e,
              imageVariant: "h1440",
              preferWebp: !1,
              fallbackSrc: fallbackUrl,
              loading: "eager",
              decoding: "async",
              onLoad: () => {
                t === activeIndex && onActiveImageLoad(t);
              },
            }),
        },
        e,
      ),
    ),
  });
}
let uI = s(4463);
function uF(e) {
  let {
    activeIndex: activeIndex,
    imageCount: imageCount,
    visible: visible,
    interactive: interactive,
    onPrevious: onPrevious,
    onNext: onNext,
  } = e;
  return (0, jsxRuntime.jsxs)("div", {
    "data-carousel-gesture-ignore": "true",
    className: ""
      .concat("CuSi9c", " ")
      .concat(visible ? "oq8hpP" : "", " ")
      .concat(interactive ? "ffjvIQ" : ""),
    children: [
      (0, jsxRuntime.jsx)("button", {
        type: "button",
        className: uR,
        onClick: onPrevious,
        disabled: activeIndex <= 0,
        children: (0, jsxRuntime.jsx)(oh.p, {
          className: uM,
          src: uI,
        }),
      }),
      (0, jsxRuntime.jsx)("span", {
        className: uD,
      }),
      (0, jsxRuntime.jsxs)("span", {
        className: "plfnNL",
        children: [activeIndex + 1, "/", imageCount],
      }),
      (0, jsxRuntime.jsx)("span", {
        className: uD,
      }),
      (0, jsxRuntime.jsx)("button", {
        type: "button",
        className: uR,
        onClick: onNext,
        disabled: activeIndex >= imageCount - 1,
        children: (0, jsxRuntime.jsx)(oh.p, {
          className: "".concat(uM, " ").concat("DzogDF"),
          src: uI,
        }),
      }),
    ],
  });
}
function uL(e, t) {
  switch (t.type) {
    case "START_MOVE":
      return "measuring" === e ? "moving" : e;
    case "FINISH_MOVE":
      return "moving" === e ? "open" : e;
    case "REQUEST_CLOSE":
      return "exited" === e || "returning" === e || "handback" === e || "unsettling" === e ? e : "unsettling";
    case "PREPARE_RETURN":
      return "unsettling" === e ? "handback" : e;
    case "START_RETURN":
      return "handback" === e ? "returning" : e;
    case "FINISH_RETURN":
      return "returning" === e ? "exited" : e;
    case "OPEN_IMMEDIATELY":
      return "unsettling" === e || "handback" === e || "returning" === e || "exited" === e ? e : "open";
    case "EXIT_IMMEDIATELY":
      return "exited";
  }
}
function uB(e) {
  return "unsettling" === e || "handback" === e || "returning" === e || "exited" === e;
}
function uU(e) {
  var t;
  let {
      backdropPrototype: backdropPrototype,
      images: images,
      imageIndex: imageIndex,
      fallbackUrl: fallbackUrl,
      origin: origin,
      originRadius: originRadius,
      sourceElement: sourceElement,
      onPrepareReturn: onPrepareReturn,
      onActiveIndexChange: onActiveIndexChange,
      getReturnSource: getReturnSource,
      onExited: onExited,
    } = e,
    {
      flags: { coverFlip: h, backdropBlur: p },
    } = ol(),
    g = useChannelViewport(),
    [m, v] = (0, React.useState)(!1),
    y = !!((null == backdropPrototype ? void 0 : backdropPrototype.applyToBackdrop) && m),
    [b, w] = (0, React.useReducer)(uL, "measuring"),
    [_, E] = (0, React.useState)(imageIndex),
    [S, x] = (0, React.useState)(() => ({
      origin: origin,
      target: origin,
      translateX: 0,
      translateY: 0,
      scale: 1,
      originRadius: originRadius,
      targetRadius: originRadius,
    })),
    O = (0, React.useRef)(null),
    P = (0, React.useRef)(null),
    k = (0, React.useRef)(null),
    A = (0, React.useRef)([]),
    j = (0, React.useRef)(null),
    C = (0, React.useRef)(null),
    T = (0, React.useRef)("crossFade" === h),
    R = (0, React.useRef)(!1),
    M = (0, React.useRef)(_),
    D = (0, React.useRef)(b),
    N = (0, React.useRef)(sourceElement),
    I = (0, React.useRef)(onPrepareReturn),
    F = (0, React.useRef)(getReturnSource),
    L = null != (t = images[_]) ? t : fallbackUrl;
  ((M.current = _),
    (D.current = b),
    (N.current = sourceElement),
    (I.current = onPrepareReturn),
    (F.current = getReturnSource),
    (T.current = "crossFade" === h));
  let {
      dragEnabled: dragEnabled,
      interaction: interaction,
      consumeSuppressedClick: consumeSuppressedClick,
      navigatePrevious: navigatePrevious,
      navigateNext: navigateNext,
    } = uA({
      enabled: "open" === b && images.length > 1,
      index: _,
      imageCount: images.length,
      layoutViewport: g,
      gestureRef: O,
      trackRef: k,
      wheelNavigation: !0,
      onIndexChange: E,
    }),
    V = (0, React.useCallback)(
      (e, t) => {
        var n;
        return (
          (n = t ? aW(t.getBoundingClientRect(), g) : aW(e.getBoundingClientRect(), g)),
          sP(
            n,
            t && t.naturalWidth > 0 && t.naturalHeight > 0
              ? t.naturalWidth / t.naturalHeight
              : sx(origin)
                ? origin.width / origin.height
                : 1,
          )
        );
      },
      [g, origin],
    ),
    z = (0, React.useCallback)(
      (e) => {
        if ("open" !== D.current || e !== M.current) return;
        let t = P.current;
        if (!t) return;
        let n = V(t, A.current[e]);
        x((e) => {
          let t = uj(e.origin, n, e.originRadius, 0);
          return null != t ? t : e;
        });
      },
      [V],
    );
  ((0, React.useEffect)(() => {
    "exited" !== b || R.current || ((R.current = !0), onExited());
  }, [onExited, b]),
    (0, React.useEffect)(() => {
      onActiveIndexChange(_);
    }, [_, onActiveIndexChange]),
    (0, React.useEffect)(() => {
      if (((T.current = "crossFade" === h), T.current))
        return void w({
          type: "OPEN_IMMEDIATELY",
        });
      let e = 0,
        t = 0,
        n = 0;
      return (
        (e = requestAnimationFrame(() => {
          t = requestAnimationFrame(() => {
            var e;
            let t = P.current;
            if (!t || !sx(origin))
              return void w({
                type: "OPEN_IMMEDIATELY",
              });
            let r = A.current[M.current],
              i = uj(origin, V(t, r), originRadius, 0);
            i
              ? (x(i),
                null == r || null == (e = r.decode) || e.call(r).catch(() => void 0),
                (n = requestAnimationFrame(() =>
                  w({
                    type: "START_MOVE",
                  }),
                )))
              : w({
                  type: "OPEN_IMMEDIATELY",
                });
          });
        })),
        () => {
          (cancelAnimationFrame(e), cancelAnimationFrame(t), cancelAnimationFrame(n));
        }
      );
    }, [h, V, origin, originRadius]),
    (0, React.useEffect)(() => {
      if ("open" !== b || !images[_]) return;
      let e = P.current;
      if (!e) return;
      let t = V(e, A.current[_]);
      x((e) => {
        let n = uj(e.origin, t, e.originRadius, 0);
        return null != n ? n : e;
      });
    }, [_, images, V, b]));
  let $ = (0, React.useCallback)(() => {
    "moving" !== D.current ||
      C.current ||
      (C.current = uC([A.current[M.current]], () =>
        w({
          type: "FINISH_MOVE",
        }),
      ));
  }, []);
  ((0, React.useEffect)(() => {
    if ("moving" !== b) return;
    let e = window.setTimeout($, 500);
    return () => {
      var t;
      (window.clearTimeout(e), null == (t = C.current) || t.call(C), (C.current = null));
    };
  }, [$, b]),
    (0, React.useEffect)(() => {
      if ("unsettling" !== b) return;
      let e = 0,
        t = 0,
        n = 0,
        r = () => {},
        i = (e) => {
          n = window.setTimeout(
            () =>
              w({
                type: "EXIT_IMMEDIATELY",
              }),
            e,
          );
        };
      if (T.current) return (I.current(M.current), i(0), () => window.clearTimeout(n));
      I.current(M.current);
      let o = () => {
        let e = F.current(),
          t = N.current,
          n = (null == e ? void 0 : e.isConnected) ? e : (null == t ? void 0 : t.isConnected) ? t : null,
          o = A.current[M.current],
          a = P.current;
        n && o && a
          ? (r = uC([j.current, n instanceof HTMLImageElement ? n : null], () => {
              let e,
                t = uj(
                  aW(n.getBoundingClientRect(), g),
                  V(a, o),
                  Number.isFinite((e = Number.parseFloat(window.getComputedStyle(n).borderTopLeftRadius)))
                    ? e
                    : originRadius,
                  0,
                );
              t
                ? (x(t),
                  w({
                    type: "PREPARE_RETURN",
                  }))
                : i(160);
            }))
          : i(160);
      };
      return (
        (e = requestAnimationFrame(() => {
          t = requestAnimationFrame(o);
        })),
        () => {
          (cancelAnimationFrame(e), cancelAnimationFrame(t), window.clearTimeout(n), r());
        }
      );
    }, [g, V, originRadius, b]),
    (0, React.useEffect)(() => {
      if ("handback" !== b) return;
      let e = 0,
        t = requestAnimationFrame(() => {
          e = requestAnimationFrame(() => {
            w({
              type: "START_RETURN",
            });
          });
        });
      return () => {
        (cancelAnimationFrame(t), cancelAnimationFrame(e));
      };
    }, [b]),
    (0, React.useEffect)(() => {
      if ("returning" !== b) return;
      let e = window.setTimeout(
        () =>
          w({
            type: "FINISH_RETURN",
          }),
        500,
      );
      return () => window.clearTimeout(e);
    }, [b]),
    (0, React.useEffect)(() => {
      let e = (e) => {
        "Escape" !== e.key ||
          e.isComposing ||
          (e.preventDefault(),
          e.stopImmediatePropagation(),
          e.repeat ||
            uB(b) ||
            "idle" !== interaction ||
            w({
              type: "REQUEST_CLOSE",
            }));
      };
      return (window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0));
    }, [interaction, b]));
  let K = () => {
    "idle" === interaction &&
      w({
        type: "REQUEST_CLOSE",
      });
  };
  if ("exited" === b) return null;
  let Y = "measuring" !== b && "returning" !== b,
    Q = "open" === b || "unsettling" === b,
    X = "measuring" === b || "moving" === b || "handback" === b || "returning" === b,
    J = {
      "--origin-left": sO(S.origin.left),
      "--origin-top": sO(S.origin.top),
      "--origin-width": sO(S.origin.width),
      "--origin-height": sO(S.origin.height),
      "--translate-x": sO(S.translateX),
      "--translate-y": sO(S.translateY),
      "--transition-scale": String(S.scale),
      "--origin-radius": sO(S.originRadius),
      "--target-radius": sO(S.targetRadius),
      "--target-width": sO(S.target.width),
      "--target-height": sO(S.target.height),
      "--transition-duration": "".concat(380, "ms"),
      "--chrome-enter-delay": "".concat(220, "ms"),
    },
    Z = "moving" === b || "open" === b,
    ee = "open" === b;
  return (0, jsxRuntime.jsxs)("div", {
    ref: O,
    "data-picture-lightbox": void 0,
    className: ""
      .concat("s7W5RJ", " ")
      .concat(dragEnabled ? "" : "c7g6Up", " ")
      .concat(p ? "" : "Mh415W", " ")
      .concat("moving" === b ? "NCzsdd" : "", " ")
      .concat("returning" === b ? "DLwJxr" : "", " ")
      .concat(y ? "tw2g1E" : ""),
    style: J,
    children: [
      (0, jsxRuntime.jsx)("button", {
        type: "button",
        className: ""
          .concat("FhUF2k", " ")
          .concat(
            "moving" === b || "open" === b || "unsettling" === b || "handback" === b ? "ESf3Ok" : "",
            " ",
          )
          .concat(uB(b) ? "NTgetM" : ""),
        onClick: () => {
          consumeSuppressedClick() || K();
        },
        children:
          backdropPrototype &&
          (0, jsxRuntime.jsx)(ub, {
            source: backdropPrototype,
            sourceElement: sourceElement,
            onReady: v,
          }),
      }),
      (0, jsxRuntime.jsx)("div", {
        ref: P,
        className: "_0AHop",
        children: (0, jsxRuntime.jsx)(uN, {
          images: images,
          activeIndex: _,
          fallbackUrl: fallbackUrl,
          visible: Q,
          interaction: interaction,
          trackRef: k,
          imageRefs: A,
          onActiveImageLoad: z,
        }),
      }),
      (0, jsxRuntime.jsx)("div", {
        className: ""
          .concat("qjAx2D", " ")
          .concat(X ? "DtWzi_" : "", " ")
          .concat(Y ? "rOpDN_" : "uThGL8", " ")
          .concat("unsettling" === b || "handback" === b ? "VO3TjN" : "", " ")
          .concat("returning" === b ? "jDkLPj" : ""),
        onTransitionEnd: (e) => {
          e.target === e.currentTarget &&
            "transform" === e.propertyName &&
            e.elapsedTime > 0 &&
            ("moving" === b && $(),
            "returning" === b &&
              w({
                type: "FINISH_RETURN",
              }));
        },
        children: (0, jsxRuntime.jsx)(oh.p, {
          ref: j,
          className: "sD_QbZ",
          src: L,
          imageVariant: "h1440",
          preferWebp: !1,
          fallbackSrc: fallbackUrl,
          decoding: "async",
        }),
      }),
      (0, jsxRuntime.jsx)("button", {
        type: "button",
        "data-carousel-gesture-ignore": "true",
        className: ""
          .concat("f9kzBt", " ")
          .concat(Z ? "PgItL4" : "", " ")
          .concat(ee ? "a8lcpV" : ""),
        onClick: K,
        disabled: "idle" !== interaction,
        children: (0, jsxRuntime.jsx)("span", {
          className: "jzaesg",
        }),
      }),
      (0, jsxRuntime.jsx)(uF, {
        activeIndex: _,
        imageCount: images.length,
        visible: Z,
        interactive: ee,
        onPrevious: () => {
          "open" !== b || _ <= 0 || navigatePrevious();
        },
        onNext: () => {
          "open" !== b || _ >= images.length - 1 || navigateNext();
        },
      }),
    ],
  });
}
var uq = "LMziF3",
  uW = "KeL5_l";
function uH(e) {
  let { status: status, previewUrl: previewUrl } = e;
  return (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
    children: [
      previewUrl &&
        (0, jsxRuntime.jsx)(oh.p, {
          className: "RddsLJ",
          src: previewUrl,
        }),
      (!previewUrl || "failed" === status) &&
        (0, jsxRuntime.jsx)(sB, {
          className: "".concat("arQNBD", " ").concat(previewUrl ? "OvC6Ie" : ""),
          status: status,
        }),
    ],
  });
}
function ImageGallery(e) {
  var t, n;
  let {
      backdropPrototype: backdropPrototype,
      images: images,
      fallbackUrl: fallbackUrl,
      initialCoverLoadStatus: initialCoverLoadStatus,
      initialCoverUrl: initialCoverUrl,
      coverAspectRatio: coverAspectRatio,
      interactive: interactive,
      controlsVisible: controlsVisible,
      mediaConcealed: mediaConcealed,
      targetRef: targetRef,
      onCurrentImageChange: onCurrentImageChange,
      onImageExposed: onImageExposed,
      onImageClick: onImageClick,
    } = e,
    m = useChannelViewport(),
    [v, y] = (0, React.useState)(0),
    [b, w] = (0, React.useState)(controlsVisible);
  controlsVisible && !b && w(!0);
  let _ = controlsVisible ? "_phBAt" : b ? "c1X1oK" : "",
    [E, S] = (0, React.useState)({}),
    [x, O] = (0, React.useState)(null),
    [P, k] = (0, React.useState)(() => {
      var e, t;
      return (
        (e = images[0]),
        (t = null != initialCoverUrl ? initialCoverUrl : fallbackUrl),
        e && e === t ? sV(e, initialCoverLoadStatus) : {}
      );
    }),
    [A, j] = (0, React.useState)(null),
    [C, T] = (0, React.useState)(null),
    [R, M] = (0, React.useState)(null),
    D = (0, React.useRef)(null),
    N = (0, React.useRef)(null),
    I = (0, React.useRef)(null),
    F = (0, React.useRef)(null),
    { imageRefs: imageRefs, getImageRef: getImageRef } = (function () {
      let e = (0, React.useRef)([]),
        [t] = (0, React.useState)(() => {
          let t;
          return (
            (t = new Map()),
            (n) => {
              let r = t.get(n);
              return (
                r ||
                  ((r = (t) => {
                    e.current && (e.current[n] = t);
                  }),
                  t.set(n, r)),
                r
              );
            }
          );
        });
      return {
        imageRefs: e,
        getImageRef: t,
      };
    })(),
    U = (0, React.useRef)(0),
    q = null !== R;
  U.current = v;
  let {
      dragEnabled: dragEnabled,
      interaction: interaction,
      consumeSuppressedClick: consumeSuppressedClick,
      navigatePrevious: navigatePrevious,
      navigateNext: navigateNext,
    } = uA({
      enabled: interactive && !q && images.length > 1,
      index: v,
      imageCount: images.length,
      layoutViewport: m,
      gestureRef: D,
      trackRef: F,
      wheelNavigation: !0,
      onIndexChange: y,
    }),
    K = (0, React.useCallback)(
      (e) => {
        ((I.current = e), targetRef(e));
      },
      [targetRef],
    ),
    Y = (0, React.useCallback)(() => {
      var e;
      let t = N.current,
        n = null != (e = I.current) ? e : t;
      if (!t || !n) return;
      let { clientWidth: clientWidth, clientHeight: clientHeight } = n;
      if (clientHeight <= 0) return;
      O(clientWidth / clientHeight);
      let o = (function (e, t, n) {
        if (e <= 0 || t <= 0 || !Number.isFinite(n) || n <= 0)
          return {
            width: 0,
            height: 0,
          };
        let r = Math.min(e, t * n);
        return {
          width: r,
          height: r / n,
        };
      })(clientWidth, clientHeight, coverAspectRatio);
      T((e) => ((null == e ? void 0 : e.width) === o.width && e.height === o.height ? e : o));
    }, [coverAspectRatio]),
    Q = (0, React.useMemo)(
      () =>
        C && {
          "--loading-frame-width": sO(C.width),
          "--loading-frame-height": sO(C.height),
        },
      [C],
    );
  ((0, React.useLayoutEffect)(() => {
    if (m.height <= 0) return;
    let e = N.current;
    if (!e) return;
    let t = () => {
      let t = aW(e.getBoundingClientRect(), m);
      j({
        "--controls-left": sO(t.left),
        "--controls-top": sO(t.top),
        "--controls-width": sO(t.width),
        "--controls-height": sO(t.height),
      });
    };
    t();
    let n = new aj(t);
    return (
      n.observe(e),
      window.addEventListener("resize", t),
      () => {
        (n.disconnect(), window.removeEventListener("resize", t));
      }
    );
  }, [m]),
    (0, React.useLayoutEffect)(() => {
      let e = N.current;
      if (!e) return;
      Y();
      let t = new aj(Y);
      return (t.observe(e), () => t.disconnect());
    }, [Y]));
  let X = (0, React.useCallback)(
    (e, t) => {
      var n, r;
      let i =
        (r = null != (n = imageRefs.current[t]) ? n : null) &&
        !(r.naturalWidth <= 0) &&
        !(r.naturalHeight <= 0)
          ? r.naturalWidth / r.naturalHeight
          : null;
      S((t) => {
        var n, r, o, a, s;
        return (
          (n = t),
          (r = e),
          null === (o = i) || n[r] === o
            ? n
            : ((a = (function (e) {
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
              })({}, n)),
              (s = s =
                {
                  [r]: o,
                }),
              Object.getOwnPropertyDescriptors
                ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(s))
                : (function (e) {
                    var t = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                      var n = Object.getOwnPropertySymbols(e);
                      t.push.apply(t, n);
                    }
                    return t;
                  })(Object(s)).forEach(function (e) {
                    Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(s, e));
                  }),
              a)
        );
      });
    },
    [imageRefs],
  );
  ((0, React.useEffect)(() => {
    ((imageRefs.current.length = images.length), y(0), M(null));
    let e = images[0];
    e && X(e, 0);
  }, [imageRefs, images, X]),
    (0, React.useEffect)(() => {
      interactive || M(null);
    }, [interactive]));
  let J = null != (t = images[v]) ? t : fallbackUrl,
    Z = null != (n = E[J]) ? n : null;
  ((0, React.useEffect)(() => {
    onCurrentImageChange({
      url: J,
      aspectRatio: Z,
    });
  }, [Z, J, onCurrentImageChange]),
    (0, React.useEffect)(() => {
      onImageExposed(v);
    }, [v, onImageExposed]));
  let ee = (e) => {
      if (!interactive || q || "idle" !== interaction) return;
      let t = aW(e.getBoundingClientRect(), m);
      if (!sx(t)) return;
      let n = Number.parseFloat(window.getComputedStyle(e).borderTopLeftRadius);
      (M({
        rect: t,
        borderRadius: Number.isFinite(n) ? n : 8,
        sourceElement: e,
      }),
        onImageClick(U.current));
    },
    et = (e) => {
      consumeSuppressedClick() || ee(e.currentTarget);
    },
    en = R
      ? (0, jsxRuntime.jsx)(uU, {
          backdropPrototype: backdropPrototype,
          images: images,
          imageIndex: v,
          fallbackUrl: fallbackUrl,
          origin: R.rect,
          originRadius: R.borderRadius,
          sourceElement: R.sourceElement,
          onPrepareReturn: (e) => {
            ((U.current = e), y(e));
          },
          onActiveIndexChange: onImageExposed,
          getReturnSource: () => {
            var e;
            return null != (e = imageRefs.current[U.current]) ? e : R.sourceElement;
          },
          onExited: () => M(null),
        })
      : null;
  return (0, jsxRuntime.jsxs)("div", {
    ref: D,
    className: "".concat("UKKaWJ", " ").concat(dragEnabled ? "" : "rQzobI"),
    children: [
      (0, jsxRuntime.jsxs)("div", {
        ref: N,
        className: "".concat("UjNaXq", " ").concat(mediaConcealed ? "j2uAiQ" : "sTARpQ"),
        children: [
          (0, jsxRuntime.jsx)("div", {
            ref: K,
            className: "f4Q5sA",
          }),
          (0, jsxRuntime.jsx)("div", {
            ref: F,
            className: ""
              .concat("RHd_yL", " ")
              .concat("dragging" === interaction ? "wMAt5_" : "", " ")
              .concat("settling" === interaction ? "Y1ID53" : "", " ")
              .concat(q ? "zb0SvB" : ""),
            style: {
              "--image-offset": uE(v),
              "--drag-x": "0rem",
              "--settle-duration": "260ms",
            },
            children: images.map((e, t) => {
              var n;
              let r = sH(P, e),
                i = "loaded" === r,
                u = uT(t, v),
                c =
                  0 === t && "loaded" === initialCoverLoadStatus && initialCoverUrl !== e
                    ? initialCoverUrl
                    : null;
              return (0, jsxRuntime.jsxs)(
                "div",
                {
                  className: "jAROrX",
                  children: [
                    Q &&
                      (0, jsxRuntime.jsx)("div", {
                        className: ""
                          .concat("nDKuz9", " ")
                          .concat(i ? "kWjo6e" : "", " ")
                          .concat(c ? "HncVgj" : ""),
                        style: Q,
                        children: (0, jsxRuntime.jsx)(uH, {
                          status: r,
                          previewUrl: c,
                        }),
                      }),
                    u &&
                      (0, jsxRuntime.jsx)(oh.p, {
                        ref: getImageRef(t),
                        className: ""
                          .concat("vqHP0X", " ")
                          .concat(c ? "RLmEI2" : "", " ")
                          .concat(
                            "height" == ((n = E[e]), !n || !x || n >= x ? "width" : "height")
                              ? "fl1do3"
                              : "jRmdPV",
                            " ",
                          )
                          .concat(i ? "MN_K1l" : "", " ")
                          .concat(interactive && i ? "_BzloG" : ""),
                        src: e,
                        imageVariant: "h1440",
                        preferWebp: !1,
                        fallbackSrc: fallbackUrl,
                        loading: "eager",
                        decoding: "async",
                        tabIndex: interactive && i && t === v && !q && "idle" === interaction ? 0 : -1,
                        onClick: et,
                        onKeyDown: (e) => {
                          ("Enter" === e.key || " " === e.key) && (e.preventDefault(), ee(e.currentTarget));
                        },
                        onStatusChange: (n) => {
                          if ("loading" !== n) {
                            var r, i;
                            ("loaded" === n && X(e, t),
                              (r = imageRefs.current[t]),
                              (i = () => k((t) => sz(t, e, n))),
                              "loaded" === n ? uC([r], i) : i());
                          }
                        },
                      }),
                  ],
                },
                e,
              );
            }),
          }),
        ],
      }),
      R && (0, a3.createPortal)(en, channelStage),
      images.length > 1 &&
        A &&
        !q &&
        (0, a3.createPortal)(
          (0, jsxRuntime.jsxs)("div", {
            className: "D_xgea",
            style: A,
            children: [
              v > 0 &&
                (0, jsxRuntime.jsx)("button", {
                  type: "button",
                  className: "".concat(uq, " ").concat("G9h5rz", " ").concat(_),
                  onClick: () => {
                    interactive && !q && navigatePrevious();
                  },
                  disabled: !interactive,
                  children: (0, jsxRuntime.jsx)("span", {
                    className: uW,
                  }),
                }),
              v < images.length - 1 &&
                (0, jsxRuntime.jsx)("button", {
                  type: "button",
                  className: "".concat(uq, " ").concat("lI0JEC", " ").concat(_),
                  onClick: () => {
                    interactive && !q && navigateNext();
                  },
                  disabled: !interactive,
                  children: (0, jsxRuntime.jsx)("span", {
                    className: uW,
                  }),
                }),
              (0, jsxRuntime.jsxs)("div", {
                className: "".concat("S9wjFL", " ").concat(_),
                children: [v + 1, "/", images.length],
              }),
            ],
          }),
          channelStage,
        ),
    ],
  });
}
