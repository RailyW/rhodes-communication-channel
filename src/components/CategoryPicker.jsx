import { LayoutObserver } from "../vendor/resize";
import { loadModule } from "../vendor/runtime";
import { layoutUnits, postFormat, sharedImages } from "../bridge/runtime";
import { useCapability } from "../startup/capabilities";
import React from "react";
import { translations } from "../i18n";
import { ScrollView } from "./ScrollView";

// 分类菜单与选项文字测量，保持切换动画和选择锁。

loadModule(7360);
let emojiPattern = RegExp(
  "[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u2199\\u21A9-\\u21AA\\u231A-\\u231B\\u2328\\u23CF\\u23E9-\\u23F3\\u23F8-\\u23FA\\u24C2\\u25AA-\\u25AB\\u25B6\\u25C0\\u25FB-\\u25FE\\u2600-\\u2604\\u260E\\u2611\\u2614-\\u2615\\u2618\\u261D\\u2620\\u2622-\\u2623\\u2626\\u262A\\u262E-\\u262F\\u2638-\\u263A\\u2640\\u2642\\u2648-\\u2653\\u265F-\\u2660\\u2663\\u2665-\\u2666\\u2668\\u267B\\u267E-\\u267F\\u2692-\\u2697\\u2699\\u269B-\\u269C\\u26A0-\\u26A1\\u26A7\\u26AA-\\u26AB\\u26B0-\\u26B1\\u26BD-\\u26BE\\u26C4-\\u26C5\\u26C8\\u26CE-\\u26CF\\u26D1\\u26D3-\\u26D4\\u26E9-\\u26EA\\u26F0-\\u26F5\\u26F7-\\u26FA\\u26FD\\u2702\\u2705\\u2708-\\u270D\\u270F\\u2712\\u2714\\u2716\\u271D\\u2721\\u2728\\u2733-\\u2734\\u2744\\u2747\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2763-\\u2764\\u2795-\\u2797\\u27A1\\u27B0\\u27BF\\u2934-\\u2935\\u2B05-\\u2B07\\u2B1B-\\u2B1C\\u2B50\\u2B55\\u3030\\u303D\\u3297\\u3299\\u{1F004}\\u{1F02C}-\\u{1F02F}\\u{1F094}-\\u{1F09F}\\u{1F0AF}-\\u{1F0B0}\\u{1F0C0}\\u{1F0CF}-\\u{1F0D0}\\u{1F0F6}-\\u{1F0FF}\\u{1F170}-\\u{1F171}\\u{1F17E}-\\u{1F17F}\\u{1F18E}\\u{1F191}-\\u{1F19A}\\u{1F1AE}-\\u{1F1E5}\\u{1F201}-\\u{1F20F}\\u{1F21A}\\u{1F22F}\\u{1F232}-\\u{1F23A}\\u{1F23C}-\\u{1F23F}\\u{1F249}-\\u{1F25F}\\u{1F266}-\\u{1F321}\\u{1F324}-\\u{1F393}\\u{1F396}-\\u{1F397}\\u{1F399}-\\u{1F39B}\\u{1F39E}-\\u{1F3F0}\\u{1F3F3}-\\u{1F3F5}\\u{1F3F7}-\\u{1F3FA}\\u{1F400}-\\u{1F4FD}\\u{1F4FF}-\\u{1F53D}\\u{1F549}-\\u{1F54E}\\u{1F550}-\\u{1F567}\\u{1F56F}-\\u{1F570}\\u{1F573}-\\u{1F57A}\\u{1F587}\\u{1F58A}-\\u{1F58D}\\u{1F590}\\u{1F595}-\\u{1F596}\\u{1F5A4}-\\u{1F5A5}\\u{1F5A8}\\u{1F5B1}-\\u{1F5B2}\\u{1F5BC}\\u{1F5C2}-\\u{1F5C4}\\u{1F5D1}-\\u{1F5D3}\\u{1F5DC}-\\u{1F5DE}\\u{1F5E1}\\u{1F5E3}\\u{1F5E8}\\u{1F5EF}\\u{1F5F3}\\u{1F5FA}-\\u{1F64F}\\u{1F680}-\\u{1F6C5}\\u{1F6CB}-\\u{1F6D2}\\u{1F6D5}-\\u{1F6E5}\\u{1F6E9}\\u{1F6EB}-\\u{1F6F0}\\u{1F6F3}-\\u{1F6FF}\\u{1F7DA}-\\u{1F7FF}\\u{1F80C}-\\u{1F80F}\\u{1F848}-\\u{1F84F}\\u{1F85A}-\\u{1F85F}\\u{1F888}-\\u{1F88F}\\u{1F8AE}-\\u{1F8AF}\\u{1F8BC}-\\u{1F8BF}\\u{1F8C2}-\\u{1F8CF}\\u{1F8D9}-\\u{1F8FF}\\u{1F90C}-\\u{1F93A}\\u{1F93C}-\\u{1F945}\\u{1F947}-\\u{1F9FF}\\u{1FA58}-\\u{1FA5F}\\u{1FA6E}-\\u{1FAFF}\\u{1FC00}-\\u{1FFFD}]",
  "u",
);
function labelLength(e) {
  return (0, postFormat.We)(e).length;
}
function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
var categoryIconClass = "qLkT26",
  categoryEnterClass = "Dh9R5m";
