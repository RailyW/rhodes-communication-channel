import { postFormat } from "../bridge/runtime";
import { useStartupShown } from "./controller";
import React from "react";
import { ErrorCode, translations } from "../i18n";
import { startupDeadline } from "../vendor/http";
import { useFlags } from "./capabilities";
import {
  ImagePreloader,
  backgroundAssets,
  imageListKey,
  initialAssets,
  loadingAssets,
} from "../feed/updates";
import { markupUtils, parseMarkup } from "../text/parse";
import { copyLoadingProps, mergeLoadingProps } from "./Loading";
// 按首屏测量结果预载封面和背景，汇总加载进度。
export function useInitialLoader(options) {
  let { querySettled, notes: n, emojis: r, columnWidth: i, backgroundSettled, errorMessage } = options,
    { background3d } = useFlags(),
    u = useStartupShown(),
    [l, c] = React.useState({
      status: "loading",
      progress: 0,
      message: null,
    }),
    [f, d] = React.useState(false);
  React.useEffect(() => {
    if ("loading" !== l.status) return void startupDeadline.finish();
    let e = () => {
        0 >= startupDeadline.remaining() && d(true);
      },
      t = window.setTimeout(() => d(true), startupDeadline.remaining());
    document.addEventListener("visibilitychange", e);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("visibilitychange", e);
    };
  }, [l.status]);
  let [h, p] = React.useState(0),
    [g, m] = React.useState(false),
    [v, y] = React.useState({
      key: "",
      completed: 0,
      total: 0,
    }),
    b = querySettled.filter(Boolean).length,
    w = b === querySettled.length,
    _ = "loading" === l.status,
    E = 0 === n.length || (Number.isFinite(i) && i > 0),
    S = (0, postFormat.Dy)(i, window.devicePixelRatio),
    x = React.useMemo(() => {
      if (!_) return [];
      let e = w && E,
        t = e ? initialAssets : loadingAssets;
      return (function (e, t, n, r) {
        let i = new Map(),
          o = (e, t) => {
            let n = (0, markupUtils.R)(e);
            if (!n) return;
            let r = t ? (0, postFormat.ql)(n, t, "compatible") : n;
            i.set(r, {
              sources: [r],
            });
          },
          a = (e) => {
            for (let n of parseMarkup(e))
              for (let e of n.tokens) "emoji" === e.type && o(t[e.code], "w128");
          };
        for (let e of n) o(e);
        for (let t of e.slice(0, 6))
          (o(t.coverUrl, r),
            o(t.author.avatar, "w96"),
            "text" === t.type && a(t.coverMarkup),
            "music" !== t.type && a(t.content));
        return [...i.values()];
      })(e ? n : [], r, "off" === background3d ? t : [...t, ...backgroundAssets], S);
    }, [_, w, E, n, r, S, background3d]),
    O = imageListKey(x),
    P = React.useRef(null);
  React.useEffect(() => {
    if (!_ || !u || !backgroundSettled) return;
    let e = Date.now(),
      t = 0,
      n = () => {
        let r = Math.max(0, Date.now() - e);
        p(Math.min(1, r / 1600));
        r < 1600 && (t = window.setTimeout(n, Math.min(100, 1600 - r)));
      };
    n();
    return () => window.clearTimeout(t);
  }, [_, u, backgroundSettled]);
  React.useEffect(() => {
    if (!_) return;
    let e = false,
      t = () => {
        window.clearTimeout(n);
        e || m(true);
      },
      n = window.setTimeout(t, 1e4);
    document.fonts ? document.fonts.ready.then(t, t) : t();
    return () => {
      e = true;
      window.clearTimeout(n);
    };
  }, [_]);
  React.useEffect(() => {
    if (!_) return;
    let e = new ImagePreloader((e) => {
      y((t) => (t.key === e.key && t.completed === e.completed ? t : e));
    });
    P.current = e;
    let t = () => e.checkDeadline();
    document.addEventListener("visibilitychange", t);
    return () => {
      e.dispose();
      P.current = null;
      document.removeEventListener("visibilitychange", t);
    };
  }, [_]);
  React.useEffect(() => {
    if (_) {
      var e;
      null == (e = P.current) || e.update(x);
    }
  }, [_, x]);
  let k =
      v.key === O
        ? v
        : {
            key: O,
            completed: 0,
            total: x.length,
          },
    A = w && E && v.key === O && k.completed >= k.total,
    j = k.completed + Number(g) + Number(backgroundSettled),
    C = k.total + 2,
    T = w && A && g && backgroundSettled,
    R = (function (e, t, n, r) {
      if ("loading" !== e.status) return e;
      if (r)
        return copyLoadingProps(mergeLoadingProps({}, e), {
          status: "error",
          message: r,
        });
      if (n)
        return {
          status: "ready",
          progress: 100,
          message: null,
        };
      let i = Math.max(e.progress, Math.min(99, t));
      return i === e.progress
        ? e
        : copyLoadingProps(mergeLoadingProps({}, e), {
            progress: i,
          });
    })(
      l,
      (function (e, t, n, r, i) {
        if (i) return 100;
        let o = t <= 0 ? 1 : Math.min(1, Math.max(0, e / t));
        return o < 1
          ? Math.round(35 * o)
          : Math.min(99, Math.round(35 + 65 * (r <= 0 ? 1 : Math.min(1, Math.max(0, n / r)))));
      })(b, querySettled.length, j, C, T) *
        (h ** 2 * (3 - 2 * h)),
      T && h >= 1,
      f || ("loading" === l.status && 0 >= startupDeadline.remaining())
        ? translations.get("loading.networkError", {
            code: ErrorCode.REQUEST_FAILED,
          })
        : errorMessage,
    );
  R !== l && c(R);
  return {
    progress: R.progress,
    isReady: "ready" === R.status,
    message: R.message,
  };
}
// 保留首屏与卡片分段入场的延迟，并在卸载时取消计时。
export function useEntryMotion(ready, message) {
  let [isPageVisible, setPageVisible] = React.useState(false),
    [isEntryMotionReady, setMotionReady] = React.useState(false),
    [showLoader, setShowLoader] = React.useState(true);
  React.useEffect(() => {
    if (!ready || message) return;
    let n = window.setTimeout(() => setPageVisible(true), 280);
    return () => window.clearTimeout(n);
  }, [message, ready]);
  React.useEffect(() => {
    if (!isPageVisible) return;
    let e = window.setTimeout(() => setMotionReady(true), 480);
    return () => window.clearTimeout(e);
  }, [isPageVisible]);
  return {
    isPageVisible: isPageVisible,
    isEntryMotionReady: isEntryMotionReady,
    showLoader: showLoader,
    handleLoaderExited: React.useCallback(() => setShowLoader(false), []),
  };
}
