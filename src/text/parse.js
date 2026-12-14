import { loadModule } from "../vendor/runtime";

// 将原版颜色、加粗、删除线和表情标记转换成按行排列的令牌。
var markupUtils = loadModule(9481);
let emojiToken = /^:([a-zA-Z0-9_-]{2,32}):/,
  colorToken = /^\[c=(#[0-9a-fA-F]{3,6})\]([\s\S]*?)\[\/c\]/,
  boldToken = /^\*\*([\s\S]*?)\*\*/,
  strikeToken = /^~~([\s\S]*?)~~/;
function matchAt(e, t, n) {
  return e.slice(t).match(n);
}
function mapMarkup(e, t) {
  return e.map((e) => {
    var n, r, i, o, a;
    return "text" === e.type
      ? ((o = (function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {},
              r = Object.keys(n);
            "function" == typeof Object.getOwnPropertySymbols &&
              (r = r.concat(
                Object.getOwnPropertySymbols(n).filter(function (e) {
                  return Object.getOwnPropertyDescriptor(n, e).enumerable;
                }),
              ));
            r.forEach(function (t) {
              var r;
              r = n[t];
              t in e
                ? Object.defineProperty(e, t, {
                    value: r,
                    enumerable: true,
                    configurable: true,
                    writable: true,
                  })
                : (e[t] = r);
            });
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
function parseMarkup(e) {
  return e.split("\n").map((e) => {
    let t = e.match(/^\[center\]([\s\S]*)\[\/center\]$/),
      n = t ? t[1] : e;
    return {
      centered: null !== t,
      tokens: (function e(t) {
        let n = arguments.length > 1 && undefined !== arguments[1] ? arguments[1] : 0;
        if (n >= 16)
          return t
            ? [
                {
                  type: "text",
                  text: t,
                  bold: false,
                  strikethrough: false,
                },
              ]
            : [];
        let r = [],
          i = 0;
        for (; i < t.length;) {
          let o = matchAt(t, i, emojiToken);
          if (o) {
            r.push({
              type: "emoji",
              code: o[1],
            });
            i += o[0].length;
            continue;
          }
          let a = matchAt(t, i, colorToken);
          if (a) {
            r.push(
              ...mapMarkup(e(a[2], n + 1), {
                color: a[1],
              }),
            );
            i += a[0].length;
            continue;
          }
          let s = matchAt(t, i, boldToken);
          if (s) {
            r.push(
              ...mapMarkup(e(s[1], n + 1), {
                bold: true,
              }),
            );
            i += s[0].length;
            continue;
          }
          let u = matchAt(t, i, strikeToken);
          if (u) {
            r.push(
              ...mapMarkup(e(u[1], n + 1), {
                strikethrough: true,
              }),
            );
            i += u[0].length;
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
          r.push({
            type: "text",
            text: t.slice(i, c),
            bold: false,
            strikethrough: false,
          });
          i = c;
        }
        return r;
      })(n),
    };
  });
}

export { markupUtils, parseMarkup };
