import React from "react";
import { translations } from "../i18n";
import { fontsReady, onLayoutChange } from "../text/measurement";
import { LayoutObserver } from "../vendor/resize";
import { loadModule } from "../vendor/runtime";
import { sharedImages } from "../bridge/runtime";

// 点赞动画、点赞数量、头像列表与当前用户标识。
var userClass = "F9gvbx",
  userGroupClass = "T_7nwR";
function emptyFavorites(e, t, n) {
  return 0 === e.length && !n && t <= 0;
}
function favoriteClasses() {
  for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  return t.filter(Boolean).join(" ");
}
function FavoriteUsers(e) {
  let { users, totalCount, isFavorited, selfName, className } = e,
    a = React.useRef(null),
    s = React.useRef(null),
    u = users.length + +!!isFavorited,
    [l, c] = React.useState(u),
    f = [
      ...(isFavorited
        ? [
            {
              key: "self",
              name: selfName,
              isSelf: true,
            },
          ]
        : []),
      ...users.map((e) => ({
        key: e.id,
        name: e.name,
        isSelf: false,
      })),
    ],
    d = f.slice(0, l),
    h = Math.max(totalCount, f.length),
    p = h > d.length,
    g = emptyFavorites(users, totalCount, isFavorited),
    m = React.useCallback(() => {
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
                    let i = arguments.length > 4 && undefined !== arguments[4] ? arguments[4] : 1 / 0,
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
  React.useLayoutEffect(() => {
    if (0 === u) return void c(0);
    m();
    let e = fontsReady(),
      t = new LayoutObserver(onLayoutChange(m, e)),
      n = a.current;
    n && t.observe(n);
    let r = false;
    e ||
      document.fonts.ready.then(() => {
        r || m();
      });
    return () => {
      r = true;
      t.disconnect();
    };
  }, [m, u]);
  return (
    <span className={favoriteClasses("T8xx6V", className)}>
      <span ref={a} className={favoriteClasses("tHfkQM", g ? userGroupClass : undefined)}>
        {d.length > 0
          ? d.map((e, t) => (
              <React.Fragment key={e.key}>
                {t > 0 ? "、" : null}
                {e.isSelf ? <span className={userClass}>{e.name}</span> : e.name}
              </React.Fragment>
            ))
          : h <= 0
            ? translations.get("noteCard.favoriteEmptyText")
            : translations.get("noteCard.compactCountText", {
                count: h,
              })}
        {d.length > 0 && p
          ? translations.get("noteCard.compactOverflowSuffixText", {
              count: h,
            })
          : null}
      </span>
      <span ref={s} className="LDOClA" />
    </span>
  );
}
function FavoriteSummary(e) {
  let { users, totalCount, isFavorited, username, className, variant: a = "default" } = e,
    s = translations.get("noteCard.selfFavoritedName", {
      username: username || translations.get("noteCard.selfUsernameFallback"),
    });
  if ("compact" === a)
    return (
      <FavoriteUsers
        users={users}
        totalCount={totalCount}
        isFavorited={isFavorited}
        selfName={s}
        className={className}
      />
    );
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
    l = emptyFavorites(users, totalCount, isFavorited);
  return (
    <span className={className}>
      {l ? (
        <span className={userGroupClass}>{u}</span>
      ) : isFavorited ? (
        <React.Fragment>
          <span className={userClass}>{s}</span>
          {users.length > 0 ? "、".concat(u) : u}
        </React.Fragment>
      ) : (
        u
      )}
    </span>
  );
}
var favoriteClass = "Kl8723";
let heartIcon = loadModule(2606),
  likedIcon = loadModule(971);
function FavoriteButton(e) {
  let { isLiked, disabled: n = false, className, variant: i = "card", onClick } = e,
    [a, s] = React.useState(isLiked),
    [u, l] = React.useState(false);
  isLiked !== a && (s(isLiked), l(true));
  return (
    <button
      type="button"
      className={[
        "v4v2rh",
        "detail" === i ? "dCqRu2" : "",
        isLiked ? "h1z6Oj" : "",
        u ? (isLiked ? "qIsM2a" : "t7JaaL") : "",
        null != className ? className : "",
      ]
        .filter(Boolean)
        .join(" ")}
      disabled={n}
      onClick={onClick}
    >
      <span className="HUJ37M">
        <span className="f6R66D" />
        <sharedImages.p className={"".concat(favoriteClass, " ").concat("ULlg_w")} src={likedIcon} />
        <sharedImages.p className={"".concat(favoriteClass, " ").concat("Ioyb05")} src={heartIcon} />
      </span>
    </button>
  );
}
var textClass = "GeNH_V",
  musicClass = "FvZaFa",
  placeholderClassName = "qZZsU0";
let bars = Array.from(
  {
    length: 6,
  },
  (e, t) => t,
);

export { FavoriteButton, FavoriteSummary, bars, musicClass, placeholderClassName, textClass };
