function ScrollingText(e) {
  let { text: text } = e,
    n = (0, React.useRef)(null),
    r = (0, React.useRef)(null),
    i = (0, React.useRef)(null),
    o = (0, React.useRef)(null),
    a = (0, React.useRef)(null),
    [s, u] = (0, React.useState)(!1);
  ((0, React.useEffect)(() => {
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
    let a = new aj(o);
    return (a.observe(e), a.observe(t), () => a.disconnect());
  }, []),
    (0, React.useEffect)(() => {
      if (!s) return;
      let e = i.current,
        t = o.current,
        n = a.current;
      if (!e || !t || !n) return;
      let r = null,
        u = window.matchMedia("(prefers-reduced-motion: reduce)"),
        l = () => {
          (null == r || r.cancel(), (r = null));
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
      let f = new aj(c);
      (f.observe(t), f.observe(n));
      let d = i0("(prefers-reduced-motion: reduce)", c);
      return () => {
        (f.disconnect(), d(), l());
      };
    }, [s]));
  let l = s ? "".concat(pi, " ").concat("XM4sQ8") : pi,
    c = s ? "".concat(po, " ").concat("jR5J89") : po;
  return (0, jsxRuntime.jsxs)("div", {
    ref: n,
    className: l,
    children: [
      (0, jsxRuntime.jsx)("span", {
        ref: r,
        className: "to8czs",
        children: text,
      }),
      (0, jsxRuntime.jsxs)("span", {
        ref: i,
        className: c,
        children: [
          (0, jsxRuntime.jsx)("span", {
            ref: o,
            className: pa,
            children: text,
          }),
          s &&
            (0, jsxRuntime.jsx)("span", {
              ref: a,
              className: "".concat(pa, " ").concat("QqJAfx"),
              children: text,
            }),
        ],
      }),
    ],
  });
}
function TrackTitle(e) {
  let { title: title, artist: artist, playing: playing } = e,
    i = title.trim(),
    o = artist.trim();
  return i || o
    ? (0, jsxRuntime.jsxs)("div", {
        className: "oIPkx_",
        children: [
          (0, jsxRuntime.jsx)("div", {
            className: "".concat("Wll95H", " ").concat(playing ? "YJlb_B" : ""),
            children: ps.map((e) =>
              (0, jsxRuntime.jsx)(
                "span",
                {
                  className: "O3Q7QI",
                },
                e,
              ),
            ),
          }),
          (0, jsxRuntime.jsxs)("div", {
            className: "b3oBTs",
            children: [
              i &&
                (0, jsxRuntime.jsx)("div", {
                  className: "Bm7cfX",
                  children: (0, jsxRuntime.jsx)(ScrollingText, {
                    text: i,
                  }),
                }),
              o &&
                (0, jsxRuntime.jsx)("p", {
                  className: "sCiztm",
                  children: (0, jsxRuntime.jsx)(ScrollingText, {
                    text: o,
                  }),
                }),
            ],
          }),
        ],
      })
    : null;
}
function pc(e) {
  var t, n;
  let {
    detail: detail,
    showPlaceholder: showPlaceholder,
    queryFailed: queryFailed,
    queryError: queryError,
    emojis: emojis,
    username: username,
    isPreview: isPreview,
    isInteractive: isInteractive,
    musicPlaying: musicPlaying,
    detailScrollRef: detailScrollRef,
    onDetailScroll: onDetailScroll,
    onToggleFavorite: onToggleFavorite,
  } = e;
  return (0, jsxRuntime.jsx)("div", {
    className: "".concat("YTzd8Y", " ").concat("siID0e"),
    "data-backdrop-detail-text": "",
    children: showPlaceholder
      ? (0, jsxRuntime.jsx)("div", {
          className: "UyGuxc",
          children: queryFailed
            ? translations.get(
                queryError instanceof dW && 404 === queryError.status
                  ? "noteDetail.unavailable"
                  : "noteDetail.loadFailed",
              )
            : translations.get("noteDetail.loading"),
        })
      : detail &&
        (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
          children: [
            (0, jsxRuntime.jsxs)("div", {
              className: "wCNwik",
              children: [
                (0, jsxRuntime.jsx)(sC, {
                  className: "YMvxzo",
                  src: detail.author.avatar,
                }),
                (0, jsxRuntime.jsx)("div", {
                  className: "uBnqW1",
                  style: {
                    "--author-name-color":
                      null != (t = null != (n = detail.detailAuthorNameColor) ? n : detail.authorNameColor)
                        ? t
                        : void 0,
                  },
                  children: detail.author.name,
                }),
              ],
            }),
            (0, jsxRuntime.jsx)(as, {
              ref: detailScrollRef,
              className: "aEuLBc",
              direction: "y",
              scrollByDrag: !0,
              rotateDetection: !0,
              scrollBar: !0,
              scrollBarClassName: "ebzs_o",
              thumbClassName: "freOSf",
              autoHideScrollBar: !1,
              onScroll: onDetailScroll,
              children: (0, jsxRuntime.jsxs)("div", {
                className: "".concat("Fo9Ndp", " ").concat("music" !== detail.type ? "Z12oOr" : ""),
                children: [
                  "music" !== detail.type &&
                    (0, jsxRuntime.jsx)(RichText, {
                      className: "GwPnVt",
                      markup: detail.content,
                      emojis: emojis,
                    }),
                  "music" === detail.type &&
                    (0, jsxRuntime.jsx)(
                      TrackTitle,
                      {
                        title: detail.title,
                        artist: detail.content,
                        playing: musicPlaying,
                      },
                      detail.id,
                    ),
                  (0, jsxRuntime.jsxs)("div", {
                    className: "PYbJAO",
                    children: [
                      (0, jsxRuntime.jsx)("div", {
                        className: "PI3xjt",
                        children: (0, jsxRuntime.jsx)(FavoriteButton, {
                          variant: "detail",
                          isLiked: detail.isLiked,
                          disabled: isPreview || !isInteractive,
                          onClick: onToggleFavorite,
                        }),
                      }),
                      (0, jsxRuntime.jsx)(h7, {
                        className: "Pxczwk",
                        users: detail.likedByUsers,
                        totalCount: detail.likeCount,
                        isFavorited: detail.isLiked,
                        username: username,
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
  });
}
function pf(e) {
  let { source: source, onReady: onReady } = e,
    r = (0, React.useRef)(source),
    i = (0, React.useRef)(null),
    o = (0, React.useRef)(null),
    [a, s] = (0, React.useState)(null),
    [u, l] = (0, React.useState)(!1),
    c = (0, React.useRef)(!1),
    f = (0, React.useRef)(0),
    [d, h] = (0, React.useState)(!1),
    [p, g] = (0, React.useState)(null),
    { width: width, height: height, inRotate: inRotate } = useChannelViewport(),
    b = (0, React.useSyncExternalStore)(au.zq, au.ny, au.ny),
    {
      root: root,
      notes: notes,
      onReport: onReport,
      preview: preview,
      applyToBackdrop: applyToBackdrop,
      backgroundSnapshot: backgroundSnapshot,
    } = r.current;
  return (
    (0, React.useLayoutEffect)(() => () => (null == onReady ? void 0 : onReady(!1)), [onReady]),
    (0, React.useLayoutEffect)(() => {
      let e = i.current,
        t = null == e ? void 0 : e.parentElement,
        r = root.current;
      if (!e || !t || !r || width <= 0 || height <= 0) {
        c.current || (null == onReady || onReady(!1), l(!1));
        return;
      }
      let a = !1,
        u = performance.now(),
        d = null,
        p = e.ownerDocument.createElement("canvas"),
        x = null,
        P = async () => {
          if (!d && !x) return;
          let i = performance.now();
          try {
            var w, O;
            if (x) throw x;
            let P = {
                width: width,
                height: height,
                inRotate: inRotate,
              },
              k = aW(t.getBoundingClientRect(), P),
              A = ud(r, notes, k, P),
              j = aQ(r.ownerDocument, P),
              C = aX(r.ownerDocument, P),
              T = performance.now(),
              R = await uh(r.ownerDocument, A);
            if (a) return;
            let M = performance.now(),
              D = a0(p, R, k, (0, au.q5)(18, b), null != d ? d : void 0, j, 0.08, C),
              N = performance.now();
            up(p, e);
            let I = performance.now() - N;
            ((c.current = !0), (f.current += 1), null == onReady || onReady(!0), l(!0));
            let F =
              ((w = (function (e) {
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
              })(
                {
                  status: "ready",
                  cards: A.length,
                },
                D,
              )),
              (O = {
                drawMs: D.drawMs + I,
                collectMs: T - i,
                totalMs: T - i + performance.now() - M,
                preparationMs: performance.now() - u,
              }),
              (O = null != O ? O : {}),
              Object.getOwnPropertyDescriptors
                ? Object.defineProperties(w, Object.getOwnPropertyDescriptors(O))
                : (function (e) {
                    var t = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                      var n = Object.getOwnPropertySymbols(e);
                      t.push.apply(t, n);
                    }
                    return t;
                  })(Object(O)).forEach(function (e) {
                    Object.defineProperty(w, e, Object.getOwnPropertyDescriptor(O, e));
                  }),
              w);
            if ((g(F), null == onReport || onReport(F), preview && o.current)) {
              let t = uv(e, o.current);
              (s(t), t || h(!0));
            }
          } catch (e) {
            if (a) return;
            (c.current || (null == onReady || onReady(!1), l(!1)),
              null == onReport ||
                onReport({
                  status: "failed",
                  retainedFrame: c.current,
                  cards: 0,
                  images: 0,
                  collectMs: 0,
                  drawMs: 0,
                  blurMs: 0,
                  totalMs: performance.now() - i,
                  error: e instanceof Error ? e.message : "背景原型生成失败",
                }));
          }
        },
        k = a1(
          r.ownerDocument,
          {
            width: width,
            height: height,
            inRotate: inRotate,
          },
          backgroundSnapshot.current,
          (e) => {
            ((d = e), (backgroundSnapshot.current = e), P());
          },
          (e) => {
            ((x = e), P());
          },
        );
      return () => {
        ((a = !0), k());
      };
    }, [backgroundSnapshot, height, inRotate, notes, onReady, onReport, preview, root, b, width]),
    (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
      children: [
        (0, jsxRuntime.jsx)("canvas", {
          ref: i,
          className: "".concat("vwPqLt", " ").concat(u && applyToBackdrop ? ug : ""),
          width: 120,
          height: 80,
          "aria-hidden": "true",
          tabIndex: -1,
          "data-detail-backdrop-canvas": !0,
          "data-backdrop-frame": f.current,
          "data-generation-ms": p ? p.collectMs + p.drawMs : void 0,
          "data-blur-ms": null == p ? void 0 : p.blurMs,
        }),
        preview &&
          (0, a3.createPortal)(
            (0, jsxRuntime.jsxs)("aside", {
              className: "LqyBVv",
              "aria-label": "Canvas 背景预览",
              "data-detail-backdrop-preview": !0,
              "data-preview-region": "detail",
              children: [
                (0, jsxRuntime.jsx)("div", {
                  className: "QmmLOy",
                  title: null != a ? a : void 0,
                  children:
                    u && !a ? "Canvas ".concat(120, "\xd7").concat(80, " \xb7 详情") : "Canvas 预览不可用",
                }),
                (0, jsxRuntime.jsx)("canvas", {
                  ref: o,
                  width: 120,
                  height: 80,
                  className: "".concat("Xmv3Cy", " ").concat(d ? ug : ""),
                  "aria-hidden": "true",
                  tabIndex: -1,
                }),
                (0, jsxRuntime.jsx)(um, {
                  report: p,
                }),
              ],
            }),
            channelStage,
          ),
      ],
    })
  );
}
let pd = {
  "--ratio-padding": "".concat(100 / iI.vp, "%"),
};
