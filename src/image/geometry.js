var as = oF.A,
  au = s(4589),
  al = (function () {
    if ("u" > typeof Map) return Map;
    function e(e, t) {
      var n = -1;
      return (
        e.some(function (e, r) {
          return e[0] === t && ((n = r), !0);
        }),
        n
      );
    }
    function t() {
      this.__entries__ = [];
    }
    return (
      Object.defineProperty(t.prototype, "size", {
        get: function () {
          return this.__entries__.length;
        },
        enumerable: !0,
        configurable: !0,
      }),
      (t.prototype.get = function (t) {
        var n = e(this.__entries__, t),
          r = this.__entries__[n];
        return r && r[1];
      }),
      (t.prototype.set = function (t, n) {
        var r = e(this.__entries__, t);
        ~r ? (this.__entries__[r][1] = n) : this.__entries__.push([t, n]);
      }),
      (t.prototype.delete = function (t) {
        var n = this.__entries__,
          r = e(n, t);
        ~r && n.splice(r, 1);
      }),
      (t.prototype.has = function (t) {
        return !!~e(this.__entries__, t);
      }),
      (t.prototype.clear = function () {
        this.__entries__.splice(0);
      }),
      (t.prototype.forEach = function (e, t) {
        void 0 === t && (t = null);
        for (var n = 0, r = this.__entries__; n < r.length; n++) {
          var i = r[n];
          e.call(t, i[1], i[0]);
        }
      }),
      t
    );
  })(),
  ac = "u" > typeof window && "u" > typeof document && window.document === document,
  af =
    void 0 !== s.g && s.g.Math === Math
      ? s.g
      : "u" > typeof self && self.Math === Math
        ? self
        : "u" > typeof window && window.Math === Math
          ? window
          : Function("return this")(),
  ad =
    "function" == typeof requestAnimationFrame
      ? requestAnimationFrame.bind(af)
      : function (e) {
          return setTimeout(function () {
            return e(Date.now());
          }, 1e3 / 60);
        },
  ah = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
  ap = "u" > typeof MutationObserver,
  ag = (function () {
    function e() {
      ((this.connected_ = !1),
        (this.mutationEventsAdded_ = !1),
        (this.mutationsObserver_ = null),
        (this.observers_ = []),
        (this.onTransitionEnd_ = this.onTransitionEnd_.bind(this)),
        (this.refresh = (function (e) {
          var t = !1,
            n = !1,
            r = 0;
          function i() {
            (t && ((t = !1), e()), n && a());
          }
          function o() {
            ad(i);
          }
          function a() {
            var e = Date.now();
            if (t) {
              if (e - r < 2) return;
              n = !0;
            } else ((t = !0), (n = !1), setTimeout(o, 20));
            r = e;
          }
          return a;
        })(this.refresh.bind(this))));
    }
    return (
      (e.prototype.addObserver = function (e) {
        (~this.observers_.indexOf(e) || this.observers_.push(e), this.connected_ || this.connect_());
      }),
      (e.prototype.removeObserver = function (e) {
        var t = this.observers_,
          n = t.indexOf(e);
        (~n && t.splice(n, 1), !t.length && this.connected_ && this.disconnect_());
      }),
      (e.prototype.refresh = function () {
        this.updateObservers_() && this.refresh();
      }),
      (e.prototype.updateObservers_ = function () {
        var e = this.observers_.filter(function (e) {
          return (e.gatherActive(), e.hasActive());
        });
        return (
          e.forEach(function (e) {
            return e.broadcastActive();
          }),
          e.length > 0
        );
      }),
      (e.prototype.connect_ = function () {
        ac &&
          !this.connected_ &&
          (document.addEventListener("transitionend", this.onTransitionEnd_),
          window.addEventListener("resize", this.refresh),
          ap
            ? ((this.mutationsObserver_ = new MutationObserver(this.refresh)),
              this.mutationsObserver_.observe(document, {
                attributes: !0,
                childList: !0,
                characterData: !0,
                subtree: !0,
              }))
            : (document.addEventListener("DOMSubtreeModified", this.refresh),
              (this.mutationEventsAdded_ = !0)),
          (this.connected_ = !0));
      }),
      (e.prototype.disconnect_ = function () {
        ac &&
          this.connected_ &&
          (document.removeEventListener("transitionend", this.onTransitionEnd_),
          window.removeEventListener("resize", this.refresh),
          this.mutationsObserver_ && this.mutationsObserver_.disconnect(),
          this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh),
          (this.mutationsObserver_ = null),
          (this.mutationEventsAdded_ = !1),
          (this.connected_ = !1));
      }),
      (e.prototype.onTransitionEnd_ = function (e) {
        var t = e.propertyName,
          n = void 0 === t ? "" : t;
        ah.some(function (e) {
          return !!~n.indexOf(e);
        }) && this.refresh();
      }),
      (e.getInstance = function () {
        return (this.instance_ || (this.instance_ = new e()), this.instance_);
      }),
      (e.instance_ = null),
      e
    );
  })(),
  am = function (e, t) {
    for (var n = 0, r = Object.keys(t); n < r.length; n++) {
      var i = r[n];
      Object.defineProperty(e, i, {
        value: t[i],
        enumerable: !1,
        writable: !1,
        configurable: !0,
      });
    }
    return e;
  },
  av = function (e) {
    return (e && e.ownerDocument && e.ownerDocument.defaultView) || af;
  },
  ay = aE(0, 0, 0, 0);
function ab(e) {
  return parseFloat(e) || 0;
}
function aw(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  return t.reduce(function (t, n) {
    return t + ab(e["border-" + n + "-width"]);
  }, 0);
}
var a_ =
  "u" > typeof SVGGraphicsElement
    ? function (e) {
        return e instanceof av(e).SVGGraphicsElement;
      }
    : function (e) {
        return e instanceof av(e).SVGElement && "function" == typeof e.getBBox;
      };
