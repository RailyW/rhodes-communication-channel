import { loadModule } from "../vendor/runtime";
import { useStartupShown } from "./controller";
import { useLayoutReady } from "./ChannelScale";
import { translations } from "../i18n";
import React from "react";
import { portalApi, sharedImages } from "../bridge/runtime";
import { OutlinedText, Spinner } from "../components/OutlinedText";
import { channelStage } from "../viewport";

// 加载文案打字、进度条与列表页脚。
function mergeLoadingProps(e) {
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
function copyLoadingProps(e, t) {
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
let placeholderImage = loadModule(1883),
  loadingLines = ["loading.placeholderLine1", "loading.placeholderLine2", "loading.placeholderLine3"];
function useLoadingReady() {
  let e = useStartupShown(),
    t = useLayoutReady();
  return e && t;
}
function LoadingCaption() {
  let e,
    t = loadingLines.map((e) => translations.get(e)),
    n = t.reduce((e, t) => e + [...t].length, 0),
    [r, i] = React.useState(0),
    o = useLoadingReady();
  React.useEffect(() => {
    if (!o) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void i(n);
    let e = window.setInterval(() => {
      i((t) => {
        let r = Math.min(n, t + 1);
        r >= n && window.clearInterval(e);
        return r;
      });
    }, 12);
    return () => window.clearInterval(e);
  }, [n, o]);
  let a =
    ((e = Math.max(0, r)),
    t.map((t) => {
      let n = [...t].slice(0, e).join("");
      e = Math.max(0, e - [...t].length);
      return n;
    }));
  return (
    <div className="VUaj3w">
      <div>
        {a.map((e, t) => (
          <span className="ruhS7Z" key={loadingLines[t]}>
            {e}
          </span>
        ))}
      </div>
    </div>
  );
}
function InitialLoader(e) {
  let { progress, isLeaving, msg, onExited } = e,
    o = useLoadingReady(),
    a = !!msg,
    s = (function (e, t, n) {
      let r = React.useRef(0),
        [i, o] = React.useState(0);
      React.useEffect(() => {
        let i;
        if (t || !n) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          r.current = Math.max(r.current, e);
          o(r.current);
          return;
        }
        let a = performance.now(),
          s = (t) => {
            r.current = (function (e, t, n) {
              let r = Math.min(64, Math.max(0, n));
              if (t >= 100) return Math.min(100, e + (100 * r) / 200);
              let i = Math.min(99, Math.max(e, t));
              return Math.min(99, 99 - (99 - (i - (i - e) * Math.exp(-r / 100))) * Math.exp(-r / 2e4));
            })(r.current, e, t - a);
            a = t;
            o(r.current);
            r.current < 100 && (i = requestAnimationFrame(s));
          };
        i = requestAnimationFrame(s);
        return () => cancelAnimationFrame(i);
      }, [t, e, n]);
      return i;
    })(Math.min(100, Math.max(0, Math.round(progress))), a, o),
    u = o ? "jP6869" : "",
    l = s >= 100 ? 100 : Math.min(99, Math.round(s));
  return portalApi.createPortal(
    <div
      className={"".concat("QRevrA", " ").concat(isLeaving ? "EYEIZx" : "")}
      onTransitionEnd={(e) => {
        isLeaving && e.target === e.currentTarget && "opacity" === e.propertyName && onExited();
      }}
    >
      <div className={"".concat("MvbMdf", " ").concat(a ? "GQBKmB" : "")}>
        <div className="xNRFF4">
          <span className={"".concat("BmsvcW", " ").concat(u)}>
            {translations.get("loading.initialLabel")}
          </span>
          <span className={"".concat("RQCBuO", " ").concat(u)}>{l}</span>
        </div>
        <div className="InZfLk">
          <span
            className="GK1Zb5"
            style={{
              "--loading-progress": String(s / 100),
            }}
          />
        </div>
      </div>
      {msg && (
        <div className={"".concat("qlsDaH", " ").concat(a ? "D65_MS" : "")}>
          <sharedImages.p className="sE24MU" src={placeholderImage} />
          <OutlinedText
            className="IA5GXI"
            text={msg}
            fontSize={34}
            fontFamily="inherit"
            fillColor={"#fff"}
            borderWidth={1}
            borderColor={"#000"}
            letterSpacing={2}
            lineHeightRatio={1.6}
            padding={2}
          />
        </div>
      )}
    </div>,
    channelStage,
  );
}
function FeedPlaceholder() {
  return (
    <div className="mkO1UH">
      <span className="jwK_nV">
        <Spinner />
      </span>
    </div>
  );
}
function FeedFooter() {
  return <div className="rXDmuh">{translations.get("loading.endMessage")}</div>;
}

export {
  FeedFooter,
  FeedPlaceholder,
  InitialLoader,
  LoadingCaption,
  copyLoadingProps,
  mergeLoadingProps,
};
