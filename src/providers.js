let gL = ["top", "right", "bottom", "left"];
function gB(e, t, n) {
  if (
    !Number.isFinite(t) ||
    !Number.isFinite(n) ||
    t <= 0 ||
    n <= 0 ||
    "object" != typeof e ||
    null === e ||
    !("top" in e) ||
    !("right" in e) ||
    !("bottom" in e) ||
    !("left" in e)
  )
    return null;
  let { top: top, right: right, bottom: bottom, left: left } = e;
  if (
    "number" != typeof top ||
    "number" != typeof right ||
    "number" != typeof bottom ||
    "number" != typeof left
  )
    return null;
  let s = {
    top: top,
    right: right,
    bottom: bottom,
    left: left,
  };
  return gL.some((e) => !Number.isFinite(s[e]) || s[e] < 0) || left + right >= t || top + bottom >= n
    ? null
    : s;
}
async function gU() {
  let e = await (0, aq.ms)(!1);
  return e.override ? e : null;
}
function gq(e) {
  let { children: children } = e,
    n = (0, React.useRef)(null),
    r = (0, React.useRef)(null),
    { inRotate: inRotate, width: width, height: height } = (0, aq.PF)();
  return (
    (0, React.useLayoutEffect)(() => {
      var e;
      let t,
        n =
          ((e = document.documentElement.style),
          (t = gL.map((t) => {
            let n = "--safe-".concat(t);
            return {
              name: n,
              value: e.getPropertyValue(n),
              priority: e.getPropertyPriority(n),
            };
          })),
          {
            update(t) {
              for (let n of gL) e.setProperty("--safe-".concat(n), "".concat(t[n], "px"));
            },
            dispose() {
              for (let { name: name, value: value, priority: priority } of t)
                value ? e.setProperty(name, value, priority) : e.removeProperty(name);
            },
          });
      return (
        (r.current = n),
        () => {
          (n.dispose(), (r.current = null));
        }
      );
    }, []),
    (0, React.useLayoutEffect)(() => {
      let e = n.current,
        t = r.current;
      if (e && t && !(width <= 0) && !(height <= 0))
        return (function (e) {
          let t,
            n,
            r,
            i = !1,
            o = 0,
            a = (t) => {
              let n = e.inRotate
                ? {
                    top: t.right,
                    right: t.bottom,
                    bottom: t.left,
                    left: t.top,
                  }
                : t;
              (r && n.top === r.top && n.right === r.right && n.bottom === r.bottom && n.left === r.left) ||
                ((r = n), e.onChange(n));
            },
            s = () => {
              let t = ++o,
                { innerWidth: innerWidth, innerHeight: innerHeight } = window;
              if (
                "hidden" === document.visibilityState ||
                !Number.isFinite(innerWidth) ||
                !Number.isFinite(innerHeight) ||
                innerWidth <= 0 ||
                innerHeight <= 0
              )
                return;
              let s = gB(e.readBrowser(), innerWidth, innerHeight);
              s
                ? a(s)
                : (async () => {
                    try {
                      let s = await e.readNative();
                      if (i || t !== o) return;
                      let u = gB(s, innerWidth, innerHeight);
                      u && a(u);
                    } catch (t) {
                      e.onError(t);
                    }
                  })();
            },
            u = () => {
              void 0 === t &&
                (t = window.requestAnimationFrame(() => {
                  ((t = void 0), s());
                }));
            },
            l = () => {
              ((o += 1),
                u(),
                void 0 !== n && window.clearTimeout(n),
                (n = window.setTimeout(() => {
                  ((n = void 0), u());
                }, 160)));
            },
            c = window.visualViewport,
            f = ["resize", "orientationchange", "pageshow", "focus"];
          for (let e of f) window.addEventListener(e, l);
          return (
            document.addEventListener("visibilitychange", l),
            null == c || c.addEventListener("resize", l),
            s(),
            (n = window.setTimeout(() => {
              ((n = void 0), u());
            }, 160)),
            () => {
              for (let e of ((i = !0),
              (o += 1),
              void 0 !== t && window.cancelAnimationFrame(t),
              void 0 !== n && window.clearTimeout(n),
              f))
                window.removeEventListener(e, l);
              (document.removeEventListener("visibilitychange", l),
                null == c || c.removeEventListener("resize", l));
            }
          );
        })({
          inRotate: inRotate,
          readBrowser: () => {
            var t;
            let n;
            return (
              (t = window.getComputedStyle(e)),
              {
                top: (n = (e) => (/^[+-]?(?:\d+\.?\d*|\.\d+)px$/.test(e) ? Number(e.slice(0, -2)) : NaN))(
                  t.marginTop,
                ),
                right: n(t.marginRight),
                bottom: n(t.marginBottom),
                left: n(t.marginLeft),
              }
            );
          },
          readNative: gU,
          onChange: (e) => {
            t.update(e);
          },
          onError: (e) => {
            tx(e, {
              tags: {
                layoutAction: "safeArea",
              },
            });
          },
        });
    }, [inRotate, width, height]),
    (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
      children: [
        (0, jsxRuntime.jsx)("div", {
          ref: n,
          className: "QFIJiE",
        }),
        children,
      ],
    })
  );
}
let gW = {
    store: {},
    updateStore: gF.noop,
  },
  gH = (0, React.createContext)(gW);
// 方向偏好只由右下角按钮修改。默认竖屏按浏览器正向显示，设备标识不参与判断。
const orientationKey = "ricc:orientation:v1";
function readLandscape() {
  try {
    return localStorage.getItem(orientationKey) === "landscape";
  } catch {
    return false;
  }
}

var StoreProvider = (e) => {
  const [landscape, setLandscape] = React.useState(readLandscape);
  // 页面和顶层 dialog 共用逻辑方向，data-rotate 仍只表示是否实际旋转了 90 度。
  React.useLayoutEffect(() => {
    document.body.dataset.orientation = landscape ? "landscape" : "portrait";
  }, [landscape]);

  function toggleOrientation() {
    setLandscape(!landscape);
    try {
      localStorage.setItem(orientationKey, landscape ? "portrait" : "landscape");
    } catch {
      // 浏览器禁止保存站点数据时，本次页面仍能切换。
    }
  }
  let { children: children } = e,
    [r, i] = (0, React.useReducer)(
      (e, t) =>
        (0, gF.isEmpty)(t)
          ? e
          : (function (e) {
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
            })({}, e, t),
      gW.store,
    );
  return (0, jsxRuntime.jsx)(gH.Provider, {
    value: {
      store: r,
      updateStore: i,
      landscape,
      toggleOrientation,
    },
    children: (0, jsxRuntime.jsx)(aq.Oi, {
      // 原版视口组件收到 false 时保持正向，undefined 时根据窗口宽高自动适配横屏。
      // 复用它对点击坐标、滚动、3D 背景及安全区的处理，窗口变化时无需重载。
      inRotate: landscape ? undefined : false,
      children: (0, jsxRuntime.jsx)(gq, {
        children: (0, jsxRuntime.jsx)(od.Td, {
          children: (0, jsxRuntime.jsx)(a8, {
            children: children,
          }),
        }),
      }),
    }),
  });
};
