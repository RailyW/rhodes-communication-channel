function st(e) {
  let { onExit: onExit, detailBackdrop: detailBackdrop } = e,
    r = null === detailBackdrop ? a7 : "".concat(a7, " ").concat("EpsjE0", " ").concat(se[detailBackdrop]);
  return (0, jsxRuntime.jsxs)("header", {
    className: r,
    "data-backdrop-header": "",
    children: [
      (0, jsxRuntime.jsx)("button", {
        type: "button",
        className: "ne601M",
        onClick: onExit,
        children: (0, jsxRuntime.jsx)(oh.p, {
          className: "aRO6YS",
          src: s(4463),
        }),
      }),
      (0, jsxRuntime.jsx)(oh.p, {
        className: "WVHG9C",
        src: s(6119),
      }),
      (0, jsxRuntime.jsx)("span", {
        className: "RAWuXR",
        "data-backdrop-header-text": "",
        children: "-/",
      }),
      (0, jsxRuntime.jsx)("span", {
        className: "j9ursE",
        "data-backdrop-header-text": "",
        children: "Rhodes Island Communication Channel.",
      }),
    ],
  });
}
let sn = s(8438);
function sr() {
  return (0, jsxRuntime.jsx)("span", {
    className: "OANfSZ",
    children: (0, jsxRuntime.jsx)("span", {
      className: "TXMgKK",
      children: (0, jsxRuntime.jsx)(oh.p, {
        className: "Q6XxV9",
        src: sn,
        draggable: !1,
        width: 320,
        height: 320,
      }),
    }),
  });
}
async function si(e, t) {
  if ("u" > typeof document && document.fonts)
    try {
      await document.fonts.load(e, t);
    } catch (e) {}
}
function so(e) {
  let {
      text: text,
      fontSize: fontSize,
      fontFamily: fontFamily,
      fontWeight: i = "normal",
      fillColor: o = "#fff",
      borderWidth: a = 0,
      borderColor: s = "#000",
      letterSpacing: u = 0,
      lineHeightRatio: l = 1.2,
      padding: c = 0,
      className: className,
    } = e,
    d = (0, React.useRef)(null),
    [h, p] = (0, React.useState)({
      width: 0,
      height: 0,
    }),
    g = (0, React.useSyncExternalStore)(au.zq, au.ny, () => 16);
  (0, React.useEffect)(() => {
    let e = d.current;
    if (!e || !text) return;
    let f = !1;
    return (
      (async () => {
        let d = "inherit" === fontFamily ? getComputedStyle(e).fontFamily : fontFamily,
          h = "".concat(String(i), " ").concat(fontSize, "px ").concat(d);
        if ((await si(h, text), f)) return;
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
            let { devicePixelRatio: devicePixelRatio, rootFontSize: rootFontSize } = e;
            return Math.max(1, Math.min((rootFontSize / 16) * devicePixelRatio, 4));
          })({
            devicePixelRatio: window.devicePixelRatio || 1,
            rootFontSize: g,
          });
        ((e.width = Math.ceil(O.width * P)),
          (e.height = Math.ceil(O.height * P)),
          m.setTransform(P, 0, 0, P, 0, 0),
          m.clearRect(0, 0, O.width, O.height),
          (m.font = h),
          (m.lineCap = "round"),
          (m.lineJoin = "round"),
          (m.textAlign = "left"),
          (m.textBaseline = "alphabetic"),
          y.forEach((e, t) => {
            let n = Math.max(0, E - w - _) / 2,
              r = x + t * E + n + w,
              i = (O.width - e.width) / 2,
              u = (t) => {
                if (0 === v) return void t(e.text, i);
                let n = i;
                e.glyphs.forEach((e) => {
                  (t(e.value, n), (n += e.width + v));
                });
              };
            (a > 0 && ((m.lineWidth = 2 * a), (m.strokeStyle = s), u((e, t) => m.strokeText(e, t, r))),
              (m.fillStyle = o),
              u((e, t) => m.fillText(e, t, r)));
          }),
          f || p((e) => (e.width === O.width && e.height === O.height ? e : O)));
      })(),
      () => {
        f = !0;
      }
    );
  }, [s, a, o, fontFamily, fontSize, i, u, l, c, g, text]);
  let m = {
    "--stroke-text-width": (0, au.PI)(h.width),
    "--stroke-text-height": (0, au.PI)(h.height),
  };
  return (0, jsxRuntime.jsx)("div", {
    className: a5()("Xb8xR8", className),
    style: m,
    children: (0, jsxRuntime.jsx)("canvas", {
      ref: d,
      className: "Od2rZG",
    }),
  });
}
var sa = s(9481);
let ss = /^:([a-zA-Z0-9_-]{2,32}):/,
  su = /^\[c=(#[0-9a-fA-F]{3,6})\]([\s\S]*?)\[\/c\]/,
  sl = /^\*\*([\s\S]*?)\*\*/,
  sc = /^~~([\s\S]*?)~~/;
function sf(e, t, n) {
  return e.slice(t).match(n);
}
function sd(e, t) {
  return e.map((e) => {
    var n, r, i, o, a;
    return "text" === e.type
      ? ((o = (function (e) {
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
        (a = a =
          {
            bold: null != (n = t.bold) ? n : e.bold,
            strikethrough: null != (r = t.strikethrough) ? r : e.strikethrough,
            color: null != (i = e.color) ? i : t.color,
          }),
        Object.getOwnPropertyDescriptors
          ? Object.defineProperties(o, Object.getOwnPropertyDescriptors(a))
          : (function (e) {
              var t = Object.keys(e);
              if (Object.getOwnPropertySymbols) {
                var n = Object.getOwnPropertySymbols(e);
                t.push.apply(t, n);
              }
              return t;
            })(Object(a)).forEach(function (e) {
              Object.defineProperty(o, e, Object.getOwnPropertyDescriptor(a, e));
            }),
        o)
      : e;
  });
}
function sh(e) {
  return e.split("\n").map((e) => {
    let t = e.match(/^\[center\]([\s\S]*)\[\/center\]$/),
      n = t ? t[1] : e;
    return {
      centered: null !== t,
      tokens: (function e(t) {
        let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (n >= 16)
          return t
            ? [
                {
                  type: "text",
                  text: t,
                  bold: !1,
                  strikethrough: !1,
                },
              ]
            : [];
        let r = [],
          i = 0;
        for (; i < t.length;) {
          let o = sf(t, i, ss);
          if (o) {
            (r.push({
              type: "emoji",
              code: o[1],
            }),
              (i += o[0].length));
            continue;
          }
          let a = sf(t, i, su);
          if (a) {
            (r.push(
              ...sd(e(a[2], n + 1), {
                color: a[1],
              }),
            ),
              (i += a[0].length));
            continue;
          }
          let s = sf(t, i, sl);
          if (s) {
            (r.push(
              ...sd(e(s[1], n + 1), {
                bold: !0,
              }),
            ),
              (i += s[0].length));
            continue;
          }
          let u = sf(t, i, sc);
          if (u) {
            (r.push(
              ...sd(e(u[1], n + 1), {
                strikethrough: !0,
              }),
            ),
              (i += u[0].length));
            continue;
          }
          let l = (function (e, t) {
              let n = -1;
              for (let r of ["**", "~~", "[c=", "[/c]", ":"]) {
                let i = e.indexOf(r, t);
                -1 !== i && (-1 === n || i < n) && (n = i);
              }
              return n;
            })(t, i + 1),
            c = -1 === l ? t.length : l;
          (r.push({
            type: "text",
            text: t.slice(i, c),
            bold: !1,
            strikethrough: !1,
          }),
            (i = c));
        }
        return r;
      })(n),
    };
  });
}
function sp(e) {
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
}
function sg(e, t) {
  return (
    (t = null != t ? t : {}),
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
        }),
    e
  );
}
let sm = s(1883),
  sv = ["loading.placeholderLine1", "loading.placeholderLine2", "loading.placeholderLine3"];
function sy() {
  let e = om(),
    t = a6();
  return e && t;
}
function sb() {
  let e,
    t = sv.map((e) => translations.get(e)),
    n = t.reduce((e, t) => e + [...t].length, 0),
    [r, i] = (0, React.useState)(0),
    o = sy();
  (0, React.useEffect)(() => {
    if (!o) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void i(n);
    let e = window.setInterval(() => {
      i((t) => {
        let r = Math.min(n, t + 1);
        return (r >= n && window.clearInterval(e), r);
      });
    }, 12);
    return () => window.clearInterval(e);
  }, [n, o]);
  let a =
    ((e = Math.max(0, r)),
    t.map((t) => {
      let n = [...t].slice(0, e).join("");
      return ((e = Math.max(0, e - [...t].length)), n);
    }));
  return (0, jsxRuntime.jsx)("div", {
    className: "VUaj3w",
    children: (0, jsxRuntime.jsx)("div", {
      children: a.map((e, t) =>
        (0, jsxRuntime.jsx)(
          "span",
          {
            className: "ruhS7Z",
            children: e,
          },
          sv[t],
        ),
      ),
    }),
  });
}
function sw(e) {
  let { progress: progress, isLeaving: isLeaving, msg: msg, onExited: onExited } = e,
    o = sy(),
    a = !!msg,
    s = (function (e, t, n) {
      let r = (0, React.useRef)(0),
        [i, o] = (0, React.useState)(0);
      return (
        (0, React.useEffect)(() => {
          let i;
          if (t || !n) return;
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            ((r.current = Math.max(r.current, e)), o(r.current));
            return;
          }
          let a = performance.now(),
            s = (t) => {
              ((r.current = (function (e, t, n) {
                let r = Math.min(64, Math.max(0, n));
                if (t >= 100) return Math.min(100, e + (100 * r) / 200);
                let i = Math.min(99, Math.max(e, t));
                return Math.min(99, 99 - (99 - (i - (i - e) * Math.exp(-r / 100))) * Math.exp(-r / 2e4));
              })(r.current, e, t - a)),
                (a = t),
                o(r.current),
                r.current < 100 && (i = requestAnimationFrame(s)));
            };
          return ((i = requestAnimationFrame(s)), () => cancelAnimationFrame(i));
        }, [t, e, n]),
        i
      );
    })(Math.min(100, Math.max(0, Math.round(progress))), a, o),
    u = o ? "jP6869" : "",
    l = s >= 100 ? 100 : Math.min(99, Math.round(s));
  return (0, a3.createPortal)(
    (0, jsxRuntime.jsxs)("div", {
      className: "".concat("QRevrA", " ").concat(isLeaving ? "EYEIZx" : ""),
      onTransitionEnd: (e) => {
        isLeaving && e.target === e.currentTarget && "opacity" === e.propertyName && onExited();
      },
      children: [
        (0, jsxRuntime.jsxs)("div", {
          className: "".concat("MvbMdf", " ").concat(a ? "GQBKmB" : ""),
          children: [
            (0, jsxRuntime.jsxs)("div", {
              className: "xNRFF4",
              children: [
                (0, jsxRuntime.jsx)("span", {
                  className: "".concat("BmsvcW", " ").concat(u),
                  children: translations.get("loading.initialLabel"),
                }),
                (0, jsxRuntime.jsx)("span", {
                  className: "".concat("RQCBuO", " ").concat(u),
                  children: l,
                }),
              ],
            }),
            (0, jsxRuntime.jsx)("div", {
              className: "InZfLk",
              children: (0, jsxRuntime.jsx)("span", {
                className: "GK1Zb5",
                style: {
                  "--loading-progress": String(s / 100),
                },
              }),
            }),
          ],
        }),
        msg &&
          (0, jsxRuntime.jsxs)("div", {
            className: "".concat("qlsDaH", " ").concat(a ? "D65_MS" : ""),
            children: [
              (0, jsxRuntime.jsx)(oh.p, {
                className: "sE24MU",
                src: sm,
              }),
              (0, jsxRuntime.jsx)(so, {
                className: "IA5GXI",
                text: msg,
                fontSize: 34,
                fontFamily: "inherit",
                fillColor: "#fff",
                borderWidth: 1,
                borderColor: "#000",
                letterSpacing: 2,
                lineHeightRatio: 1.6,
                padding: 2,
              }),
            ],
          }),
      ],
    }),
    document.body,
  );
}
function s_() {
  return (0, jsxRuntime.jsx)("div", {
    className: "mkO1UH",
    children: (0, jsxRuntime.jsx)("span", {
      className: "jwK_nV",
      children: (0, jsxRuntime.jsx)(sr, {}),
    }),
  });
}
function sE() {
  return (0, jsxRuntime.jsx)("div", {
    className: "rXDmuh",
    children: translations.get("loading.endMessage"),
  });
}
function sS(e) {
  return Number.isFinite(e) && e > 0;
}
function sx(e) {
  return Number.isFinite(e.left) && Number.isFinite(e.top) && sS(e.width) && sS(e.height);
}
function sO(e, t) {
  let n =
      null != t
        ? t
        : "u" < typeof window
          ? 16
          : Number.parseFloat(window.getComputedStyle(document.documentElement).fontSize),
    r = sS(n) ? n : 16;
  return "".concat(e / r, "rem");
}
function sP(e, t) {
  if (!sx(e) || !sS(t)) return e;
  let n = e.height * t,
    r = Math.min(e.width, n),
    i = r / t;
  return {
    left: e.left + (e.width - r) / 2,
    top: e.top + (e.height - i) / 2,
    width: r,
    height: i,
  };
}
function sk(e, t) {
  return sx(e) && sx(t)
    ? {
        translateX: t.left - e.left,
        translateY: t.top - e.top,
        scale: t.width / e.width,
      }
    : null;
}
let sA = s(507);
function sj(e) {
  let { src: src, loading: loading, imageVariant: imageVariant } = e,
    [i, o] = (0, React.useState)(!1);
  return (0, jsxRuntime.jsx)(oh.p, {
    className: "".concat("ZsJO5C", " ").concat(i ? "XGpRCp" : ""),
    src: src,
    imageVariant: imageVariant,
    preferWebp: !1,
    loading: loading,
    onStatusChange: (e) => o("loaded" === e),
  });
}
function sC(e) {
  let { src: src, className: className, loading: loading, imageVariant: i = "w96" } = e;
  return (0, jsxRuntime.jsxs)("span", {
    className: "".concat("Kjwo1p", " ").concat(null != className ? className : ""),
    children: [
      (0, jsxRuntime.jsx)(oh.p, {
        className: "W8TC2n",
        src: sA,
        loading: "eager",
      }),
      src &&
        (0, jsxRuntime.jsx)(
          sj,
          {
            src: src,
            loading: loading,
            imageVariant: i,
          },
          src,
        ),
    ],
  });
}
function sT() {
  return (0, jsxRuntime.jsx)("span", {
    className: "A3f1yt",
    children: (0, jsxRuntime.jsxs)("svg", {
      className: "asjtEW",
      viewBox: "0 0 20 20",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      children: [
        (0, jsxRuntime.jsx)("defs", {
          children: (0, jsxRuntime.jsx)("clipPath", {
            id: "clip-back",
            children: (0, jsxRuntime.jsx)("path", {
              d: "M0 0h20v20H0V0z M3 4.5a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5V4.5z",
              clipRule: "evenodd",
            }),
          }),
        }),
        (0, jsxRuntime.jsxs)("g", {
          className: "fXxJRB",
          children: [
            (0, jsxRuntime.jsx)("rect", {
              x: "6",
              y: "6",
              width: "10",
              height: "10",
              rx: "1.5",
              stroke: "#fff",
              strokeWidth: "1",
              fill: "none",
              clipPath: "url(#clip-back)",
            }),
            (0, jsxRuntime.jsx)("rect", {
              x: "3",
              y: "3",
              width: "10",
              height: "10",
              rx: "1.5",
              stroke: "#fff",
              strokeWidth: "1",
              fill: "none",
            }),
          ],
        }),
      ],
    }),
  });
}
var sR = {
  proxy: "RkOX72",
  proxyVisible: "PHjN6B",
  proxyReturning: "Fmv6xl",
  proxyAtSource: "a7XGQo",
  proxyAtTarget: "D22mCU",
  noClip: "iNFL9l",
  text: "_3b3Ky",
  music: "UvG4lk",
  pic: "eBG7hX",
  pictureClosing: "rAG5UW",
  proxyHandback: "eMjbmh",
  textVisual: "Uf1W7A",
  pictureVisual: "X8cWk_",
  musicVisual: "JybEZR",
  pictureVisualLoaded: "yNBGG7",
  pictureLoadState: "OotYS5",
  pictureDetailFrame: "xJjZsB",
  proxyCoverLook: "m8A6po",
  pictureInPlace: "P1AG_p",
  musicMask: "kZHlsn",
  musicSourceFrame: "Ew7Ud6",
  musicCanvas: "uMQezC",
  noCircle: "hjt3mz",
  musicPlayToggle: "BPNyRE",
  coverDecor: "ZM3Xlv",
  decorGradient: "_InD4M",
  decorAuthorAnchor: "RV5eRy",
  decorBadgeAnchor: "nmPxk2",
  decorAuthor: "zra9LA",
  decorAvatar: "IBXc1J",
  decorName: "IHqekK",
  decorBadge: "igjwkL",
  decorPlayAnchor: "Pbfx6j",
  decorPlayIcon: "j6a166",
};
let sM = s(88);
function sD(e) {
  var t;
  let { note: note, playIconHidden: r = !1 } = e,
    i = {
      "--author-name-color": null != (t = note.authorNameColor) ? t : void 0,
    };
  return (0, jsxRuntime.jsxs)("div", {
    className: sR.coverDecor,
    children: [
      (0, jsxRuntime.jsx)("span", {
        className: sR.decorGradient,
      }),
      (0, jsxRuntime.jsx)("div", {
        className: sR.decorAuthorAnchor,
        children: (0, jsxRuntime.jsxs)("div", {
          className: sR.decorAuthor,
          children: [
            (0, jsxRuntime.jsx)(sC, {
              className: sR.decorAvatar,
              src: note.author.avatar,
            }),
            (0, jsxRuntime.jsx)("span", {
              className: sR.decorName,
              style: i,
              children: note.author.name,
            }),
          ],
        }),
      }),
      "music" === note.type &&
        !r &&
        (0, jsxRuntime.jsx)("span", {
          className: sR.decorPlayAnchor,
          children: (0, jsxRuntime.jsx)(oh.p, {
            className: sR.decorPlayIcon,
            src: sM,
          }),
        }),
      "pic" === note.type &&
        note.imageCount > 1 &&
        (0, jsxRuntime.jsx)("div", {
          className: sR.decorBadgeAnchor,
          children: (0, jsxRuntime.jsx)("div", {
            className: sR.decorBadge,
            children: (0, jsxRuntime.jsx)(sT, {}),
          }),
        }),
    ],
  });
}

