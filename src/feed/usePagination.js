import { layoutUnits } from "../bridge/runtime";
import React from "react";
import { AssetLoader, progressTracker } from "./updates";
import { useChannelViewport } from "../viewport";
import { logicalPoint } from "../image/geometry";
// 观察列表末尾，控制连续加载与游标过期恢复。
export function usePagination(options) {
  var t;
  let {
      canLoad,
      fetchNextPage: r,
      isCursorExpired,
      recoverExpiredCursor,
      onFailure,
      onRecovered,
      scrollContainerRef,
    } = options,
    [l, c] = React.useState(null),
    [f, d] = React.useState("idle"),
    h = useChannelViewport(),
    p = React.useRef(h);
  p.current = h;
  let g = React.useRef(canLoad);
  g.current = canLoad;
  let m = React.useRef({
    fetchNextPage: r,
    isCursorExpired,
    recoverExpiredCursor,
    onFailure,
    onRecovered,
  });
  m.current = {
    fetchNextPage: r,
    isCursorExpired,
    recoverExpiredCursor,
    onFailure,
    onRecovered,
  };
  let v =
      ((t = React.useSyncExternalStore(layoutUnits.zq, layoutUnits.ny, layoutUnits.ny)),
      "".concat((0, layoutUnits.q5)(200, t), "px")),
    [y] = React.useState(progressTracker),
    [b] = React.useState(
      () =>
        new AssetLoader({
          fetchNextPage: () => m.current.fetchNextPage(),
          isCursorExpired: (e) => m.current.isCursorExpired(e),
          recoverExpiredCursor: () => m.current.recoverExpiredCursor(),
          onStatusChange: d,
          onFailure: () => m.current.onFailure(),
          onRecovered: () => m.current.onRecovered(),
        }),
    ),
    w = React.useCallback(
      (e) => {
        g.current && b.load(e) && y.consume();
      },
      [y, b],
    );
  React.useEffect(() => () => b.dispose(), [b]);
  let _ = canLoad && "idle" === f;
  React.useEffect(() => {
    if (!l || !_) return;
    let e = new IntersectionObserver(
      (e) => {
        var t;
        (null == (t = e[0]) ? undefined : t.isIntersecting) && w("auto");
      },
      {
        root: scrollContainerRef.current,
        rootMargin: v,
      },
    );
    e.observe(l);
    return () => e.disconnect();
  }, [_, w, v, scrollContainerRef, l]);
  let E = canLoad && "failed" === f,
    S = React.useRef(false);
  React.useEffect(() => {
    if (!l || !E) return;
    let e = null,
      t = new IntersectionObserver(
        (t) => {
          var n, r;
          let i = null != (n = null == (r = t[0]) ? undefined : r.isIntersecting) && n,
            o = false === e && i;
          e = i;
          S.current = i;
          o && w("intent");
        },
        {
          root: scrollContainerRef.current,
          rootMargin: v,
        },
      );
    t.observe(l);
    return () => {
      t.disconnect();
      S.current = false;
    };
  }, [w, E, v, scrollContainerRef, l]);
  let x = React.useRef(E);
  x.current = E;
  React.useEffect(() => {
    let e = scrollContainerRef.current;
    if (!l || !e) return;
    let t = (e) => {
        e && x.current && S.current && w("intent");
      },
      n = (e) => logicalPoint(e, p.current).y,
      r = (e) => {
        t(y.move(n(e), (0, layoutUnits.q5)(12)));
      },
      i = (e) => {
        let t = e.touches[0];
        1 === e.touches.length && t ? y.start(n(t)) : y.end();
      },
      o = (e) => {
        let t = e.touches[0];
        1 === e.touches.length && t && r(t);
      },
      a = () => y.end(),
      s = (e) => r(e),
      c = () => {
        y.end();
        document.removeEventListener("mousemove", s);
        document.removeEventListener("mouseup", c);
      },
      f = (e) => {
        0 === e.button &&
          (y.start(n(e)),
          document.addEventListener("mousemove", s),
          document.addEventListener("mouseup", c));
      },
      d = (e) => {
        t(y.wheel(e.deltaY, e.timeStamp));
      };
    e.addEventListener("touchstart", i, {
      passive: true,
    });
    e.addEventListener("touchmove", o, {
      passive: true,
    });
    e.addEventListener("touchend", a);
    e.addEventListener("touchcancel", a);
    e.addEventListener("mousedown", f);
    e.addEventListener("wheel", d, {
      passive: true,
    });
    return () => {
      y.end();
      e.removeEventListener("touchstart", i);
      e.removeEventListener("touchmove", o);
      e.removeEventListener("touchend", a);
      e.removeEventListener("touchcancel", a);
      e.removeEventListener("mousedown", f);
      e.removeEventListener("wheel", d);
      document.removeEventListener("mousemove", s);
      document.removeEventListener("mouseup", c);
    };
  }, [y, w, scrollContainerRef, l]);
  return {
    sentinelRef: c,
    loading: "loading" === f,
    reset: React.useCallback(() => b.reset(), [b]),
  };
}