function aE(e, t, n, r) {
  return {
    x: e,
    y: t,
    width: n,
    height: r,
  };
}
var aS = (function () {
    function e(e) {
      ((this.broadcastWidth = 0),
        (this.broadcastHeight = 0),
        (this.contentRect_ = aE(0, 0, 0, 0)),
        (this.target = e));
    }
    return (
      (e.prototype.isActive = function () {
        var e = (function (e) {
          if (!ac) return ay;
          if (a_(e)) {
            var t;
            return aE(0, 0, (t = e.getBBox()).width, t.height);
          }
          return (function (e) {
            var t,
              n = e.clientWidth,
              r = e.clientHeight;
            if (!n && !r) return ay;
            var i = av(e).getComputedStyle(e),
              o = (function (e) {
                for (var t = {}, n = 0, r = ["top", "right", "bottom", "left"]; n < r.length; n++) {
                  var i = r[n],
                    o = e["padding-" + i];
                  t[i] = ab(o);
                }
                return t;
              })(i),
              a = o.left + o.right,
              s = o.top + o.bottom,
              u = ab(i.width),
              l = ab(i.height);
            if (
              ("border-box" === i.boxSizing &&
                (Math.round(u + a) !== n && (u -= aw(i, "left", "right") + a),
                Math.round(l + s) !== r && (l -= aw(i, "top", "bottom") + s)),
              (t = e) !== av(t).document.documentElement)
            ) {
              var c = Math.round(u + a) - n,
                f = Math.round(l + s) - r;
              (1 !== Math.abs(c) && (u -= c), 1 !== Math.abs(f) && (l -= f));
            }
            return aE(o.left, o.top, u, l);
          })(e);
        })(this.target);
        return (
          (this.contentRect_ = e),
          e.width !== this.broadcastWidth || e.height !== this.broadcastHeight
        );
      }),
      (e.prototype.broadcastRect = function () {
        var e = this.contentRect_;
        return ((this.broadcastWidth = e.width), (this.broadcastHeight = e.height), e);
      }),
      e
    );
  })(),
  ax = function (e, t) {
    var n,
      r,
      i,
      o,
      a,
      s =
        ((n = t.x),
        (r = t.y),
        (i = t.width),
        (o = t.height),
        am((a = Object.create(("u" > typeof DOMRectReadOnly ? DOMRectReadOnly : Object).prototype)), {
          x: n,
          y: r,
          width: i,
          height: o,
          top: r,
          right: n + i,
          bottom: o + r,
          left: n,
        }),
        a);
    am(this, {
      target: e,
      contentRect: s,
    });
  },
  aO = (function () {
    function e(e, t, n) {
      if (((this.activeObservations_ = []), (this.observations_ = new al()), "function" != typeof e))
        throw TypeError("The callback provided as parameter 1 is not a function.");
      ((this.callback_ = e), (this.controller_ = t), (this.callbackCtx_ = n));
    }
    return (
      (e.prototype.observe = function (e) {
        if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
        if (!("u" < typeof Element) && Element instanceof Object) {
          if (!(e instanceof av(e).Element)) throw TypeError('parameter 1 is not of type "Element".');
          var t = this.observations_;
          t.has(e) || (t.set(e, new aS(e)), this.controller_.addObserver(this), this.controller_.refresh());
        }
      }),
      (e.prototype.unobserve = function (e) {
        if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
        if (!("u" < typeof Element) && Element instanceof Object) {
          if (!(e instanceof av(e).Element)) throw TypeError('parameter 1 is not of type "Element".');
          var t = this.observations_;
          t.has(e) && (t.delete(e), t.size || this.controller_.removeObserver(this));
        }
      }),
      (e.prototype.disconnect = function () {
        (this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this));
      }),
      (e.prototype.gatherActive = function () {
        var e = this;
        (this.clearActive(),
          this.observations_.forEach(function (t) {
            t.isActive() && e.activeObservations_.push(t);
          }));
      }),
      (e.prototype.broadcastActive = function () {
        if (this.hasActive()) {
          var e = this.callbackCtx_,
            t = this.activeObservations_.map(function (e) {
              return new ax(e.target, e.broadcastRect());
            });
          (this.callback_.call(e, t, e), this.clearActive());
        }
      }),
      (e.prototype.clearActive = function () {
        this.activeObservations_.splice(0);
      }),
      (e.prototype.hasActive = function () {
        return this.activeObservations_.length > 0;
      }),
      e
    );
  })(),
  aP = "u" > typeof WeakMap ? new WeakMap() : new al(),
  ak = function e(t) {
    if (!(this instanceof e)) throw TypeError("Cannot call a class as a function.");
    if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
    var n = new aO(t, ag.getInstance(), this);
    aP.set(this, n);
  };
["observe", "unobserve", "disconnect"].forEach(function (e) {
  ak.prototype[e] = function () {
    var t;
    return (t = aP.get(this))[e].apply(t, arguments);
  };
});
var aA = void 0 !== af.ResizeObserver ? af.ResizeObserver : ak;
let aj =
  null != (U = "function" == typeof globalThis.ResizeObserver ? globalThis.ResizeObserver : void 0) ? U : aA;
