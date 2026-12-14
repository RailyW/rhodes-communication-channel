import React from "react";
import { LayoutObserver } from "../vendor/resize";
import { probeDevice } from "../startup/capabilities";
import { bars, musicClass, placeholderClassName, textClass } from "../posts/FavoriteButton";

// 音乐标题跑马灯，按文本溢出宽度滚动。
function ScrollingText(e) {
  let { text } = e,
    n = React.useRef(null),
    r = React.useRef(null),
    i = React.useRef(null),
    o = React.useRef(null),
    a = React.useRef(null),
    [s, u] = React.useState(false);
  React.useEffect(() => {
    let e = n.current,
      t = r.current;
    if (!e || !t) return;
    let i = "function" == typeof e.animate,
      o = () => {
        var n, r;
        let o = i && ((n = t.getBoundingClientRect().width), (r = e.clientWidth) > 0 && n - r > 1);
        u((e) => (e === o ? e : o));
      };
    o();
    let a = new LayoutObserver(o);
    a.observe(e);
    a.observe(t);
    return () => a.disconnect();
  }, []);
  React.useEffect(() => {
    if (!s) return;
    let e = i.current,
      t = o.current,
      n = a.current;
    if (!e || !t || !n) return;
    let r = null,
      u = window.matchMedia("(prefers-reduced-motion: reduce)"),
      l = () => {
        null == r || r.cancel();
        r = null;
      },
      c = () => {
        if ((l(), u.matches)) return;
        let i = n.offsetLeft - t.offsetLeft;
        i <= 0 ||
          (r = e.animate(
            [
              {
                transform: "translate3d(0, 0, 0)",
              },
              {
                transform: "translate3d(-".concat(i, "px, 0, 0)"),
              },
            ],
            {
              duration: (i / 20) * 1e3,
              easing: "linear",
              iterations: 1 / 0,
            },
          ));
      };
    c();
    let f = new LayoutObserver(c);
    f.observe(t);
    f.observe(n);
    let d = probeDevice("(prefers-reduced-motion: reduce)", c);
    return () => {
      f.disconnect();
      d();
      l();
    };
  }, [s]);
  let l = s ? "".concat(textClass, " ").concat("XM4sQ8") : textClass,
    c = s ? "".concat(musicClass, " ").concat("jR5J89") : musicClass;
  return (
    <div ref={n} className={l}>
      <span ref={r} className="to8czs">
        {text}
      </span>
      <span ref={i} className={c}>
        <span ref={o} className={placeholderClassName}>
          {text}
        </span>
        {s && (
          <span ref={a} className={"".concat(placeholderClassName, " ").concat("QqJAfx")}>
            {text}
          </span>
        )}
      </span>
    </div>
  );
}
function TrackTitle(e) {
  let { title, artist, playing } = e,
    i = title.trim(),
    o = artist.trim();
  return i || o ? (
    <div className="oIPkx_">
      <div className={"".concat("Wll95H", " ").concat(playing ? "YJlb_B" : "")}>
        {bars.map((e) => (
          <span className="O3Q7QI" key={e} />
        ))}
      </div>
      <div className="b3oBTs">
        {i && (
          <div className="Bm7cfX">
            <ScrollingText text={i} />
          </div>
        )}
        {o && (
          <p className="sCiztm">
            <ScrollingText text={o} />
          </p>
        )}
      </div>
    </div>
  ) : null;
}

export { TrackTitle };
