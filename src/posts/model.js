function hx(e) {
  return e instanceof dW && (404 === e.status || 404 === e.code);
}
function hO(e) {
  return e.replace(/\s+/g, " ").trim();
}
let hP = /^#[0-9a-fA-F]{6}$/,
  hk = {
    text: "Text.",
    pic: "Pic.",
    music: "Music.",
  };
function imageAssets(e) {
  return e.assets.filter((e) => "image" === e.type);
}
function musicAsset(e) {
  var t;
  return null != (t = e.assets.find((e) => "music" === e.type)) ? t : null;
}
function hC(e) {
  return "string" == typeof e && hP.test(e) ? e : null;
}
function hT(e, t, n) {
  return Number.isInteger(e) && (null != e ? e : 0) >= t && (null != e ? e : 0) <= n ? e : null;
}
function hR(e) {
  var t, n, r, i;
  let o,
    a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    s = imageAssets(e),
    u = musicAsset(e),
    l = (function (e) {
      if ("text" === e.type) {
        var t;
        return (null != (t = e.title) ? t : "").trim();
      }
      return (function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 16,
          n = hO((0, iI.tC)(e));
        return !n || t <= 0 ? "" : Array.from(n).slice(0, t).join("");
      })(e.content);
    })(e),
    c = (function (e, t) {
      if (0 === e.length || 0 === t.length) return [];
      let n = new Map(t.map((e) => [e.id, e.name]));
      return e.flatMap((e) => {
        var t;
        let r = null == (t = n.get(e)) ? void 0 : t.trim();
        return r ? [r] : [];
      });
    })(e.categories, a);
  return {
    id: e.id,
    isNew: e.isNew,
    type: e.type,
    title: (o = null == (r = e.title) ? void 0 : r.trim())
      ? "text" === e.type
        ? hO((0, iI.tC)(o))
        : o
      : hO((0, iI.tC)(e.content)) || hk[e.type],
    content: e.content,
    coverUrl: (function (e, t) {
      if (e.coverUrl) return e.coverUrl;
      let n = t[0];
      if (n) return n.url;
      for (let t of e.assets) if ("music" === t.type && t.coverUrl) return t.coverUrl;
      return sa.m;
    })(e, s),
    coverAspectRatio: (function (e, t) {
      if (e.coverAspectRatio > 0) return e.coverAspectRatio;
      let n = t[0];
      return n && n.height > 0 ? n.width / n.height : 1;
    })(e, s),
    coverParams: (function (e) {
      var t, n, r, i, o, a, s, u, l, c;
      if ("text" === e.type)
        return (null == (s = e.coverParams) ? void 0 : s.type) !== "text"
          ? {
              type: "text",
              coordinateText: null != (u = e.title) ? u : "",
              backgroundUrl: null != (l = e.coverUrl) ? l : "",
              gradientColor: iI.BS,
              textColor: iI.ud,
              fontSize: iI.ov,
              maskRange: iI.dx,
              maskOpacity: iI.$o,
              backgroundBlur: iI.X_,
            }
          : {
              type: "text",
              coordinateText: e.coverParams.coordinateText,
              backgroundUrl: e.coverParams.backgroundUrl,
              gradientColor: null != (t = hC(e.coverParams.gradientColor)) ? t : iI.BS,
              textColor: null != (n = hC(e.coverParams.textColor)) ? n : iI.ud,
              fontSize: null != (r = hT(e.coverParams.fontSize, iI.tE, iI.fS)) ? r : iI.ov,
              maskRange: null != (i = hT(e.coverParams.maskRange, iI.OM, iI.cs)) ? i : iI.dx,
              maskOpacity: null != (o = hT(e.coverParams.maskOpacity, iI.eO, iI.wo)) ? o : iI.$o,
              backgroundBlur: null != (a = hT(e.coverParams.backgroundBlur, iI.uR, iI.e4)) ? a : iI.X_,
            };
      return "music" === e.type
        ? {
            type: "music",
            fluid: (0, iI.qX)(
              (null == (c = e.coverParams) ? void 0 : c.type) === "music" ? e.coverParams.fluid : null,
            ),
          }
        : null;
    })(e),
    coverMarkup: l,
    author: {
      id: (i = e.author).name,
      name: i.name,
      avatar: i.avatar,
    },
    authorNameColor: hC(null == (t = e.displayParams) ? void 0 : t.authorNameColor),
    detailAuthorNameColor: hC(null == (n = e.displayParams) ? void 0 : n.detailAuthorNameColor),
    likeCount: e.likedBy.length + +!!e.isFavorited,
    isLiked: e.isFavorited,
    category: hk[e.type],
    categoryIds: e.categories,
    categoryLabels: c,
    imageCount: s.length,
    musicDurationSec: null == u ? void 0 : u.durationSec,
    likedByUsers: e.likedBy.map((e) => ({
      id: e.name,
      name: e.name,
      avatar: e.avatar,
    })),
  };
}
function hM(e) {
  var t, n, r;
  let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
    o = hR(e, i),
    a = imageAssets(e).map((e) => e.url),
    s = musicAsset(e);
  return (
    (n = (function (e) {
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
    })({}, o)),
    (r = r =
      {
        images: a,
        music: s
          ? {
              url: s.url,
              name: s.name,
              artist: s.artist,
              durationSec: s.durationSec,
            }
          : null,
        commentCount: 0,
        collectCount: +!!e.isFavorited,
        isCollected: e.isFavorited,
        createdAt: "",
        tags: [...(null != (t = o.categoryLabels) ? t : e.categories.map(String))],
      }),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(r))
      : (function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        })(Object(r)).forEach(function (e) {
          Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(r, e));
        }),
    n
  );
}
function hD(e) {
  return e instanceof dW && (1101 === e.code || 410 === e.status);
}
async function hN() {
  var e, t, n;
  let r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    i = await requestPosts("/api/posts", {
      category: null != (e = r.category) ? e : "all",
      cursor: null != (t = r.cursor) ? t : void 0,
      limit: null != (n = r.limit) ? n : 20,
    });
  return {
    list: i.posts.map((e) => hM(e)),
    nextCursor: i.nextCursor,
    hasMore: i.hasMore,
  };
}
function hI(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function hF(e) {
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
function hL(e, t) {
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