let allIcon = loadModule(3720),
  favoriteIcon = loadModule(5894),
  mineIcon = loadModule(4401),
  labelClasses = {
    normal: "mjWyCA",
    compact: "tuLunr",
    small: "_853Qt",
    minimum: "tjgoww",
  };
function CategoryLabel(e) {
  let t,
    { label } = e,
    r =
      labelClasses[
        (t = (0, postFormat.We)(label.trim()).reduce(
          (e, t) =>
            e +
            (function (e) {
              let t,
                n = e.codePointAt(0);
              return undefined === n
                ? 0
                : ((t = e.codePointAt(0)),
                    emojiPattern.test(e) ||
                      e.includes("⃣") ||
                      (undefined !== t && t >= 127462 && t <= 127487))
                  ? 1.5
                  : /\s/.test(e) ||
                      (n >= 33 && n <= 47) ||
                      (n >= 58 && n <= 64) ||
                      (n >= 91 && n <= 96) ||
                      (n >= 123 && n <= 126)
                    ? 0.3
                    : n >= 65 && n <= 90
                      ? 0.7
                      : (n >= 48 && n <= 57) || (n >= 97 && n <= 122)
                        ? 0.55
                        : (n >= 768 && n <= 879) ||
                            8205 === n ||
                            65039 === n ||
                            (n >= 127995 && n <= 127999)
                          ? 0
                          : 1;
            })(t),
          0,
        )) <= 6
          ? "normal"
          : t <= 8
            ? "compact"
            : t <= 10
              ? "small"
              : "minimum"
      ];
  return (
    <span className="DCNWUV">
      <span className={"".concat("D_ZsC9", " ").concat(r)}>{label}</span>
    </span>
  );
}
function CategoryPicker(e) {
  var t, n, r, i, o;
  let { categories, value, onChange, disabled: l = false, selectionLocked: c = false } = e,
    { flags } = useCapability(),
    [d, h] = React.useState(false),
    [p, g] = React.useState(value),
    [m, v] = React.useState(value),
    [y, b] = React.useState(value),
    [w, _] = React.useState("idle"),
    [E, S] = React.useState(0),
    [x, O] = React.useState(false),
    [P, k] = React.useState(0),
    A = React.useRef(null),
    j = React.useRef(null),
    C = React.useRef(null),
    T = React.useRef(null),
    R = React.useRef(false),
    M = React.useMemo(
      () => [
        {
          value: "all",
          label: translations.get("categoryPicker.all"),
          icon: allIcon,
        },
        {
          value: "favorites",
          label: translations.get("categoryPicker.favorites"),
          icon: favoriteIcon,
        },
        // 自创动态沿用原版分类菜单、图标和切换动画，仅在本机筛选。
        {
          value: "mine",
          label: translations.get("categoryPicker.mine"),
          icon: mineIcon,
        },
        ...categories.map((e) => ({
          value: e.id,
          label: e.name,
          icon: mineIcon,
        })),
      ],
      [categories],
    ),
    D = React.useMemo(() => [...M].reverse(), [M]),
    N = D.length,
    I = d ? p : value,
    F = M.find((e) => e.value === m),
    L = null != (t = null == F ? undefined : F.label) ? t : translations.get("categoryPicker.all"),
    B = null != (n = null == F ? undefined : F.icon) ? n : allIcon,
    U = null != (r = null == (i = M.find((e) => e.value === y)) ? undefined : i.icon) ? r : B,
    q = "idle" === w ? L : (0, postFormat.We)(L).slice(0, Math.max(0, E)).join(""),
    W =
      96 *
        Math.max(
          0,
          D.findIndex((e) => e.value === I),
        ) +
      12,
    H = {
      "--active-indicator-y": (0, layoutUnits.PI)(W),
      "--option-height": (0, layoutUnits.PI)(Math.min(580, 96 * N - 8)),
    };
  o = d && !l;
  React.useLayoutEffect(() => {
    if (!o) return;
    let e = j.current,
      t = A.current;
    if (!e || !t) return;
    let n = () => {
      e.scrollTop = (function (e) {
        let { optionTop, optionHeight, viewportHeight, scrollHeight } = e;
        return Math.min(
          Math.max(0, scrollHeight - viewportHeight),
          Math.max(0, optionTop - (viewportHeight - optionHeight) / 2),
        );
      })({
        optionTop: t.offsetTop,
        optionHeight: t.offsetHeight,
        viewportHeight: e.clientHeight,
        scrollHeight: e.scrollHeight,
      });
    };
    n();
    let r = new LayoutObserver(n);
    r.observe(e);
    r.observe(t);
    return () => r.disconnect();
  }, [o, A, j]);
  let V = React.useCallback(() => h(false), []),
    z = React.useCallback(() => {
      g(value);
      v(value);
      b(value);
      _("idle");
      V();
    }, [V, value]);
  React.useEffect(() => {
    l && z();
  }, [z, l]);
  React.useLayoutEffect(() => {
    let e = C.current,
      t = T.current;
    if (!e || !t) return;
    let n = () => {
      var n;
      let r,
        i = Math.max(
          42,
          (L ? ((n = t.scrollWidth), (r = (0, layoutUnits.q5)(1)) <= 0 ? n : n / r) : 0) + 36,
        ),
        o = (function (e, t) {
          let n = arguments.length > 2 && undefined !== arguments[2] ? arguments[2] : 0.65;
          return e <= 0 || t <= 0 ? 1 : Math.max(n, Math.min(1, t / e));
        })(i, 240, 0.85);
      e.style.setProperty("--trigger-label-width", (0, layoutUnits.PI)(i));
      e.style.setProperty("--trigger-label-scale", String(o));
    };
    n();
    let r = new LayoutObserver(n);
    r.observe(t);
    return () => r.disconnect();
  }, [L]);
  React.useEffect(() => {
    if (!d) return;
    let e = (e) => {
      "Escape" === e.key &&
        !e.isComposing &&
        (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || z());
    };
    window.addEventListener("keydown", e, true);
    return () => window.removeEventListener("keydown", e, true);
  }, [z, d]);
  React.useEffect(() => {
    if ("idle" === w) return;
    if (prefersReducedMotion()) {
      v(y);
      _("idle");
      return;
    }
    let e = window.setInterval(() => {
      S((e) => ("out" === w ? Math.max(0, e - 1) : Math.min(labelLength(L), e + 1)));
    }, 32);
    return () => window.clearInterval(e);
  }, [L, w, y]);
  React.useEffect(() => {
    if ("out" === w && E <= 0) {
      v(y);
      _("in");
      return;
    }
    "in" === w && E >= labelLength(L) && _("idle");
  }, [L, w, y, E]);
  let $ = (
    <div className="bmT29a">
      <span className="pponq3" />
      {D.map((e) => {
        let t = e.value === I;
        return (
          <button
            type="button"
            ref={t ? A : undefined}
            className={"".concat("nvXaB4", " ").concat(t ? "wKvWlM" : "")}
            tabIndex={!d || l || c || x ? -1 : 0}
            onClick={() =>
              ((e) => {
                if (!c && !R.current) {
                  if (((R.current = true), O(true), e === value)) return void z();
                  b(e);
                  prefersReducedMotion() ? (v(e), _("idle")) : (S(labelLength(L)), _("out"));
                  g(e);
                  onChange(e);
                  V();
                }
              })(e.value)
            }
            disabled={l || c || x}
            key={e.value}
          >
            <sharedImages.p className="VtVJap" src={e.icon} />
            <CategoryLabel label={e.label} />
          </button>
        );
      })}
    </div>
  );
  return (
    <React.Fragment>
      <div
        id="category-picker-menu"
        className={""
          .concat("A_FRiH", " ")
          .concat(d ? "kCvlBl" : "", " ")
          .concat(flags.backdropBlur ? "" : "Jh9Ae8")}
        style={H}
      >
        <ScrollView
          ref={j}
          className="nTgX7K"
          direction="y"
          scrollByDrag={true}
          rotateDetection={true}
          overscrollBehavior="contain"
          key={P}
        >
          {$}
        </ScrollView>
      </div>
      <button
        type="button"
        style={H}
        className={"".concat("CRW0wN", " ").concat(d ? "VgMNzt" : "")}
        onClick={() => {
          d
            ? z()
            : ((R.current = false),
              O(false),
              g(value),
              v(value),
              b(value),
              _("idle"),
              k((e) => e + 1),
              h(true));
        }}
        data-backdrop-category=""
        disabled={l}
      >
        <sharedImages.p
          className={""
            .concat(categoryIconClass, " ")
            .concat("out" === w ? "FyXiHQ" : "", " ")
            .concat("in" === w ? categoryEnterClass : "")}
          src={B}
        />
        <sharedImages.p
          className={""
            .concat(categoryIconClass, " ")
            .concat("QZhqql", " ")
            .concat("out" === w ? "xfu11m" : "", " ")
            .concat("in" === w ? categoryEnterClass : "")}
          src={U}
        />
        <span
          ref={C}
          data-backdrop-category-label=""
          className={"".concat("FAqjj6", " ").concat("idle" === w ? "" : "TOFB88")}
        >
          <span ref={T} className="AgrDdm">
            {L}
          </span>
          <span className="Gqq0Ih">{q}</span>
        </span>
      </button>
    </React.Fragment>
  );
}
// 将屏幕矩形转换为频道内的逻辑矩形，和下方的触点换算使用同一视口。

export { CategoryPicker };
