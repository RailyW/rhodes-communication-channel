import { loadModule } from "./vendor/runtime";
import React from "react";
import { ChannelViewport, useChannelViewport } from "./viewport";
import { captureException } from "./vendor/diagnostics";
import { notificationApi, storeUtils } from "./bridge/runtime";
import { ChannelContext, defaultStore } from "./ChannelContext";
import { ChannelScale } from "./startup/ChannelScale";

// 共享方向偏好与安全区设置，切换布局时同步边距。
let safeEdges = ["top", "right", "bottom", "left"];
function validateInsets(e, t, n) {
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
  let { top, right, bottom, left } = e;
  if (
    "number" != typeof top ||
    "number" != typeof right ||
    "number" != typeof bottom ||
    "number" != typeof left
  )
    return null;
  let s = {
    top,
    right,
    bottom,
    left,
  };
  return safeEdges.some((e) => !Number.isFinite(s[e]) || s[e] < 0) ||
    left + right >= t ||
    top + bottom >= n
    ? null
    : s;
}
async function readNativeInsets() {
  let e = await loadModule(7044).ms(false);
  return e.override ? e : null;
}
function SafeArea(e) {
  let { children } = e,
    n = React.useRef(null),
    r = React.useRef(null),
    { inRotate, width, height } = useChannelViewport();
  React.useLayoutEffect(() => {
    var e;
    let t,
      n =
        ((e = document.documentElement.style),
        (t = safeEdges.map((t) => {
          let n = "--safe-".concat(t);
          return {
            name: n,
            value: e.getPropertyValue(n),
            priority: e.getPropertyPriority(n),
          };
        })),
        {
          update(t) {
            for (let n of safeEdges) e.setProperty("--safe-".concat(n), "".concat(t[n], "px"));
          },
          dispose() {
            for (let { name, value, priority } of t)
              value ? e.setProperty(name, value, priority) : e.removeProperty(name);
          },
        });
    r.current = n;
    return () => {
      n.dispose();
      r.current = null;
    };
  }, []);
  React.useLayoutEffect(() => {
    let e = n.current,
      t = r.current;
    if (e && t && !(width <= 0) && !(height <= 0))
      return (function (e) {
        let t,
          n,
          r,
          i = false,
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
              { innerWidth, innerHeight } = window;
            if (
              "hidden" === document.visibilityState ||
              !Number.isFinite(innerWidth) ||
              !Number.isFinite(innerHeight) ||
              innerWidth <= 0 ||
              innerHeight <= 0
            )
              return;
            let s = validateInsets(e.readBrowser(), innerWidth, innerHeight);
            s
              ? a(s)
              : (async () => {
                  try {
                    let s = await e.readNative();
                    if (i || t !== o) return;
                    let u = validateInsets(s, innerWidth, innerHeight);
                    u && a(u);
                  } catch (t) {
                    e.onError(t);
                  }
                })();
          },
          u = () => {
            undefined === t &&
              (t = window.requestAnimationFrame(() => {
                t = undefined;
                s();
              }));
          },
          l = () => {
            o += 1;
            u();
            undefined !== n && window.clearTimeout(n);
            n = window.setTimeout(() => {
              n = undefined;
              u();
            }, 160);
          },
          c = window.visualViewport,
          f = ["resize", "orientationchange", "pageshow", "focus"];
        for (let e of f) window.addEventListener(e, l);
        document.addEventListener("visibilitychange", l);
        null == c || c.addEventListener("resize", l);
        s();
        n = window.setTimeout(() => {
          n = undefined;
          u();
        }, 160);
        return () => {
          for (let e of ((i = true),
          (o += 1),
          undefined !== t && window.cancelAnimationFrame(t),
          undefined !== n && window.clearTimeout(n),
          f))
            window.removeEventListener(e, l);
          document.removeEventListener("visibilitychange", l);
          null == c || c.removeEventListener("resize", l);
        };
      })({
        inRotate,
        readBrowser: () => {
          var t;
          let n;
          t = window.getComputedStyle(e);
          return {
            top: (n = (e) => (/^[+-]?(?:\d+\.?\d*|\.\d+)px$/.test(e) ? Number(e.slice(0, -2)) : NaN))(
              t.marginTop,
            ),
            right: n(t.marginRight),
            bottom: n(t.marginBottom),
            left: n(t.marginLeft),
          };
        },
        readNative: readNativeInsets,
        onChange: (e) => {
          t.update(e);
        },
        onError: (e) => {
          captureException(e, {
            tags: {
              layoutAction: "safeArea",
            },
          });
        },
      });
  }, [inRotate, width, height]);
  return (
    <React.Fragment>
      <div ref={n} className="QFIJiE" />
      {children}
    </React.Fragment>
  );
}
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
  function toggleOrientation() {
    setLandscape(!landscape);
    try {
      localStorage.setItem(orientationKey, landscape ? "portrait" : "landscape");
    } catch {
      // 浏览器禁止保存站点数据时，本次页面仍能切换。
    }
  }
  // 空更新保持对象身份，避免因无变化的状态同步重新渲染整个列表。
  const { children } = e;
  const [store, updateStore] = React.useReducer(
    (previous, patch) => storeUtils.isEmpty(patch) ? previous : { ...previous, ...patch },
    defaultStore.store,
  );
  return (
    <ChannelContext.Provider
      value={{
        store,
        updateStore,
        landscape,
        toggleOrientation,
      }}
    >
      <ChannelViewport landscape={landscape}>
        <SafeArea>
          <notificationApi.Td>
            <ChannelScale>{children}</ChannelScale>
          </notificationApi.Td>
        </SafeArea>
      </ChannelViewport>
    </ChannelContext.Provider>
  );
};

export { StoreProvider };
