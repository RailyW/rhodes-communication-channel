import { loadModule } from "../vendor/runtime";
import { classNames, layoutUnits, sharedImages } from "../bridge/runtime";
import React from "react";

// 加载指示和描边文字，按字体测量画布尺寸。
let spinnerIcon = loadModule(8438);
function Spinner() {
  return (
    <span className="OANfSZ">
      <span className="TXMgKK">
        <sharedImages.p className="Q6XxV9" src={spinnerIcon} draggable={false} width={320} height={320} />
      </span>
    </span>
  );
}
async function loadCanvasFont(e, t) {
  if ("u" > typeof document && document.fonts)
    try {
      await document.fonts.load(e, t);
    } catch (e) {}
}
function OutlinedText(e) {
  let {
      text,
      fontSize,
      fontFamily,
      fontWeight: i = "normal",
      fillColor: o = "#fff",
      borderWidth: a = 0,
      borderColor: s = "#000",
      letterSpacing: u = 0,
      lineHeightRatio: l = 1.2,
      padding: c = 0,
      className,
    } = e,
    d = React.useRef(null),
    [h, p] = React.useState({
      width: 0,
      height: 0,
    }),
    g = React.useSyncExternalStore(layoutUnits.zq, layoutUnits.ny, () => 16);
  React.useEffect(() => {
    let e = d.current;
    if (!e || !text) return;
    let f = false;
    (async () => {
      let d = "inherit" === fontFamily ? getComputedStyle(e).fontFamily : fontFamily,
        h = "".concat(String(i), " ").concat(fontSize, "px ").concat(d);
      if ((await loadCanvasFont(h, text), f)) return;
      let m = e.getContext("2d");
      if (!m) return;
      m.font = h;
      let v = Number.isFinite(u) ? u : 0,
        y = text.split(/\r?\n/).map((e) => {
          var t;
          let n = Array.from(e).map((e) => ({
            value: e,
            width: m.measureText(e).width,
          }));
          return {
            text: e,
            width:
              0 === v
                ? m.measureText(e).width
                : ((t = n.map((e) => e.width)),
                  0 === t.length ? 0 : t.reduce((e, t) => e + t, 0) + v * (t.length - 1)),
            glyphs: n,
          };
        }),
        b = m.measureText("国Hg"),
        w = b.actualBoundingBoxAscent || Math.round(0.8 * fontSize),
        _ = b.actualBoundingBoxDescent || Math.round(0.2 * fontSize),
        E = Math.max(w + _, fontSize * l),
        S = y.reduce((e, t) => Math.max(e, t.width), 0),
        x = Math.max(0, c) + Math.max(0, a),
        O = {
          width: Math.ceil(S + 2 * x),
          height: Math.ceil(y.length * E + 2 * x),
        },
        P = (function (e) {
          let { devicePixelRatio, rootFontSize } = e;
          return Math.max(1, Math.min((rootFontSize / 16) * devicePixelRatio, 4));
        })({
          devicePixelRatio: window.devicePixelRatio || 1,
          rootFontSize: g,
        });
      e.width = Math.ceil(O.width * P);
      e.height = Math.ceil(O.height * P);
      m.setTransform(P, 0, 0, P, 0, 0);
      m.clearRect(0, 0, O.width, O.height);
      m.font = h;
      m.lineCap = "round";
      m.lineJoin = "round";
      m.textAlign = "left";
      m.textBaseline = "alphabetic";
      y.forEach((e, t) => {
        let n = Math.max(0, E - w - _) / 2,
          r = x + t * E + n + w,
          i = (O.width - e.width) / 2,
          u = (t) => {
            if (0 === v) return void t(e.text, i);
            let n = i;
            e.glyphs.forEach((e) => {
              t(e.value, n);
              n += e.width + v;
            });
          };
        a > 0 && ((m.lineWidth = 2 * a), (m.strokeStyle = s), u((e, t) => m.strokeText(e, t, r)));
        m.fillStyle = o;
        u((e, t) => m.fillText(e, t, r));
      });
      f || p((e) => (e.width === O.width && e.height === O.height ? e : O));
    })();
    return () => {
      f = true;
    };
  }, [s, a, o, fontFamily, fontSize, i, u, l, c, g, text]);
  let m = {
    "--stroke-text-width": (0, layoutUnits.PI)(h.width),
    "--stroke-text-height": (0, layoutUnits.PI)(h.height),
  };
  return (
    <div className={classNames()("Xb8xR8", className)} style={m}>
      <canvas ref={d} className="Od2rZG" />
    </div>
  );
}

export { OutlinedText, Spinner };