s(7360);
let aC = RegExp(
  "[\\u00A9\\u00AE\\u203C\\u2049\\u2122\\u2139\\u2194-\\u2199\\u21A9-\\u21AA\\u231A-\\u231B\\u2328\\u23CF\\u23E9-\\u23F3\\u23F8-\\u23FA\\u24C2\\u25AA-\\u25AB\\u25B6\\u25C0\\u25FB-\\u25FE\\u2600-\\u2604\\u260E\\u2611\\u2614-\\u2615\\u2618\\u261D\\u2620\\u2622-\\u2623\\u2626\\u262A\\u262E-\\u262F\\u2638-\\u263A\\u2640\\u2642\\u2648-\\u2653\\u265F-\\u2660\\u2663\\u2665-\\u2666\\u2668\\u267B\\u267E-\\u267F\\u2692-\\u2697\\u2699\\u269B-\\u269C\\u26A0-\\u26A1\\u26A7\\u26AA-\\u26AB\\u26B0-\\u26B1\\u26BD-\\u26BE\\u26C4-\\u26C5\\u26C8\\u26CE-\\u26CF\\u26D1\\u26D3-\\u26D4\\u26E9-\\u26EA\\u26F0-\\u26F5\\u26F7-\\u26FA\\u26FD\\u2702\\u2705\\u2708-\\u270D\\u270F\\u2712\\u2714\\u2716\\u271D\\u2721\\u2728\\u2733-\\u2734\\u2744\\u2747\\u274C\\u274E\\u2753-\\u2755\\u2757\\u2763-\\u2764\\u2795-\\u2797\\u27A1\\u27B0\\u27BF\\u2934-\\u2935\\u2B05-\\u2B07\\u2B1B-\\u2B1C\\u2B50\\u2B55\\u3030\\u303D\\u3297\\u3299\\u{1F004}\\u{1F02C}-\\u{1F02F}\\u{1F094}-\\u{1F09F}\\u{1F0AF}-\\u{1F0B0}\\u{1F0C0}\\u{1F0CF}-\\u{1F0D0}\\u{1F0F6}-\\u{1F0FF}\\u{1F170}-\\u{1F171}\\u{1F17E}-\\u{1F17F}\\u{1F18E}\\u{1F191}-\\u{1F19A}\\u{1F1AE}-\\u{1F1E5}\\u{1F201}-\\u{1F20F}\\u{1F21A}\\u{1F22F}\\u{1F232}-\\u{1F23A}\\u{1F23C}-\\u{1F23F}\\u{1F249}-\\u{1F25F}\\u{1F266}-\\u{1F321}\\u{1F324}-\\u{1F393}\\u{1F396}-\\u{1F397}\\u{1F399}-\\u{1F39B}\\u{1F39E}-\\u{1F3F0}\\u{1F3F3}-\\u{1F3F5}\\u{1F3F7}-\\u{1F3FA}\\u{1F400}-\\u{1F4FD}\\u{1F4FF}-\\u{1F53D}\\u{1F549}-\\u{1F54E}\\u{1F550}-\\u{1F567}\\u{1F56F}-\\u{1F570}\\u{1F573}-\\u{1F57A}\\u{1F587}\\u{1F58A}-\\u{1F58D}\\u{1F590}\\u{1F595}-\\u{1F596}\\u{1F5A4}-\\u{1F5A5}\\u{1F5A8}\\u{1F5B1}-\\u{1F5B2}\\u{1F5BC}\\u{1F5C2}-\\u{1F5C4}\\u{1F5D1}-\\u{1F5D3}\\u{1F5DC}-\\u{1F5DE}\\u{1F5E1}\\u{1F5E3}\\u{1F5E8}\\u{1F5EF}\\u{1F5F3}\\u{1F5FA}-\\u{1F64F}\\u{1F680}-\\u{1F6C5}\\u{1F6CB}-\\u{1F6D2}\\u{1F6D5}-\\u{1F6E5}\\u{1F6E9}\\u{1F6EB}-\\u{1F6F0}\\u{1F6F3}-\\u{1F6FF}\\u{1F7DA}-\\u{1F7FF}\\u{1F80C}-\\u{1F80F}\\u{1F848}-\\u{1F84F}\\u{1F85A}-\\u{1F85F}\\u{1F888}-\\u{1F88F}\\u{1F8AE}-\\u{1F8AF}\\u{1F8BC}-\\u{1F8BF}\\u{1F8C2}-\\u{1F8CF}\\u{1F8D9}-\\u{1F8FF}\\u{1F90C}-\\u{1F93A}\\u{1F93C}-\\u{1F945}\\u{1F947}-\\u{1F9FF}\\u{1FA58}-\\u{1FA5F}\\u{1FA6E}-\\u{1FAFF}\\u{1FC00}-\\u{1FFFD}]",
  "u",
);
function aT(e) {
  return (0, iI.We)(e).length;
}
function aR() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
var aM = "qLkT26",
  aD = "Dh9R5m";
let aN = s(3720),
  aI = s(5894),
  aF = s(4401),
  aL = {
    normal: "mjWyCA",
    compact: "tuLunr",
    small: "_853Qt",
    minimum: "tjgoww",
  };
