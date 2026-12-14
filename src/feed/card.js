var pY = "SEqXKk",
  pQ = "jBbOkT";
function pX(e) {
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
function pJ(e, t) {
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
let pZ = s(88),
  p0 = new WeakMap();
function p1(e) {
  let t = [];
  for (let n of e.getClientRects())
    (n.width <= 0 && n.height <= 0) || (t.every((e) => Math.abs(e - n.top) >= 1) && t.push(n.top));
  return Math.max(t.length, 1);
}
function MeasureMarkup(e) {
  let { markup: markup, emojis: emojis, width: width } = e,
    i = (0, React.useRef)(null);
  return (
    (0, React.useLayoutEffect)(() => {
      var e, o;
      let a,
        s,
        u = i.current,
        l = null == u ? void 0 : u.firstElementChild;
      if (!u || !(l instanceof HTMLElement)) return;
      let c = (e) => {
          e ? (l.dataset.ellipsize = "true") : delete l.dataset.ellipsize;
        },
        f = () => {
          delete l.dataset.ellipsize;
          let e = (function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
            if (t <= 0) return !1;
            let n = 0;
            for (let r of e) {
              let e = Math.max(1, Math.floor(r));
              if (n + e > t) return !0;
              if ((n += e) === t) break;
            }
            return !1;
          })(
            Array.from(l.children)
              .filter((e) => "SPAN" === e.tagName)
              .map(p1),
          );
          return (c(e), e);
        },
        d =
          ((e = (e) => window.requestAnimationFrame(e)),
          (o = (e) => window.cancelAnimationFrame(e)),
          (a = null),
          {
            schedule: () => {
              (null !== a && o(a),
                (a = e(() => {
                  ((a = null), f());
                })));
            },
            cancel: () => {
              null !== a && (o(a), (a = null));
            },
          }),
        h = h2(),
        p = ((s = p0.get(emojis)) || ((s = new Map()), p0.set(emojis, s)), s),
        g = "".concat(Math.round(width), "|").concat(markup),
        m = p.get(g);
      if (void 0 === m) {
        let e = f();
        h && (p.size >= 500 && p.clear(), p.set(g, e));
      } else c(m);
      let v = new aj(h5(d.schedule, h));
      return (
        v.observe(u),
        () => {
          (v.disconnect(), d.cancel());
        }
      );
    }, [emojis, markup, width]),
    (0, jsxRuntime.jsx)("div", {
      ref: i,
      className: "YKlgPh",
      children: (0, jsxRuntime.jsx)(RichText, {
        className: "BmIMGe",
        markup: markup,
        emojis: emojis,
        mode: "plain",
      }),
    })
  );
}
let PostCard = (0, React.memo)(function (e) {
  var t, n, r;
  let {
      item: item,
      emojis: emojis,
      username: username,
      layoutWidth: layoutWidth,
      isPreview: u = !1,
      onLike: onLike,
      onOpen: onOpen,
    } = e,
    f = useChannelViewport(),
    d = (0, React.useRef)(null),
    h = (0, React.useRef)(null),
    p = (0, React.useRef)(null),
    g = (0, iI.Dy)(layoutWidth, window.devicePixelRatio),
    [m, v] = (0, React.useState)({}),
    [y, b] = (0, React.useState)("loading"),
    w = (0, iI.tC)(item.content).trim().length > 0,
    _ = (null == (n = item.coverParams) ? void 0 : n.type) === "text" ? item.coverParams : null,
    E = (null == (r = item.coverParams) ? void 0 : r.type) === "music" ? item.coverParams.fluid : iI.C6,
    S = "text" === item.type ? iI.PQ : "music" === item.type ? iI.vp : item.coverAspectRatio,
    x = {
      "--ratio-padding": "".concat(100 / Math.max(S, 0.01), "%"),
    },
    // 跟图片组件用同一条实际请求地址作为状态键。站内 /media 和本地图片没有
    // 多尺寸副本，方向切换只改变显示宽度，已解码的同一张图不会重复触发 load。
    O = s(3518).ql(item.coverUrl, g, "compatible"),
    P = sH(m, O),
    k = (0, React.useCallback)(() => {
      var e, t, n, r, o, a, s;
      let u,
        l = d.current;
      if (!l) return;
      let g = aW(l.getBoundingClientRect(), f),
        m = Number.parseFloat(window.getComputedStyle(l).borderTopLeftRadius);
      onOpen({
        id: item.id,
        type: item.type,
        note:
          ((u =
            (null == (s = item.coverParams) ? void 0 : s.type) === "music"
              ? pJ(pX({}, item.coverParams), {
                  fluid: pJ(pX({}, item.coverParams.fluid), {
                    colorOverrides: item.coverParams.fluid.colorOverrides
                      ? pX({}, item.coverParams.fluid.colorOverrides)
                      : void 0,
                  }),
                })
              : item.coverParams
                ? pX({}, item.coverParams)
                : null),
          pJ(pX({}, item), {
            coverParams: u,
            author: pX({}, item.author),
            likedByUsers: item.likedByUsers.map((e) => pX({}, e)),
          })),
        origin: {
          rect: {
            left: g.left,
            top: g.top,
            width: g.width,
            height: g.height,
          },
          borderRadius: Number.isFinite(m) ? m : 0,
          sourceElement: l,
          musicFrameUrl:
            "music" === item.type && null != (e = null == (n = h.current) ? void 0 : n.captureFrame())
              ? e
              : null,
          musicCoverStatus: "music" === item.type ? y : null,
          pictureLoadStatus: "pic" === item.type ? P : null,
          pictureFrameUrl:
            ("pic" === item.type &&
              ((null == (r = p.current) ? void 0 : r.currentSrc) ||
                (null == (o = p.current) ? void 0 : o.src))) ||
            null,
          textBackgroundUrl:
            "text" === item.type &&
            null != (t = null == (a = l.querySelector("image")) ? void 0 : a.getAttribute("href"))
              ? t
              : null,
        },
      });
    }, [P, item, f, y, onOpen]);
  return (0, jsxRuntime.jsxs)("article", {
    className: "zC9THF",
    "data-backdrop-card": item.id,
    "data-entry-cover-status": "pic" === item.type ? P : "music" === item.type ? y : void 0,
    children: [
      // 只有本机发布的作品显示编辑入口，不改变原频道卡片或导出的图片。
      (0, jsxRuntime.jsx)(ChannelCreator.EditButton, { item }),
      (0, jsxRuntime.jsx)("button", {
        type: "button",
        className: "fTW7ae",
        "data-note-card": !0,
        onClick: k,
      }),
      (0, jsxRuntime.jsxs)("div", {
        className: "FE3vnx",
        children: [
          (0, jsxRuntime.jsxs)("div", {
            className: "x1KKX1",
            children: [
              (0, jsxRuntime.jsx)("span", {
                className: "dhC21l",
                children: item.category,
              }),
              item.categoryLabels &&
                item.categoryLabels.length > 0 &&
                (0, jsxRuntime.jsx)("span", {
                  className: "x11OIu",
                  children: item.categoryLabels.join(" \xb7 "),
                }),
            ],
          }),
          u &&
            (0, jsxRuntime.jsx)("span", {
              className: "lL_sL7",
              children: translations.get("preview.badge"),
            }),
        ],
      }),
      (0, jsxRuntime.jsxs)("div", {
        className: "CaTFnI",
        children: [
          (0, jsxRuntime.jsxs)("div", {
            className: "ba6HNy",
            children: [
              (0, jsxRuntime.jsx)(sC, {
                className: "bebV3M",
                src: item.author.avatar,
                loading: "eager",
                imageVariant: "w96",
              }),
              (0, jsxRuntime.jsx)("span", {
                className: "VRUddc",
                style: {
                  "--author-name-color": null != (t = item.authorNameColor) ? t : void 0,
                },
                children: item.author.name,
              }),
            ],
          }),
          "pic" === item.type &&
            item.imageCount > 1 &&
            (0, jsxRuntime.jsx)("div", {
              className: "Rx9zSy",
              children: (0, jsxRuntime.jsx)(sT, {}),
            }),
          "text" === item.type &&
            (0, jsxRuntime.jsx)("div", {
              ref: d,
              className: pY,
              "data-backdrop-cover": !0,
              style: x,
              children: (0, jsxRuntime.jsx)(sQ, {
                className: "".concat("_bOO_c", " ").concat(pQ),
                markup: item.coverMarkup,
                emojis: emojis,
                backgroundUrl: item.coverUrl,
                backgroundVariant: g,
                gradientColor: null == _ ? void 0 : _.gradientColor,
                textColor: null == _ ? void 0 : _.textColor,
                fontSize: null == _ ? void 0 : _.fontSize,
                maskRange: null == _ ? void 0 : _.maskRange,
                maskOpacity: null == _ ? void 0 : _.maskOpacity,
                backgroundBlur: null == _ ? void 0 : _.backgroundBlur,
                variant: "card",
              }),
            }),
          "pic" === item.type &&
            (0, jsxRuntime.jsx)("div", {
              ref: d,
              className: pY,
              "data-backdrop-cover": !0,
              style: x,
              children: (0, jsxRuntime.jsxs)("div", {
                className: "".concat("XEg2vK", " ").concat(pQ),
                children: [
                  (0, jsxRuntime.jsx)(sB, {
                    status: P,
                  }),
                  (0, jsxRuntime.jsx)(oh.p, {
                    ref: p,
                    imageVariant: g,
                    className: "".concat("x_KeSz", " ").concat("loaded" === P ? "tEe0KH" : ""),
                    src: item.coverUrl,
                    loading: "eager",
                    decoding: "async",
                    retryOnError: !0,
                    onStatusChange: (e) => {
                      "loading" !== e && v((t) => sz(t, O, e));
                    },
                  }),
                ],
              }),
            }),
          "music" === item.type &&
            (0, jsxRuntime.jsxs)("div", {
              ref: d,
              className: pY,
              "data-backdrop-cover": !0,
              style: x,
              children: [
                (0, jsxRuntime.jsx)("div", {
                  className: pQ,
                  children: (0, jsxRuntime.jsx)(pK, {
                    ref: h,
                    params: E,
                    imageUrl: (0, sa.R)(item.coverUrl),
                    imageVariant: g,
                    aspectRatio: S,
                    onStatusChange: b,
                  }),
                }),
                "failed" !== y &&
                  (0, jsxRuntime.jsx)(oh.p, {
                    className: "ZHAdQS",
                    src: pZ,
                  }),
              ],
            }),
          (0, jsxRuntime.jsx)("span", {
            className: "ncMsgE",
          }),
        ],
      }),
      "music" === item.type &&
        (0, jsxRuntime.jsxs)("div", {
          className: "ChNYM4",
          children: [
            (0, jsxRuntime.jsx)("p", {
              className: "RzWPj9",
              children: item.title,
            }),
            (0, jsxRuntime.jsx)("p", {
              className: "lLKJJ6",
              children: item.content.trim(),
            }),
          ],
        }),
      "music" !== item.type &&
        w &&
        (0, jsxRuntime.jsx)(MeasureMarkup, {
          markup: item.content,
          emojis: emojis,
          width: layoutWidth,
        }),
      (0, jsxRuntime.jsxs)("div", {
        className: "YPVRGe",
        children: [
          (0, jsxRuntime.jsx)(FavoriteButton, {
            className: "PNceWS",
            isLiked: item.isLiked,
            disabled: u,
            onClick: (e) => {
              (e.stopPropagation(), onLike(item.id));
            },
          }),
          (0, jsxRuntime.jsx)(h7, {
            className: "rHYW_9",
            users: item.likedByUsers,
            totalCount: item.likeCount,
            isFavorited: item.isLiked,
            username: username,
            variant: "compact",
          }),
        ],
      }),
    ],
  });
});
