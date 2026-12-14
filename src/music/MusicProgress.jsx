import React from "react";
import { PlayIndicator } from "../image/TransitionCover";
import { StagePortal } from "../detail/DetailTransition";
import { translations } from "../i18n";

// 音乐进度与色调计算。按播放进度更新指示器。
let _;
let defaultTint = "#62DBD2";
function hueChannel(e, t, n) {
  let r = n;
  return (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6)
    ? e + (t - e) * 6 * r
    : r < 0.5
      ? t
      : r < 2 / 3
        ? e + (t - e) * (2 / 3 - r) * 6
        : e;
}
let tintRgb = {
    r: Number.parseInt((_ = defaultTint.replace("#", "")).slice(0, 2), 16),
    g: Number.parseInt(_.slice(2, 4), 16),
    b: Number.parseInt(_.slice(4, 6), 16),
  },
  tintHsl = (function (e, t, n) {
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
        (a === r
          ? ((i - o) / l + 6 * (i < o)) / 6
          : a === i
            ? ((o - r) / l + 2) / 6
            : ((r - i) / l + 4) / 6),
      s: u > 0.5 ? l / (2 - a - s) : l / (a + s),
      l: u,
    };
  })(tintRgb.r, tintRgb.g, tintRgb.b),
  progressAttribute = "data-progress-instant";
function setProgress(e, t) {
  let n = arguments.length > 2 && undefined !== arguments[2] && arguments[2];
  if (!e) return;
  n ? e.removeAttribute(progressAttribute) : e.setAttribute(progressAttribute, "");
  let r = Math.round((Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0) * 1e4) / 1e4;
  e.style.setProperty("--progress", String(r));
}
function MusicProgress(e) {
  let t,
    {
      progressRef,
      src,
      hue,
      playRequested,
      interactive,
      visible,
      closing: u = false,
      scaleEnter: l = false,
      failureNoticeId: c = null,
      onToggle,
    } = e,
    d = React.useRef(playRequested);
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
          ? defaultTint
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
                t = hueChannel(i, e, s + 1 / 3);
                n = hueChannel(i, e, s);
                r = hueChannel(i, e, s - 1 / 3);
              }
              let u = (e) =>
                Math.round(255 * e)
                  .toString(16)
                  .padStart(2, "0");
              return "#".concat(u(t)).concat(u(n)).concat(u(r)).toUpperCase();
            })({
              h: (tintHsl.h + (t - 170) + 360) % 360,
              s: tintHsl.s,
              l: tintHsl.l,
            }),
    };
  return (
    <div ref={progressRef} className={"".concat("nA776e", " ").concat(visible ? "bT3uM5" : "")} style={p}>
      <button type="button" className="pjETU7" onClick={onToggle} disabled={!(interactive && src)}>
        <span className="dn4wyB">
          <span className="NQq7i0" />
        </span>
        <span className={"".concat("tigzoR", " ").concat(l ? "U_HNVl" : "")}>
          <PlayIndicator isPlaying={h} />
        </span>
      </button>
      {null !== c && <StagePortal key={c}>{translations.get("noteDetail.musicLoadFailed")}</StagePortal>}
    </div>
  );
}

export { MusicProgress, setProgress };
