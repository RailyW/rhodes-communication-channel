var sN = "KXc4vK";
let sI = s(7095),
  sF = s(5004);
function sL() {
  let [e, t] = (0, React.useState)(!1);
  return (
    (0, React.useEffect)(() => {
      let e = setTimeout(() => t(!0), 120);
      return () => clearTimeout(e);
    }, []),
    e
      ? (0, jsxRuntime.jsx)(oh.p, {
          className: "".concat("vnAPr3", " ").concat(sN),
          src: sI,
        })
      : null
  );
}
function sB(e) {
  let { status: status, className: className } = e;
  return (0, jsxRuntime.jsxs)("div", {
    className: ""
      .concat("iZvgqY", " ")
      .concat("loaded" === status ? "VnoQQ4" : "", " ")
      .concat(null != className ? className : ""),
    children: [
      "loading" === status && (0, jsxRuntime.jsx)(sL, {}),
      (0, jsxRuntime.jsx)(oh.p, {
        className: "".concat("nhM0mP", " ").concat("failed" === status ? sN : ""),
        src: sF,
      }),
    ],
  });
}
var sU = s(7258);
function sq(e) {
  let { isPlaying: isPlaying } = e;
  return (0, jsxRuntime.jsx)(sU.PV, {
    isPlaying: isPlaying,
    accessibility: !1,
  });
}
function sW(e) {
  let t,
    { sourceFrameUrl: sourceFrameUrl, failed: failed, params: params, className: className } = e;
  return (0, jsxRuntime.jsxs)("div", {
    className: className,
    style: {
      "--music-mask-color":
        ((t = Number.isFinite(params.hue) ? params.hue : 0), "hsl(".concat(t, ", 45%, 94%)")),
    },
    children: [
      failed
        ? (0, jsxRuntime.jsx)(sB, {
            status: "failed",
          })
        : (0, jsxRuntime.jsx)("div", {
            className: sR.musicCanvas,
            children: (0, jsxRuntime.jsx)("div", {
              className: sR.musicMask,
              children:
                sourceFrameUrl &&
                (0, jsxRuntime.jsx)(oh.p, {
                  className: sR.musicSourceFrame,
                  src: sourceFrameUrl,
                  imageVariant: "w800",
                }),
            }),
          }),
      (0, jsxRuntime.jsx)("span", {
        className: sR.musicPlayToggle,
        children: (0, jsxRuntime.jsx)(sq, {
          isPlaying: !1,
        }),
      }),
    ],
  });
}
function sH(e, t) {
  var n;
  return null != (n = e[t]) ? n : "loading";
}
function sV(e, t) {
  return "loading" === t
    ? {}
    : {
        [e]: t,
      };
}
function sz(e, t, n) {
  var r, i;
  return e[t] === n
    ? e
    : ((r = (function (e) {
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
      })({}, e)),
      (i = i =
        {
          [t]: n,
        }),
      Object.getOwnPropertyDescriptors
        ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(i))
        : (function (e) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
              var n = Object.getOwnPropertySymbols(e);
              t.push.apply(t, n);
            }
            return t;
          })(Object(i)).forEach(function (e) {
            Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(i, e));
          }),
      r);
}
function s$(e) {
  let { url: url, detailUrl: detailUrl, initialLoadStatus: initialLoadStatus } = e,
    i = (0, React.useRef)(null),
    [o, a] = (0, React.useState)(() => sV(url, initialLoadStatus)),
    s = sH(o, url),
    u = (0, React.useCallback)(
      (e) => {
        a((n) => sz(n, url, e));
      },
      [url],
    );
  return (
    (0, React.useLayoutEffect)(() => {
      let e = i.current;
      (null == e ? void 0 : e.complete) && u(e.naturalWidth > 0 ? "loaded" : "failed");
    }, [u]),
    (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
      children: [
        (0, jsxRuntime.jsx)(sB, {
          className: sR.pictureLoadState,
          status: s,
        }),
        (0, jsxRuntime.jsx)(oh.p, {
          ref: i,
          className:
            "loaded" === s
              ? "".concat(sR.pictureVisual, " ").concat(sR.pictureVisualLoaded)
              : sR.pictureVisual,
          src: url,
          imageVariant: "h1440",
          preferWebp: !1,
          onStatusChange: (e) => {
            "loading" !== e && u(e);
          },
        }),
        detailUrl &&
          detailUrl !== url &&
          (0, jsxRuntime.jsx)(oh.p, {
            className: sR.pictureDetailFrame,
            src: detailUrl,
            imageVariant: "h1440",
            preferWebp: !1,
          }),
      ],
    })
  );
}
function EmojiImage(e) {
  let { code: code, url: url } = e,
    [r, i] = (0, React.useState)(!1);
  return url
    ? r
      ? (0, jsxRuntime.jsx)("span", {
          className: "Rijirf",
        })
      : (0, jsxRuntime.jsx)(oh.p, {
          className: "OXw_AK",
          src: url,
          imageVariant: "w128",
          decoding: "async",
          draggable: !1,
          onStatusChange: (e) => {
            "failed" === e && i(!0);
          },
        })
    : (0, jsxRuntime.jsxs)("span", {
        className: "xoAs7E",
        children: ["[", code, "]"],
      });
}
function RichText(e) {
  let { markup: markup, emojis: emojis, className: className, mode: i = "rich" } = e,
    o =
      "plain" === i
        ? markup
            .replace(/\r\n/g, "\n")
            .replace(/\[center\]|\[\/center\]/g, "")
            .replace(/\[c=#[0-9a-fA-F]{3,6}\]/g, "")
            .replace(/\[\/c\]/g, "")
            .replace(/\*\*/g, "")
            .replace(/~~/g, "")
            .trim()
        : markup,
    a = (0, React.useMemo)(() => {
      let e = new Map();
      return sh(o).map((t) => {
        var n;
        let r = JSON.stringify(t),
          i = null != (n = e.get(r)) ? n : 0;
        return (
          e.set(r, i + 1),
          {
            key: "".concat(r, "-").concat(i),
            line: t,
          }
        );
      });
    }, [o]),
    s = ["Dc0e4t", className].filter(Boolean).join(" ");
  return (0, jsxRuntime.jsx)("div", {
    className: s,
    children: a.map((e, t) => {
      let { key: key, line: line } = e;
      return (0, jsxRuntime.jsxs)(
        React.Fragment,
        {
          children: [
            (0, jsxRuntime.jsx)("span", {
              className: "rich" === i && line.centered ? "rLQJAK" : void 0,
              children: line.tokens.map((e, t) => {
                let o = "".concat(key, "-").concat(e.type, "-").concat(t);
                if ("text" === e.type) {
                  if ("rich" !== i)
                    return (0, jsxRuntime.jsx)(
                      React.Fragment,
                      {
                        children: e.text,
                      },
                      o,
                    );
                  let t = [e.bold ? "xnvnei" : "", e.strikethrough ? "spkUWN" : "", e.color ? "smLQQW" : ""]
                      .filter(Boolean)
                      .join(" "),
                    n = e.color
                      ? {
                          "--markup-color": e.color,
                        }
                      : void 0;
                  return (0, jsxRuntime.jsx)(
                    "span",
                    {
                      className: t || void 0,
                      style: n,
                      children: e.text,
                    },
                    o,
                  );
                }
                let a = emojis[e.code];
                return (0, jsxRuntime.jsx)(
                  EmojiImage,
                  {
                    code: e.code,
                    url: a,
                  },
                  "".concat(o, "-").concat(null != a ? a : "fallback"),
                );
              }),
            }),
            t < a.length - 1 ? (0, jsxRuntime.jsx)("br", {}) : null,
          ],
        },
        key,
      );
    }),
  });
}
let sY = s(9038);
function sQ(e) {
  let {
    markup: markup,
    emojis: emojis,
    backgroundUrl: backgroundUrl,
    backgroundVariant: backgroundVariant,
    backgroundPreviewUrl: backgroundPreviewUrl,
    gradientColor: gradientColor,
    textColor: textColor,
    fontSize: fontSize,
    maskRange: maskRange,
    maskOpacity: maskOpacity,
    backgroundBlur: backgroundBlur,
    variant: d = "card",
    className: className,
  } = e;
  return (0, jsxRuntime.jsx)(sU.t2, {
    renderedBackgroundUrl: backgroundUrl,
    accessibility: !1,
    className: className,
    logoUrl: sY,
    backgroundUrl: backgroundUrl,
    backgroundVariant: backgroundVariant,
    backgroundPreviewUrl: backgroundPreviewUrl,
    preferWebp: !1,
    gradientColor: gradientColor,
    textColor: textColor,
    fontSize: fontSize,
    maskRange: maskRange,
    maskOpacity: maskOpacity,
    backgroundBlur: backgroundBlur,
    variant: d,
    children: markup
      ? (0, jsxRuntime.jsx)(RichText, {
          className: "hCI8vd",
          markup: markup,
          emojis: emojis,
        })
      : null,
  });
}
function sX(e) {
  var t, n, r;
  let { selection: selection, emojis: emojis, className: className } = e,
    s =
      (null == (n = selection.note.coverParams) ? void 0 : n.type) === "text"
        ? selection.note.coverParams
        : null;
  return (0, jsxRuntime.jsx)(sQ, {
    className: className,
    markup: selection.note.coverMarkup,
    emojis: emojis,
    backgroundUrl:
      null != (t = null == (r = selection.origin) ? void 0 : r.textBackgroundUrl)
        ? t
        : selection.note.coverUrl,
    gradientColor: null == s ? void 0 : s.gradientColor,
    textColor: null == s ? void 0 : s.textColor,
    fontSize: null == s ? void 0 : s.fontSize,
    maskRange: null == s ? void 0 : s.maskRange,
    maskOpacity: null == s ? void 0 : s.maskOpacity,
    backgroundBlur: null == s ? void 0 : s.backgroundBlur,
    variant: "card",
  });
}

