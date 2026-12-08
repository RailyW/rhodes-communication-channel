var h3 = "F9gvbx",
  h4 = "T_7nwR";
function h6(e, t, n) {
  return 0 === e.length && !n && t <= 0;
}
function h8() {
  for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  return t.filter(Boolean).join(" ");
}
function FavoriteUsers(e) {
  let {
      users: users,
      totalCount: totalCount,
      isFavorited: isFavorited,
      selfName: selfName,
      className: className,
    } = e,
    a = (0, React.useRef)(null),
    s = (0, React.useRef)(null),
    u = users.length + +!!isFavorited,
    [l, c] = (0, React.useState)(u),
    f = [
      ...(isFavorited
        ? [
            {
              key: "self",
              name: selfName,
              isSelf: !0,
            },
          ]
        : []),
      ...users.map((e) => ({
        key: e.id,
        name: e.name,
        isSelf: !1,
      })),
    ],
    d = f.slice(0, l),
    h = Math.max(totalCount, f.length),
    p = h > d.length,
    g = h6(users, totalCount, isFavorited),
    m = (0, React.useCallback)(() => {
      let e = a.current,
        o = s.current;
      if (!e || !o || e.clientWidth <= 0) return;
      let u = Number.parseFloat(window.getComputedStyle(e).lineHeight);
      Number.isFinite(u) &&
        c(
          (function (e, t, n, r, i) {
            let o = e.length + +!!n;
            for (let a = o; a >= 1; a -= 1)
              if (
                i(
                  (function (e, t, n, r) {
                    let i = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1 / 0,
                      o = [...(n ? [r] : []), ...e.map((e) => e.name)],
                      a = o.slice(0, Math.max(0, i)),
                      s = a.join("、"),
                      u = Math.max(t, o.length);
                    return s
                      ? u > a.length
                        ? translations.get("noteCard.compactOverflowText", {
                            users: s,
                            count: u,
                          })
                        : s
                      : u <= 0
                        ? translations.get("noteCard.favoriteEmptyText")
                        : translations.get("noteCard.compactCountText", {
                            count: u,
                          });
                  })(e, t, n, r, a),
                )
              )
                return a;
            return 0;
          })(
            users,
            totalCount,
            isFavorited,
            selfName,
            (e) => ((o.textContent = e), o.scrollHeight <= 2 * u + 1),
          ),
        );
    }, [isFavorited, selfName, totalCount, users]);
  return (
    (0, React.useLayoutEffect)(() => {
      if (0 === u) return void c(0);
      m();
      let e = h2(),
        t = new aj(h5(m, e)),
        n = a.current;
      n && t.observe(n);
      let r = !1;
      return (
        e ||
          document.fonts.ready.then(() => {
            r || m();
          }),
        () => {
          ((r = !0), t.disconnect());
        }
      );
    }, [m, u]),
    (0, jsxRuntime.jsxs)("span", {
      className: h8("T8xx6V", className),
      children: [
        (0, jsxRuntime.jsxs)("span", {
          ref: a,
          className: h8("tHfkQM", g ? h4 : void 0),
          children: [
            d.length > 0
              ? d.map((e, t) =>
                  (0, jsxRuntime.jsxs)(
                    React.Fragment,
                    {
                      children: [
                        t > 0 ? "、" : null,
                        e.isSelf
                          ? (0, jsxRuntime.jsx)("span", {
                              className: h3,
                              children: e.name,
                            })
                          : e.name,
                      ],
                    },
                    e.key,
                  ),
                )
              : h <= 0
                ? translations.get("noteCard.favoriteEmptyText")
                : translations.get("noteCard.compactCountText", {
                    count: h,
                  }),
            d.length > 0 && p
              ? translations.get("noteCard.compactOverflowSuffixText", {
                  count: h,
                })
              : null,
          ],
        }),
        (0, jsxRuntime.jsx)("span", {
          ref: s,
          className: "LDOClA",
        }),
      ],
    })
  );
}
function h7(e) {
  let {
      users: users,
      totalCount: totalCount,
      isFavorited: isFavorited,
      username: username,
      className: className,
      variant: a = "default",
    } = e,
    s = translations.get("noteCard.selfFavoritedName", {
      username: username || translations.get("noteCard.selfUsernameFallback"),
    });
  if ("compact" === a)
    return (0, jsxRuntime.jsx)(FavoriteUsers, {
      users: users,
      totalCount: totalCount,
      isFavorited: isFavorited,
      selfName: s,
      className: className,
    });
  let u = (function (e, t, n) {
      if (e.length > 0) {
        let t = e.map((e) => e.name).join("、");
        return translations.get("noteCard.likedUsersOnlyText", {
          users: t,
        });
      }
      return n
        ? translations.get("noteCard.favoritedSuffix")
        : t <= 0
          ? translations.get("noteCard.favoriteEmptyText")
          : translations.get("noteCard.likeCountText", {
              count: t,
            });
    })(users, totalCount, isFavorited),
    l = h6(users, totalCount, isFavorited);
  return (0, jsxRuntime.jsx)("span", {
    className: className,
    children: l
      ? (0, jsxRuntime.jsx)("span", {
          className: h4,
          children: u,
        })
      : isFavorited
        ? (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
            children: [
              (0, jsxRuntime.jsx)("span", {
                className: h3,
                children: s,
              }),
              users.length > 0 ? "、".concat(u) : u,
            ],
          })
        : u,
  });
}
var pe = "Kl8723";
let pt = s(2606),
  pn = s(971);
function FavoriteButton(e) {
  let { isLiked: isLiked, disabled: n = !1, className: className, variant: i = "card", onClick: onClick } = e,
    [a, s] = (0, React.useState)(isLiked),
    [u, l] = (0, React.useState)(!1);
  return (
    isLiked !== a && (s(isLiked), l(!0)),
    (0, jsxRuntime.jsx)("button", {
      type: "button",
      className: [
        "v4v2rh",
        "detail" === i ? "dCqRu2" : "",
        isLiked ? "h1z6Oj" : "",
        u ? (isLiked ? "qIsM2a" : "t7JaaL") : "",
        null != className ? className : "",
      ]
        .filter(Boolean)
        .join(" "),
      disabled: n,
      onClick: onClick,
      children: (0, jsxRuntime.jsxs)("span", {
        className: "HUJ37M",
        children: [
          (0, jsxRuntime.jsx)("span", {
            className: "f6R66D",
          }),
          (0, jsxRuntime.jsx)(oh.p, {
            className: "".concat(pe, " ").concat("ULlg_w"),
            src: pn,
          }),
          (0, jsxRuntime.jsx)(oh.p, {
            className: "".concat(pe, " ").concat("Ioyb05"),
            src: pt,
          }),
        ],
      }),
    })
  );
}
var pi = "GeNH_V",
  po = "FvZaFa",
  pa = "qZZsU0";
let ps = Array.from(
  {
    length: 6,
  },
  (e, t) => t,
);

