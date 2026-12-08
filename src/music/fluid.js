var h$ = "sKaVnJ";
let FluidContext = (0, React.createContext)(null);
function FluidProvider(e) {
  let { children: children } = e,
    n = (0, React.useRef)(null);
  return (
    null != n.current || (n.current = (0, sU.X1)()),
    (0, React.useEffect)(() => {
      let e = n.current;
      return () => (null == e ? void 0 : e.dispose());
    }, []),
    (0, jsxRuntime.jsx)(FluidContext.Provider, {
      value: n.current,
      children: children,
    })
  );
}
function useFluid() {
  let e = (0, React.useContext)(FluidContext);
  if (!e) throw Error("useFluidCoverSnapshotRenderer must be used within FluidCoverSnapshotProvider");
  return e;
}
function hQ(e, t, n) {
  return Math.max(
    1,
    Math.min(n, Math.ceil((Number.isFinite(e) && e > 0 ? e : 1) * (Number.isFinite(t) && t > 0 ? t : 1))),
  );
}
function hX(e) {
  let { url: url, hue: hue, onStatusChange: onStatusChange } = e;
  return (0, jsxRuntime.jsxs)("div", {
    className: h$,
    children: [
      (0, jsxRuntime.jsx)("svg", {
        width: "100%",
        height: "100%",
        children: (0, jsxRuntime.jsx)("rect", {
          width: "100%",
          height: "100%",
          fill: "hsl(".concat(Number.isFinite(hue) ? hue : 0, ", 45%, 94%)"),
        }),
      }),
      (0, jsxRuntime.jsx)("div", {
        className: "MIoHjF",
        children: (0, jsxRuntime.jsx)(oh.p, {
          className: "JU5_Rd",
          src: url,
          imageVariant: "w800",
          draggable: !1,
          preferWebp: !1,
          retryOnError: !0,
          onStatusChange: onStatusChange,
        }),
      }),
    ],
  });
}
let hJ = {
    status: "idle",
  },
  hZ = {
    status: "loading",
  };
function h0(e) {
  let { params: params, size: size, active: active, previewUrl: previewUrl } = e,
    [o, a] = (0, React.useState)(null),
    [s, u] = (0, React.useState)(null),
    l = !!(previewUrl && previewUrl !== o),
    c = (function (e, t, n) {
      let r = useFluid(),
        [i, o] = (0, React.useState)(hJ),
        a = hQ(n, 1, sU.EK);
      return (
        (0, React.useEffect)(() => {
          if (!e) return;
          if (a <= 1) return void o(hZ);
          let n = {
            aborted: !1,
          };
          return (
            o(hZ),
            r
              .request(t, a, {
                maskRadius: s5,
                contentScale: s2,
                signal: n,
              })
              .then((e) => {
                n.aborted ||
                  o(
                    e
                      ? {
                          status: "loaded",
                          url: e,
                        }
                      : {
                          status: "failed",
                        },
                  );
              }),
            () => {
              n.aborted = !0;
            }
          );
        }, [e, t, a, r]),
        i
      );
    })(active && !l, params, size);
  return l && previewUrl
    ? (0, jsxRuntime.jsx)(hX, {
        url: previewUrl,
        hue: params.hue,
        onStatusChange: (e) => {
          "failed" === e && a(previewUrl);
        },
      })
    : "loaded" === c.status && c.url !== s
      ? (0, jsxRuntime.jsx)(oh.p, {
          className: h$,
          src: c.url,
          draggable: !1,
          onStatusChange: (e) => {
            "failed" === e && u(c.url);
          },
        })
      : (0, jsxRuntime.jsx)(sB, {
          status: "idle" === c.status ? "loading" : "loaded" === c.status ? "failed" : c.status,
        });
}
function h1(e) {
  var t, n, r;
  let i,
    o,
    a,
    {
      params: params,
      size: size,
      flags: flags,
      renderLiveCover: renderLiveCover,
      previewUrl: previewUrl,
      playing: playing,
      maskEnabled: maskEnabled,
      onRenderError: onRenderError,
    } = e,
    g =
      ((t = flags.fluidCover),
      (a =
        (o = Math.min((i = Number.isFinite(size) ? Math.max(1, Math.ceil(size)) : 1), Math.ceil(i / 2) + 2)) /
        i),
      {
        size: o,
        pixelRatio: Math.min(1, 360 / o),
        frameIntervalMs: 1e3 / 30,
        contentScale: sU.vA / a,
        maskScale: sU.GO / a,
        renderMode: t,
      }),
    m = Number.isFinite(params.hue) ? params.hue : 0,
    v =
      renderLiveCover && size > 1
        ? (0, jsxRuntime.jsx)(
            sU.oy,
            ((n = (function (e) {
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
                className: "".concat("qcph1j", " ").concat("zS8mIA"),
                params: params,
              },
              g,
            )),
            (r = r =
              {
                paused: !playing || "animated" !== g.renderMode,
                maskEnabled: maskEnabled,
                onRenderError: onRenderError,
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
            n),
          )
        : null;
  return (0, jsxRuntime.jsxs)("div", {
    className: "FnTFWN",
    children: [
      (0, jsxRuntime.jsx)("svg", {
        className: "cXbmmK",
        width: "100%",
        height: "100%",
        children: (0, jsxRuntime.jsx)("rect", {
          width: "100%",
          height: "100%",
          fill: "hsl(".concat(m, ", 45%, 94%)"),
        }),
      }),
      previewUrl &&
        (0, jsxRuntime.jsx)(h0, {
          params: params,
          size: size,
          active: !1,
          previewUrl: previewUrl,
        }),
      v,
    ],
  });
}
function h2() {
  return "u" < typeof document || !document.fonts || "loaded" === document.fonts.status;
}
function h5(e, t) {
  let n = t;
  return () => {
    if (n) {
      n = !1;
      return;
    }
    e();
  };
}