function aB(e) {
  let t,
    { label: label } = e,
    r =
      aL[
        (t = (0, iI.We)(label.trim()).reduce(
          (e, t) =>
            e +
            (function (e) {
              let t,
                n = e.codePointAt(0);
              return void 0 === n
                ? 0
                : ((t = e.codePointAt(0)),
                    aC.test(e) || e.includes("⃣") || (void 0 !== t && t >= 127462 && t <= 127487))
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
                        : (n >= 768 && n <= 879) || 8205 === n || 65039 === n || (n >= 127995 && n <= 127999)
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
  return (0, jsxRuntime.jsx)("span", {
    className: "DCNWUV",
    children: (0, jsxRuntime.jsx)("span", {
      className: "".concat("D_ZsC9", " ").concat(r),
      children: label,
    }),
  });
}
function aU(e) {
  var t, n, r, i, o;
  let {
      categories: categories,
      value: value,
      onChange: onChange,
      disabled: l = !1,
      selectionLocked: c = !1,
    } = e,
    { flags: flags } = ol(),
    [d, h] = (0, React.useState)(!1),
    [p, g] = (0, React.useState)(value),
    [m, v] = (0, React.useState)(value),
    [y, b] = (0, React.useState)(value),
    [w, _] = (0, React.useState)("idle"),
    [E, S] = (0, React.useState)(0),
    [x, O] = (0, React.useState)(!1),
    [P, k] = (0, React.useState)(0),
    A = (0, React.useRef)(null),
    j = (0, React.useRef)(null),
    C = (0, React.useRef)(null),
    T = (0, React.useRef)(null),
    R = (0, React.useRef)(!1),
    M = (0, React.useMemo)(
      () => [
        {
          value: "all",
          label: translations.get("categoryPicker.all"),
          icon: aN,
        },
        {
          value: "favorites",
          label: translations.get("categoryPicker.favorites"),
          icon: aI,
        },
        // 自创动态沿用原版分类菜单、图标和切换动画，仅在本机筛选。
        {
          value: "mine",
          label: translations.get("categoryPicker.mine"),
          icon: aF,
        },
        ...categories.map((e) => ({
          value: e.id,
          label: e.name,
          icon: aF,
        })),
      ],
      [categories],
    ),
    D = (0, React.useMemo)(() => [...M].reverse(), [M]),
    N = D.length,
    I = d ? p : value,
    F = M.find((e) => e.value === m),
    L = null != (t = null == F ? void 0 : F.label) ? t : translations.get("categoryPicker.all"),
    B = null != (n = null == F ? void 0 : F.icon) ? n : aN,
    U = null != (r = null == (i = M.find((e) => e.value === y)) ? void 0 : i.icon) ? r : B,
    q = "idle" === w ? L : (0, iI.We)(L).slice(0, Math.max(0, E)).join(""),
    W =
      96 *
        Math.max(
          0,
          D.findIndex((e) => e.value === I),
        ) +
      12,
    H = {
      "--active-indicator-y": (0, au.PI)(W),
      "--option-height": (0, au.PI)(Math.min(580, 96 * N - 8)),
    };
  ((o = d && !l),
    (0, React.useLayoutEffect)(() => {
      if (!o) return;
      let e = j.current,
        t = A.current;
      if (!e || !t) return;
      let n = () => {
        e.scrollTop = (function (e) {
          let {
            optionTop: optionTop,
            optionHeight: optionHeight,
            viewportHeight: viewportHeight,
            scrollHeight: scrollHeight,
          } = e;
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
      let r = new aj(n);
      return (r.observe(e), r.observe(t), () => r.disconnect());
    }, [o, A, j]));
  let V = (0, React.useCallback)(() => h(!1), []),
    z = (0, React.useCallback)(() => {
      (g(value), v(value), b(value), _("idle"), V());
    }, [V, value]);
  ((0, React.useEffect)(() => {
    l && z();
  }, [z, l]),
    (0, React.useLayoutEffect)(() => {
      let e = C.current,
        t = T.current;
      if (!e || !t) return;
      let n = () => {
        var n;
        let r,
          i = Math.max(42, (L ? ((n = t.scrollWidth), (r = (0, au.q5)(1)) <= 0 ? n : n / r) : 0) + 36),
          o = (function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0.65;
            return e <= 0 || t <= 0 ? 1 : Math.max(n, Math.min(1, t / e));
          })(i, 240, 0.85);
        (e.style.setProperty("--trigger-label-width", (0, au.PI)(i)),
          e.style.setProperty("--trigger-label-scale", String(o)));
      };
      n();
      let r = new aj(n);
      return (r.observe(t), () => r.disconnect());
    }, [L]),
    (0, React.useEffect)(() => {
      if (!d) return;
      let e = (e) => {
        "Escape" === e.key &&
          !e.isComposing &&
          (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || z());
      };
      return (window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0));
    }, [z, d]),
    (0, React.useEffect)(() => {
      if ("idle" === w) return;
      if (aR()) {
        (v(y), _("idle"));
        return;
      }
      let e = window.setInterval(() => {
        S((e) => ("out" === w ? Math.max(0, e - 1) : Math.min(aT(L), e + 1)));
      }, 32);
      return () => window.clearInterval(e);
    }, [L, w, y]),
    (0, React.useEffect)(() => {
      if ("out" === w && E <= 0) {
        (v(y), _("in"));
        return;
      }
      "in" === w && E >= aT(L) && _("idle");
    }, [L, w, y, E]));
  let $ = (0, jsxRuntime.jsxs)("div", {
    className: "bmT29a",
    children: [
      (0, jsxRuntime.jsx)("span", {
        className: "pponq3",
      }),
      D.map((e) => {
        let t = e.value === I;
        return (0, jsxRuntime.jsxs)(
          "button",
          {
            type: "button",
            ref: t ? A : void 0,
            className: "".concat("nvXaB4", " ").concat(t ? "wKvWlM" : ""),
            tabIndex: !d || l || c || x ? -1 : 0,
            onClick: () =>
              ((e) => {
                if (!c && !R.current) {
                  if (((R.current = !0), O(!0), e === value)) return void z();
                  (b(e), aR() ? (v(e), _("idle")) : (S(aT(L)), _("out")), g(e), onChange(e), V());
                }
              })(e.value),
            disabled: l || c || x,
            children: [
              (0, jsxRuntime.jsx)(oh.p, {
                className: "VtVJap",
                src: e.icon,
              }),
              (0, jsxRuntime.jsx)(aB, {
                label: e.label,
              }),
            ],
          },
          e.value,
        );
      }),
    ],
  });
  return (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
    children: [
      (0, jsxRuntime.jsx)("div", {
        id: "category-picker-menu",
        className: ""
          .concat("A_FRiH", " ")
          .concat(d ? "kCvlBl" : "", " ")
          .concat(flags.backdropBlur ? "" : "Jh9Ae8"),
        style: H,
        children: (0, jsxRuntime.jsx)(
          as,
          {
            ref: j,
            className: "nTgX7K",
            direction: "y",
            scrollByDrag: !0,
            rotateDetection: !0,
            overscrollBehavior: "contain",
            children: $,
          },
          P,
        ),
      }),
      (0, jsxRuntime.jsxs)("button", {
        type: "button",
        style: H,
        className: "".concat("CRW0wN", " ").concat(d ? "VgMNzt" : ""),
        onClick: () => {
          d
            ? z()
            : ((R.current = !1), O(!1), g(value), v(value), b(value), _("idle"), k((e) => e + 1), h(!0));
        },
        "data-backdrop-category": "",
        disabled: l,
        children: [
          (0, jsxRuntime.jsx)(oh.p, {
            className: ""
              .concat(aM, " ")
              .concat("out" === w ? "FyXiHQ" : "", " ")
              .concat("in" === w ? aD : ""),
            src: B,
          }),
          (0, jsxRuntime.jsx)(oh.p, {
            className: ""
              .concat(aM, " ")
              .concat("QZhqql", " ")
              .concat("out" === w ? "xfu11m" : "", " ")
              .concat("in" === w ? aD : ""),
            src: U,
          }),
          (0, jsxRuntime.jsxs)("span", {
            ref: C,
            "data-backdrop-category-label": "",
            className: "".concat("FAqjj6", " ").concat("idle" === w ? "" : "TOFB88"),
            children: [
              (0, jsxRuntime.jsx)("span", {
                ref: T,
                className: "AgrDdm",
                children: L,
              }),
              (0, jsxRuntime.jsx)("span", {
                className: "Gqq0Ih",
                children: q,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
// 将屏幕矩形转换为频道内的逻辑矩形，和下方的触点换算使用同一视口。
function aW(e, t) {
  return t.inRotate
    ? {
        left: e.top,
        top: t.height - e.left - e.width,
        width: e.height,
        height: e.width,
      }
    : {
        left: e.left,
        top: e.top,
        width: e.width,
        height: e.height,
      };
}
function aH(e, t) {
  return t.inRotate
    ? {
        x: e.clientY,
        y: t.height - e.clientX,
      }
    : {
        x: e.clientX,
        y: e.clientY,
      };
}
let aV = new WeakMap(),
  az = new WeakMap();
function a$(e) {
  let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
  for (let n of e.splice(t)) n.canvas.width = n.canvas.height = 0;
}
function aG(e, t, n, r, i) {
  let o = [0, i, i + n],
    a = [0, i, i + r],
    s = [0, 0, e.width - 1],
    u = [0, 0, e.height - 1],
    l = [i, n, i],
    c = [i, r, i];
  for (let n = 0; n < 3; n++)
    for (let r = 0; r < 3; r++)
      t.drawImage(e, s[r], u[n], 1 === r ? e.width : 1, 1 === n ? e.height : 1, o[r], a[n], l[r], c[n]);
}
function aK(e, t, n, r, i, o) {
  let { width: width, height: height } = e,
    u = Math.ceil(3 * n),
    l = [],
    c = 0,
    f = (t, n) => {
      let r = 0 === c ? i : o,
        a = r[0 === c ? 0 : c - 1];
      if (a)
        return (
          (c += 1),
          a.canvas.width !== t && (a.canvas.width = t),
          a.canvas.height !== n && (a.canvas.height = n),
          a
        );
      let s = e.ownerDocument.createElement("canvas");
      ((s.width = t), (s.height = n));
      let u = s.getContext("2d");
      if (!u) throw ((s.width = s.height = 0), Error("Canvas 2D 不可用"));
      return (r.push(u), (c += 1), u);
    };
  t.save();
  try {
    if (
      (t.clearRect(0, 0, width, height),
      (t.globalCompositeOperation = "source-over"),
      "string" == typeof t.filter && (t.filter = "none"),
      (t.globalAlpha = 1),
      n < 0.01)
    )
      return (t.drawImage(e, 0, 0), 0);
    let i = f(width + 2 * u, height + 2 * u);
    (i.clearRect(0, 0, i.canvas.width, i.canvas.height), aG(e, i, width, height, u));
    let o = (e, t) => {
      if (e === t) {
        var c;
        let t = null != (c = l.pop()) ? c : f(width, height);
        return (
          (t.globalAlpha = 1),
          (t.globalCompositeOperation = "copy"),
          t.drawImage(i.canvas, -u + (r ? e : 0), -u + (r ? 0 : e)),
          (t.globalCompositeOperation = "source-over"),
          {
            context: t,
            weight: Math.exp(-(e ** 2) / (2 * n ** 2)),
          }
        );
      }
      let d = Math.floor((e + t) / 2),
        h = o(e, d),
        p = o(d + 1, t),
        g = h.weight + p.weight;
      return (
        (h.context.globalAlpha = g > 0 ? p.weight / g : 0),
        h.context.drawImage(p.context.canvas, 0, 0),
        l.push(p.context),
        {
          context: h.context,
          weight: g,
        }
      );
    };
    return (t.drawImage(o(-u, u).context.canvas, 0, 0), c - 1);
  } finally {
    (t.restore(), a$(i, +(c > 0)));
  }
}
function aY(e, t, n, r, i) {
  if (![r, i].every((e) => Number.isFinite(e) && e >= 0)) throw Error("无效的背景模糊半径");
  n.save();
  try {
    if (
      (n.clearRect(0, 0, e.width, e.height),
      (n.globalAlpha = 1),
      (n.globalCompositeOperation = "source-over"),
      (n.imageSmoothingEnabled = !0),
      "string" == typeof n.filter && (n.filter = "none"),
      0 === r && 0 === i)
    )
      n.drawImage(e, 0, 0);
    else if (
      r > 0 &&
      i > 0 &&
      "string" == typeof t.filter &&
      (function (e) {
        let t = aV.get(e);
        if (void 0 !== t) return t;
        let n = e.createElement("canvas");
        n.width = n.height = 9;
        let r = n.getContext("2d"),
          i = !1;
        if (r && "string" == typeof r.filter)
          try {
            ((r.filter = "blur(1px)"), (r.fillStyle = "#fff"), r.fillRect(4, 4, 1, 1));
            let e = r.getImageData(3, 4, 2, 1).data;
            i = "blur(1px)" === r.filter && e[3] > 0 && e[7] > 0 && e[7] < 255;
          } catch (e) {
            i = !1;
          }
        return ((n.width = n.height = 0), aV.set(e, i), i);
      })(e.ownerDocument)
    )
      !(function (e, t, n, r, i) {
        let o = Math.max(r, i),
          a = Math.ceil((e.width * o) / r),
          s = Math.ceil((e.height * o) / i),
          u = Math.ceil(3 * o) + 1,
          l = e.ownerDocument.createElement("canvas");
        ((l.width = a + 2 * u), (l.height = s + 2 * u));
        try {
          let r = l.getContext("2d");
          if (!r) throw Error("Canvas 2D 不可用");
          (aG(e, r, a, s, u),
            t.canvas.width !== a && (t.canvas.width = a),
            t.canvas.height !== s && (t.canvas.height = s),
            t.save());
          try {
            (t.clearRect(0, 0, a, s),
              (t.globalAlpha = 1),
              (t.globalCompositeOperation = "source-over"),
              (t.filter = "blur(".concat(o, "px)")),
              t.drawImage(l, -u, -u));
          } finally {
            t.restore();
          }
          n.drawImage(t.canvas, 0, 0, e.width, e.height);
        } finally {
          l.width = l.height = 0;
        }
      })(e, t, n, r, i);
    else {
      (t.canvas.width !== e.width && (t.canvas.width = e.width),
        t.canvas.height !== e.height && (t.canvas.height = e.height));
      let o = e.ownerDocument,
        a = az.get(o);
      a ||
        ((a = {
          horizontal: [],
          vertical: [],
          shared: [],
        }),
        az.set(o, a));
      try {
        let o = aK(e, t, r, !0, a.horizontal, a.shared),
          s = aK(t.canvas, n, i, !1, a.vertical, a.shared);
        a$(a.shared, Math.max(o, s));
      } catch (e) {
        throw (a$(a.horizontal), a$(a.vertical), a$(a.shared), az.delete(o), e);
      }
    }
  } finally {
    n.restore();
  }
}
function aQ(e, t) {
  var n, r, i;
  let o = e.querySelector("[data-backdrop-category]"),
    a = [];
  for (let e of null != (n = null == o ? void 0 : o.querySelectorAll("img")) ? n : []) {
    let n = Number(getComputedStyle(e).opacity);
    !e.complete ||
      e.naturalWidth <= 0 ||
      n <= 0 ||
      a.push({
        image: e,
        opacity: n,
        bounds: aW(e.getBoundingClientRect(), t),
      });
  }
  let s = null == o ? void 0 : o.querySelector("[data-backdrop-category-label]");
  return {
    icons: a,
    label: s
      ? {
          bounds: aW(s.getBoundingClientRect(), t),
          text: null != (r = null == (i = s.lastElementChild) ? void 0 : i.textContent) ? r : "",
        }
      : null,
  };
}
function aX(e, t) {
  let n = e.querySelector("[data-backdrop-header]");
  if (!n) return null;
  let r = getComputedStyle(n),
    i = getComputedStyle(n, "::after"),
    o = (e) => aW(e.getBoundingClientRect(), t);
  return {
    bounds: o(n),
    radius: Number.parseFloat(r.borderTopLeftRadius) || 0,
    color: r.backgroundColor,
    dim: "none" !== i.content && "normal" !== i.content ? 0.3 * (Number.parseFloat(i.opacity) || 0) : 0,
    images: Array.from(n.querySelectorAll("img"))
      .filter((e) => e.complete && e.naturalWidth > 0)
      .map((e) => ({
        image: e,
        bounds: o(e),
      })),
    texts: Array.from(n.querySelectorAll("[data-backdrop-header-text]")).map((e) => {
      var t;
      let n = getComputedStyle(e),
        r = Number.parseFloat(n.fontSize) || 14;
      return {
        bounds: o(e),
        text: null != (t = e.textContent) ? t : "",
        font: "".concat(n.fontWeight, " ").concat(r, "px ").concat(n.fontFamily),
        color: n.color,
        lineHeight: Number.parseFloat(n.lineHeight) || 1.1 * r,
      };
    }),
  };
}
function aJ(e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
  if (!t) return;
  let { left: left, top: top, width: width, height: height } = t.bounds;
  if (width <= 0 || height <= 0) return;
  let s = Math.min(t.radius, width / 2, height / 2);
  for (let { image: image, bounds: bounds } of (e.save(),
  e.beginPath(),
  e.moveTo(left + s, top),
  e.arcTo(left + width, top, left + width, top + height, s),
  e.arcTo(left + width, top + height, left, top + height, s),
  e.arcTo(left, top + height, left, top, s),
  e.arcTo(left, top, left + width, top, s),
  e.closePath(),
  e.clip(),
  (e.fillStyle = t.color),
  e.fillRect(left, top, width, height),
  t.images)) {
    let t = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight),
      r = image.naturalWidth * t,
      i = image.naturalHeight * t;
    e.drawImage(image, bounds.left + (bounds.width - r) / 2, bounds.top + (bounds.height - i) / 2, r, i);
  }
  for (let n of t.texts) {
    (e.save(),
      e.beginPath(),
      e.rect(n.bounds.left, n.bounds.top, n.bounds.width, n.bounds.height),
      e.clip(),
      (e.font = n.font),
      (e.fillStyle = n.color),
      (e.textAlign = "left"),
      (e.textBaseline = "top"));
    let t = "",
      r = n.bounds.top;
    for (let i of n.text.split(" ")) {
      let o = t ? "".concat(t, " ").concat(i) : i;
      t && e.measureText(o).width > n.bounds.width
        ? (e.fillText(t, n.bounds.left, r), (r += n.lineHeight), (t = i))
        : (t = o);
    }
    (t && e.fillText(t, n.bounds.left, r), e.restore());
  }
  (n &&
    t.dim > 0 &&
    ((e.fillStyle = "rgba(0, 0, 0, ".concat(t.dim, ")")), e.fillRect(left, top, width, height)),
    e.restore());
}
function aZ(e, t, n) {
  let r = Math.min(e, t * n),
    i = r / n;
  return {
    x: (e - r) / 2,
    y: (t - i) / 2,
    width: r,
    height: i,
  };
}
function a0(e, t, n, r, i, o) {
  let a = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0.08,
    s = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
    u =
      arguments.length > 8 && void 0 !== arguments[8]
        ? arguments[8]
        : {
            width: 120,
            height: 80,
          },
    { width: width, height: height } = u;
  if (
    ![n.left, n.top, n.width, n.height, r].every(Number.isFinite) ||
    n.width <= 0 ||
    n.height <= 0 ||
    r < 0 ||
    !Number.isInteger(width) ||
    !Number.isInteger(height) ||
    width <= 0 ||
    height <= 0
  )
    throw Error("无效的详情背景尺寸");
  let f = performance.now();
  ((e.width = width), (e.height = height));
  let d = e.ownerDocument.createElement("canvas"),
    h = e.ownerDocument.createElement("canvas");
  ((d.width = h.width = width), (d.height = h.height = height));
  let p = d.getContext("2d"),
    g = h.getContext("2d"),
    m = e.getContext("2d");
  if (!p || !g || !m) throw Error("Canvas 2D 不可用");
  let v = width / n.width,
    y = height / n.height;
  if (
    ((p.fillStyle = "#d6d6d6"),
    p.fillRect(0, 0, width, height),
    p.save(),
    p.scale(v, y),
    p.translate(-n.left, -n.top),
    i)
  ) {
    let { image: image, bounds: bounds } = i;
    p.drawImage(image, bounds.left, bounds.top, bounds.width, bounds.height);
  }
  let b = 0,
    w = 0;
  for (let e of t) {
    let { bounds: bounds, cover: cover, image: image } = e;
    if (
      ((p.fillStyle = "#fff"),
      p.fillRect(bounds.left, bounds.top, bounds.width, bounds.height),
      cover && cover.width > 0 && cover.height > 0)
    )
      if (
        ((p.fillStyle = "#a5b8bd"), p.fillRect(cover.left, cover.top, cover.width, cover.height), e.textCover)
      ) {
        let t = (function (e, t) {
          let { bounds: n, background: background } = t;
          if (n.width <= 0 || n.height <= 0)
            return {
              images: 0,
              blurMs: 0,
            };
          (e.save(),
            e.beginPath(),
            e.rect(n.left, n.top, n.width, n.height),
            e.clip(),
            (e.fillStyle = t.color),
            e.fillRect(n.left, n.top, n.width, n.height));
          let i = 0;
          for (let { image: o, bounds: a } of (background &&
            background.naturalWidth > 0 &&
            background.naturalHeight > 0 &&
            (e.drawImage(background, n.left, n.top, n.width, n.height), i++),
          t.images))
            (e.drawImage(o, a.left, a.top, a.width, a.height), i++);
          for (let n of ((e.textBaseline = "top"), (e.textAlign = "left"), t.texts))
            ((e.fillStyle = n.color), (e.font = n.font), e.fillText(n.text, n.bounds.left, n.bounds.top));
          return (
            e.restore(),
            {
              images: i,
              blurMs: 0,
            }
          );
        })(p, e.textCover);
        ((b += t.images), (w += t.blurMs));
      } else if (
        (null == image ? void 0 : image.complete) &&
        image.naturalWidth > 0 &&
        image.naturalHeight > 0
      ) {
        let e = aZ(image.naturalWidth, image.naturalHeight, cover.width / cover.height);
        (p.drawImage(image, e.x, e.y, e.width, e.height, cover.left, cover.top, cover.width, cover.height),
          (b += 1));
      } else
        ((p.fillStyle = "#566a74"),
          (p.font = "".concat(Math.max(12, 0.07 * bounds.width), "px sans-serif")),
          p.fillText(
            e.coverText,
            cover.left + 0.08 * cover.width,
            cover.top + 0.5 * cover.height,
            0.84 * cover.width,
          ));
    ((p.fillStyle = "#57aaa8"),
      (p.font = "".concat(Math.max(10, 0.045 * bounds.width), "px sans-serif")),
      p.fillText(
        e.author,
        bounds.left + 0.08 * bounds.width,
        bounds.top + 0.88 * bounds.height,
        0.8 * bounds.width,
      ));
  }
  (o &&
    (function (e, t) {
      for (let { image: image, bounds: bounds, opacity: opacity } of t.icons)
        ((e.globalAlpha = opacity), e.drawImage(image, bounds.left, bounds.top, bounds.width, bounds.height));
      if (((e.globalAlpha = 1), !t.label)) return;
      let { bounds: bounds, text: text } = t.label,
        { left: left, top: top, width: a, height: s } = bounds,
        u = Math.min(a, s) / 2;
      u <= 0 ||
        (e.beginPath(),
        e.moveTo(left + u, top),
        e.arcTo(left + a, top, left + a, top + s, u),
        e.arcTo(left + a, top + s, left, top + s, u),
        e.arcTo(left, top + s, left, top, u),
        e.arcTo(left, top, left + a, top, u),
        e.closePath(),
        (e.fillStyle = "#fff"),
        e.fill(),
        (e.fillStyle = "#161616"),
        (e.font = "".concat(s / 2, "px sans-serif")),
        (e.textBaseline = "middle"),
        (e.textAlign = "center"),
        e.fillText(text, left + a / 2, top + s / 2, 0.85 * a));
    })(p, o),
    aJ(p, s),
    p.restore(),
    (p.fillStyle = "rgba(0, 0, 0, 0.3)"),
    p.fillRect(0, 0, width, height));
  let _ = performance.now();
  return (
    0 === r ? m.drawImage(d, 0, 0) : aY(d, g, m, r * v, r * y),
    (m.fillStyle = "rgba(255, 255, 255, ".concat(a, ")")),
    m.fillRect(0, 0, width, height),
    {
      drawMs: _ - f - w,
      blurMs: performance.now() - _ + w,
      images: b,
    }
  );
}
function a1(e, t, n, r, i) {
  let o = e.querySelector("[data-backdrop-scene]");
  if (!o) return (i(Error("未找到背景场景")), () => {});
  let a = aW(o.getBoundingClientRect(), t);
  if ((null == n ? void 0 : n.element) === o && n.bounds.width === a.width && n.bounds.height === a.height)
    return (r(n), () => {});
  let s = o.querySelector("canvas"),
    u = null,
    l = !1,
    c = () => {
      ((l = !0),
        null !== u && clearTimeout(u),
        null == s || s.removeEventListener(ox.AG, d),
        o.removeEventListener("load", d, !0));
    },
    f = (e) => {
      (c(), i(e instanceof Error ? e : Error("背景静态帧截取失败")));
    },
    d = () => {
      if (!l)
        try {
          let n = e.createElement("canvas");
          ((n.width = 120), (n.height = 80));
          let i = n.getContext("2d");
          if (!i) throw Error("背景截图 Canvas 2D 不可用");
          if (a.width <= 0 || a.height <= 0) throw Error("无效背景尺寸");
          let u = Array.from(o.querySelectorAll("img"));
          if (!s && !u.some((e) => e.complete && e.naturalWidth > 0)) return;
          for (let e of ((i.fillStyle = "#bababa"),
          i.fillRect(0, 0, 120, 80),
          i.scale(120 / a.width, 80 / a.height),
          i.translate(-a.left, -a.top),
          s && i.drawImage(s, a.left, a.top, a.width, a.height),
          u)) {
            if (!e.complete || e.naturalWidth <= 0) continue;
            let n = aW(e.getBoundingClientRect(), t);
            if (n.width <= 0 || n.height <= 0) continue;
            let r = getComputedStyle(e);
            i.globalAlpha = Number(r.opacity);
            let o = aZ(e.naturalWidth, e.naturalHeight, n.width / n.height);
            i.drawImage(e, o.x, o.y, o.width, o.height, n.left, n.top, n.width, n.height);
          }
          (c(),
            r({
              image: n,
              bounds: a,
              element: o,
            }));
        } catch (e) {
          f(e);
        }
    };
  return (
    (u = setTimeout(() => f(Error("等待背景静态帧超时")), 3e3)),
    s
      ? (s.addEventListener(ox.AG, d), s.dispatchEvent(new Event(ox.El)))
      : (o.addEventListener("load", d, !0), d()),
    c
  );
}
var a2 = s(395),
  a5 = s.n(a2),
  a3 = s(5206);
let a4 = (0, React.createContext)(!1);
function a6() {
  return (0, React.useContext)(a4);
}
var a8 = (e) => {
  let { children: children } = e,
    [n, r] = (0, React.useState)(!1),
    { width: width, height: height } = useChannelViewport(),
    { landscape } = React.useContext(gH);
  return (
    (0, React.useLayoutEffect)(() => {
      if (width <= 0 || height <= 0) return;
      // 手机横屏常比游戏的 16:9 更宽。以详情面板和左右按钮作为边界，
      // 横向保留 112rem，纵向保留 60rem，避免浏览器工具栏挤小整条信息流。
      // 桌面保留原版比例，竖排继续收窄双列区。统一交给原字号函数更新测量和动画。
      const compact = landscape && (height <= 540 || matchMedia("(pointer: coarse)").matches);
      const designWidth = landscape ? width : Math.min(width, height * 4 / 3);
      if (compact) {
        (0, au.Z1)(width * 120 / 112, height * 67.5 / 60, 16);
      } else {
        (0, au.Z1)(designWidth, height, 16);
      }
      r(!0);
    }, [height, width, landscape]),
    (0, jsxRuntime.jsx)(a4.Provider, {
      value: n,
      children: (0, jsxRuntime.jsx)("div", {
        className: a5()("TC9ped", n && "mGGvyM"),
        children: children,
      }),
    })
  );
};
function a9() {
  let e = om(),
    t = a6(),
    [n, r] = (0, React.useState)(!1),
    i = e && t;
  return ((0, React.useLayoutEffect)(() => {
    var e;
    null == (e = document.getElementById("startup-cover")) || e.remove();
  }, []),
  (0, React.useEffect)(() => {
    if (!i) return;
    let e = window.setTimeout(() => r(!0), 800);
    return () => window.clearTimeout(e);
  }, [i]),
  n)
    ? null
    : (0, a3.createPortal)(
        (0, jsxRuntime.jsx)("div", {
          className: a5()("TDXnUi", i && "cztBE_"),
          onTransitionEnd: (e) => {
            e.target === e.currentTarget && "opacity" === e.propertyName && r(!0);
          },
        }),
        channelStage,
      );
}
var a7 = "ZoIMzd";
let se = {
  hidden: "",
  visible: "FeOKJe",
  closing: "bwJI5Q",
};
