var oL = (function () {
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
  oB = "u" > typeof window && "u" > typeof document && window.document === document,
  oU =
    void 0 !== oI.g && oI.g.Math === Math
      ? oI.g
      : "u" > typeof self && self.Math === Math
        ? self
        : "u" > typeof window && window.Math === Math
          ? window
          : Function("return this")(),
  oq =
    "function" == typeof requestAnimationFrame
      ? requestAnimationFrame.bind(oU)
      : function (e) {
          return setTimeout(function () {
            return e(Date.now());
          }, 1e3 / 60);
        },
  oW = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
  oH = "u" > typeof MutationObserver,
  oV = (function () {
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
            oq(i);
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
        oB &&
          !this.connected_ &&
          (document.addEventListener("transitionend", this.onTransitionEnd_),
          window.addEventListener("resize", this.refresh),
          oH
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
        oB &&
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
        oW.some(function (e) {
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
  oz = function (e, t) {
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
  o$ = function (e) {
    return (e && e.ownerDocument && e.ownerDocument.defaultView) || oU;
  },
  oG = oX(0, 0, 0, 0);
function oK(e) {
  return parseFloat(e) || 0;
}
function oY(e) {
  for (var t = [], n = 1; n < arguments.length; n++) t[n - 1] = arguments[n];
  return t.reduce(function (t, n) {
    return t + oK(e["border-" + n + "-width"]);
  }, 0);
}
var oQ =
  "u" > typeof SVGGraphicsElement
    ? function (e) {
        return e instanceof o$(e).SVGGraphicsElement;
      }
    : function (e) {
        return e instanceof o$(e).SVGElement && "function" == typeof e.getBBox;
      };
function oX(e, t, n, r) {
  return {
    x: e,
    y: t,
    width: n,
    height: r,
  };
}
var oJ = (function () {
    function e(e) {
      ((this.broadcastWidth = 0),
        (this.broadcastHeight = 0),
        (this.contentRect_ = oX(0, 0, 0, 0)),
        (this.target = e));
    }
    return (
      (e.prototype.isActive = function () {
        var e = (function (e) {
          if (!oB) return oG;
          if (oQ(e)) {
            var t;
            return oX(0, 0, (t = e.getBBox()).width, t.height);
          }
          return (function (e) {
            var t = e.clientWidth,
              n = e.clientHeight;
            if (!t && !n) return oG;
            var r = o$(e).getComputedStyle(e),
              i = (function (e) {
                for (var t = {}, n = 0, r = ["top", "right", "bottom", "left"]; n < r.length; n++) {
                  var i = r[n],
                    o = e["padding-" + i];
                  t[i] = oK(o);
                }
                return t;
              })(r),
              o = i.left + i.right,
              a = i.top + i.bottom,
              s = oK(r.width),
              u = oK(r.height);
            if (
              ("border-box" === r.boxSizing &&
                (Math.round(s + o) !== t && (s -= oY(r, "left", "right") + o),
                Math.round(u + a) !== n && (u -= oY(r, "top", "bottom") + a)),
              e !== o$(e).document.documentElement)
            ) {
              var l = Math.round(s + o) - t,
                c = Math.round(u + a) - n;
              (1 !== Math.abs(l) && (s -= l), 1 !== Math.abs(c) && (u -= c));
            }
            return oX(i.left, i.top, s, u);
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
  oZ = function (e, t) {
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
        oz((a = Object.create(("u" > typeof DOMRectReadOnly ? DOMRectReadOnly : Object).prototype)), {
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
    oz(this, {
      target: e,
      contentRect: s,
    });
  },
  o0 = (function () {
    function e(e, t, n) {
      if (((this.activeObservations_ = []), (this.observations_ = new oL()), "function" != typeof e))
        throw TypeError("The callback provided as parameter 1 is not a function.");
      ((this.callback_ = e), (this.controller_ = t), (this.callbackCtx_ = n));
    }
    return (
      (e.prototype.observe = function (e) {
        if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
        if (!("u" < typeof Element) && Element instanceof Object) {
          if (!(e instanceof o$(e).Element)) throw TypeError('parameter 1 is not of type "Element".');
          var t = this.observations_;
          t.has(e) || (t.set(e, new oJ(e)), this.controller_.addObserver(this), this.controller_.refresh());
        }
      }),
      (e.prototype.unobserve = function (e) {
        if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
        if (!("u" < typeof Element) && Element instanceof Object) {
          if (!(e instanceof o$(e).Element)) throw TypeError('parameter 1 is not of type "Element".');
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
              return new oZ(e.target, e.broadcastRect());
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
  o1 = "u" > typeof WeakMap ? new WeakMap() : new oL(),
  o2 = function e(t) {
    if (!(this instanceof e)) throw TypeError("Cannot call a class as a function.");
    if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
    var n = new o0(t, oV.getInstance(), this);
    o1.set(this, n);
  };
["observe", "unobserve", "disconnect"].forEach(function (e) {
  o2.prototype[e] = function () {
    var t;
    return (t = o1.get(this))[e].apply(t, arguments);
  };
});
var o5 = void 0 !== oU.ResizeObserver ? oU.ResizeObserver : o2;
function o3(e, t) {
  return "x" === t ? e.scrollLeft : e.scrollTop;
}
function o4(e, t, n) {
  if ("x" === t) {
    e.scrollLeft = n;
    return;
  }
  e.scrollTop = n;
}
function o6(e, t) {
  return "x" === t ? e.clientWidth : e.clientHeight;
}
function o8(e, t) {
  return "x" === t ? e.scrollWidth : e.scrollHeight;
}
function o9(e, t) {
  return "x" === e ? "translateX(".concat(t, "px)") : "translateY(".concat(t, "px)");
}
function o7(e) {
  let {
      rotateDetection: rotateDetection,
      rotateDataset: rotateDataset,
      userAgent: userAgent,
      androidOnly: i = !0,
    } = e,
    o = rotateDetection && "1" === rotateDataset;
  return i ? o && /android|harmony/i.test(userAgent) : o;
}
function ae(e) {
  let { rotated: rotated, clientX: clientX, clientY: clientY } = e;
  return rotated
    ? {
        x: clientY,
        y: clientX,
      }
    : {
        x: clientX,
        y: clientY,
      };
}
var at =
  (((oN = {})[(oN.Win = 0)] = "Win"), (oN[(oN.Apple = 1)] = "Apple"), (oN[(oN.Android = 3)] = "Android"), oN);
function an() {
  let e = window.navigator.userAgent;
  return -1 !== e.indexOf("Windows") ? 0 : -1 !== e.indexOf("Android") ? 3 : 1;
}
let ar = function () {
  for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  return t.filter(Boolean).join(" ");
};
var ai = "UzJt8V";
let ao = (0, React.forwardRef)((e, t) => {
  var n;
  let r,
    i,
    o,
    a,
    s,
    u,
    l,
    c,
    f,
    d,
    h,
    p,
    g,
    {
      direction: direction,
      height: height,
      width: width,
      maskStartPadding: maskStartPadding,
      maskSize: w = "10%",
      disableScroll: _ = !1,
      scrollBar: E = !1,
      autoHideScrollBar: S = !0,
      className: className,
      scrollBarClassName: scrollBarClassName,
      thumbClassName: thumbClassName,
      rotateDetection: k = !1,
      scrollByDrag: A = !1,
      friction: j = 0.8,
      inertiaFactor: C = 2,
      overscrollBehavior: overscrollBehavior,
      onScroll: onScroll,
      children: children,
    } = e,
    D = (0, React.useRef)(null),
    N = (0, React.useRef)(null),
    I = (0, React.useRef)(null),
    F = (0, React.useRef)(null),
    L = (0, React.useRef)(null),
    B = (0, React.useCallback)(
      (e) => {
        ((N.current = e), "function" == typeof t) ? t(e) : t && (t.current = e);
      },
      [t],
    ),
    U = (0, React.useCallback)(() => {
      var e;
      return {
        viewport: (e = {
          viewportRef: N,
          innerRef: I,
          scrollBarRef: F,
          thumbRef: L,
        }).viewportRef.current,
        inner: e.innerRef.current,
        scrollBar: e.scrollBarRef.current,
        thumb: e.thumbRef.current,
      };
    }, []),
    q = (0, React.useMemo)(() => ("string" == typeof w ? w.trim() : "".concat(w, "px")), [w]),
    [W, H] = (0, React.useState)({
      dragging: !1,
      pos: 0,
    }),
    [V, z] = (0, React.useState)(!1),
    $ = (0, React.useRef)(0),
    K = (0, React.useCallback)(() => {
      S && ($.current && clearTimeout($.current), z(!0));
    }, [S]),
    Y = (0, React.useCallback)(() => {
      S &&
        ($.current = window.setTimeout(() => {
          z(!1);
        }, 2e3));
    }, [S]),
    Q = (0, React.useCallback)(() => {
      let { viewport: viewport, scrollBar: scrollBar, thumb: thumb } = U();
      if (!viewport || !scrollBar || !thumb) return;
      let r = o6(viewport, direction),
        i = o8(viewport, direction);
      if (r === i) return void scrollBar.classList.add(ai);
      scrollBar.classList.remove(ai);
      let o = "y" === direction ? scrollBar.clientHeight : scrollBar.clientWidth,
        a = Math.ceil((r / i) * o);
      if (
        ("y" === direction
          ? (thumb.style.height = "".concat(a, "px"))
          : (thumb.style.width = "".concat(a, "px")),
        !W.dragging)
      ) {
        let t = i - r,
          s = o3(viewport, direction);
        thumb.style.transform = o9(direction, 0 === t ? 0 : (s / t) * (o - a));
      }
    }, [direction, W.dragging, U]),
    X = (0, React.useMemo)(() => {
      let e = ["transparent"];
      if (maskStartPadding) {
        let t = "number" == typeof maskStartPadding ? "".concat(maskStartPadding, "px") : maskStartPadding;
        e.push("transparent ".concat(t));
      }
      return (e.push(" #fff ".concat(q)), e.join(","));
    }, [q, maskStartPadding]),
    J = (0, React.useMemo)(() => "#fff calc(100% - ".concat(q, "), transparent 100%"), [q]),
    Z = (0, React.useCallback)(
      (e) => {
        let t = [],
          n = o3(e, direction),
          r = o6(e, direction),
          i = o8(e, direction);
        return i <= r
          ? "none"
          : (t.push("y" === direction ? "to bottom" : "to right"),
            n > 1 && t.push(X),
            n < i - r - 1 && t.push(J),
            "0px" === q ? "" : "linear-gradient(".concat(t, ")"));
      },
      [direction, q, J, X],
    ),
    ee = (0, React.useCallback)(() => {
      let { viewport: viewport } = U();
      if (!viewport) return;
      let t = Z(viewport);
      ((viewport.style.mask = t), (viewport.style.webkitMask = t));
    }, [Z, U]),
    et = (0, React.useCallback)(
      function () {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return o7({
          rotateDetection: k,
          rotateDataset: document.body.dataset.rotate,
          userAgent: navigator.userAgent,
          androidOnly: e,
        });
      },
      [k],
    ),
    en = (0, React.useCallback)(
      (e) => {
        (e.stopPropagation(), et())
          ? e.preventDefault()
          : (ee(), Q(), K(), Y(), null == onScroll || onScroll(e));
      },
      [et, ee, Q, K, Y, onScroll],
    ),
    er = (0, React.useCallback)(
      (e) => {
        let { viewport: viewport, scrollBar: scrollBar, thumb: thumb } = U();
        if (!viewport || !scrollBar || !thumb) return null;
        let i =
            "y" === direction
              ? scrollBar.clientHeight - thumb.clientHeight
              : scrollBar.clientWidth - thumb.clientWidth,
          o = Math.max(0, Math.min(e, i));
        thumb.style.transform = o9(direction, o);
        let a = 0 === i ? 0 : o / i,
          s = o8(viewport, direction) - o6(viewport, direction);
        return (o4(viewport, direction, a * s), o);
      },
      [direction, U],
    ),
    ei = (0, React.useCallback)(
      (e) => {
        let t,
          { dragging: dragging, pos: pos } = W;
        dragging &&
          (er((t = "y" === direction ? pos + e.movementY : pos + e.movementX)),
          H(
            oj(oA({}, W), {
              pos: t,
            }),
          ));
      },
      [W, direction, er],
    ),
    eo = (0, React.useCallback)(
      (e) => {
        let { dragging: dragging } = W;
        if (!dragging) return;
        e.preventDefault();
        let { movementX: movementX, movementY: movementY } = e;
        (et(!1) && ([movementX, movementY] = [movementY, -movementX]),
          ei({
            movementX: movementX,
            movementY: movementY,
          }));
      },
      [W, ei, et],
    ),
    [ea, es] = (0, React.useState)({
      x: 0,
      y: 0,
    }),
    eu = (0, React.useCallback)(
      (e) => {
        let { dragging: dragging } = W;
        if (!dragging) return;
        e.preventDefault();
        let { clientX: clientX, clientY: clientY } = e.touches[0],
          i = clientX - ea.x,
          o = clientY - ea.y;
        (et(!1) && ([i, o] = [o, -i]),
          es({
            x: clientX,
            y: clientY,
          }),
          ei({
            movementX: i,
            movementY: o,
          }));
      },
      [W, ei, et, ea.x, ea.y],
    ),
    el = (0, React.useCallback)(
      (e) => {
        if (_) return;
        let { scrollBar: scrollBar, thumb: thumb } = U();
        if (!scrollBar || !thumb) return;
        let r = scrollBar.getBoundingClientRect(),
          i = thumb.getBoundingClientRect(),
          o = et(!1);
        ("y" === direction
          ? H({
              dragging: !0,
              pos: o ? r.right - i.right : i.top - r.top,
            })
          : H({
              dragging: !0,
              pos: o ? i.top - r.top : i.left - r.left,
            }),
          (document.body.style.cursor = "pointer"),
          e &&
            es({
              x: e.touches[0].clientX,
              y: e.touches[0].clientY,
            }));
      },
      [direction, _, U, et],
    ),
    ec = (0, React.useCallback)(() => {
      (H({
        dragging: !1,
        pos: 0,
      }),
        (document.body.style.cursor = ""));
    }, []),
    ef = (0, React.useCallback)(() => {
      if (!D.current || !N.current || !I.current) return;
      let e = D.current,
        t = N.current,
        n = I.current;
      ("y" === direction
        ? an() === at.Win
          ? ((t.style.width = "calc(".concat(e.clientWidth, "px + 30px)")),
            (n.style.width = "".concat(e.clientWidth, "px")))
          : ((t.style.width = "100%"), (n.style.width = "100%"))
        : an() === at.Win
          ? ((t.style.height = "calc(".concat(e.clientHeight, "px + 30px)")),
            (n.style.height = "".concat(e.clientHeight, "px")))
          : ((t.style.height = "100%"), (n.style.height = "100%")),
        ee());
    }, [direction, ee]),
    ed = (0, React.useCallback)(() => {
      (Q(), ef());
    }, [ef, Q]),
    eh = (0, React.useCallback)(() => {
      window.requestAnimationFrame(() => {
        ed();
      });
    }, [ed]);
  ((0, React.useEffect)(() => eh(), [eh]),
    (0, React.useEffect)(() => {
      let e = new o5(eh),
        t = I.current;
      return (
        t && e.observe(t),
        window.addEventListener("resize", eh),
        () => {
          (window.removeEventListener("resize", eh), null == e || e.disconnect());
        }
      );
    }, [eh]),
    (0, React.useEffect)(
      () => (
        document.addEventListener("mousemove", eo),
        document.addEventListener("mouseup", ec),
        document.addEventListener("touchmove", eu, {
          passive: !1,
        }),
        document.addEventListener("touchend", ec),
        document.addEventListener("touchcancel", ec),
        () => {
          (document.removeEventListener("mousemove", eo),
            document.removeEventListener("mouseup", ec),
            document.removeEventListener("touchmove", eu),
            document.removeEventListener("touchend", ec),
            document.removeEventListener("touchcancel", ec));
        }
      ),
      [ec, eo, eu],
    ),
    (0, React.useEffect)(
      () => () => {
        ($.current && clearTimeout($.current), (document.body.style.cursor = ""));
      },
      [],
    ));
  let ep =
    ((n = (0, React.useCallback)(() => {
      (ee(), Q());
    }, [ee, Q])),
    (r = (0, React.useRef)({
      active: !1,
      startAt: NaN,
      lastAt: NaN,
      lastTime: NaN,
      speed: NaN,
      animationFrameId: NaN,
      manualOnScroll: !1,
      mockScroll: !1,
      pointerRotated: !1,
      rotated: !1,
    })),
    (i = (0, React.useRef)(null)),
    (o = (0, React.useRef)(null)),
    (a = (0, React.useCallback)(() => N.current, [N])),
    (s = (0, React.useCallback)(
      function () {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return o7({
          rotateDetection: k,
          rotateDataset: document.body.dataset.rotate,
          userAgent: navigator.userAgent,
          androidOnly: e,
        });
      },
      [k],
    )),
    (u = (0, React.useCallback)(() => "1" === document.body.dataset.mockScroll, [])),
    (l = (0, React.useCallback)(
      (e, t, i, o) => {
        let s = r.current;
        if (!s.active) return;
        let u = a();
        if (!u) return;
        let l = "touches" in e,
          { manualOnScroll: manualOnScroll, mockScroll: mockScroll, rotated: rotated } = s,
          h = "x" === direction ? t : i,
          p = h - s.lastAt || 0;
        ((function (e) {
          let { axis: axis, rotated: n, dragScroll: dragScroll, mockScroll: i, isTouch: isTouch } = e;
          return (!!n && "x" === axis) || ((!n || (!isTouch && !i)) && (!!i || (dragScroll && !isTouch)));
        })({
          axis: direction,
          rotated: rotated,
          dragScroll: A,
          mockScroll: mockScroll,
          isTouch: l,
        }) && (p = -p),
          Math.abs(h - s.startAt) > 50 && (e.preventDefault(), e.stopPropagation()),
          o4(u, direction, o3(u, direction) + p));
        let g = (o || Date.now()) - (s.lastTime || Date.now()),
          v = g ? -(p / g) : 0;
        if (((s.lastAt = h), (s.lastTime = o), (s.speed = v), 0 !== p && (n(), manualOnScroll))) {
          let e = new UIEvent("scroll");
          null == onScroll ||
            onScroll(
              oj(oA({}, e), {
                currentTarget: u,
                target: u,
              }),
            );
        }
      },
      [a, direction, A, n, onScroll],
    )),
    (c = (0, React.useCallback)(
      (e) => {
        let { touches: touches, timeStamp: timeStamp } = e,
          { x: i, y: o } = ae({
            rotated: r.current.pointerRotated,
            clientX: touches[0].clientX,
            clientY: touches[0].clientY,
          });
        l(e, i, o, timeStamp);
      },
      [l],
    )),
    (f = (0, React.useCallback)(
      (e) => {
        let { clientX: clientX, clientY: clientY, timeStamp: timeStamp } = e,
          { x: o, y: a } = ae({
            rotated: r.current.pointerRotated,
            clientX: clientX,
            clientY: clientY,
          });
        l(e, o, a, timeStamp);
      },
      [l],
    )),
    (d = (0, React.useCallback)(
      function () {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          t,
          i = r.current;
        if (!i.active) return;
        let { lastAt: lastAt, startAt: startAt } = i;
        if (((i.startAt = NaN), (i.active = !1), !e && 2 >= Math.abs(lastAt - startAt))) return;
        let u = (e) => {
          if ((t || (t = e), i.speed)) {
            let r = e - t;
            t = e;
            let o = a();
            if (o) {
              let e = 10 * i.speed * C * (r / 16);
              o4(o, direction, o3(o, direction) - e);
            }
            let s = i.speed - 0.05 * j * Math.sign(i.speed);
            (Math.sign(s) === Math.sign(i.speed)
              ? ((i.speed = s), (i.animationFrameId = window.requestAnimationFrame(u)))
              : (i.speed = 0),
              n());
          }
        };
        i.animationFrameId = window.requestAnimationFrame(u);
      },
      [a, direction, j, C, n],
    )),
    (h = (0, React.useCallback)(
      (e, t, n, i) => {
        let o = r.current;
        (o.animationFrameId && window.cancelAnimationFrame(o.animationFrameId),
          (o.active = !0),
          (o.startAt = "x" === direction ? e : t),
          (o.lastAt = o.startAt),
          (o.lastTime = n),
          (o.speed = NaN),
          (o.manualOnScroll = i.manualOnScroll),
          (o.mockScroll = i.mockScroll),
          (o.pointerRotated = i.pointerRotated),
          (o.rotated = i.rotated));
      },
      [direction],
    )),
    (p = (0, React.useCallback)(
      (e) => {
        var t;
        let n = u(),
          r = s();
        if (_ || (!n && !r)) return;
        let o = n ? s(!1) : r,
          { x: a, y: l } = ae({
            rotated: o,
            clientX: e.touches[0].clientX,
            clientY: e.touches[0].clientY,
          });
        h(a, l, e.timeStamp, {
          manualOnScroll: r,
          mockScroll: n,
          pointerRotated: o,
          rotated: o,
        });
        let f = () => {
            var e;
            (d(!0), null == (e = i.current) || e.call(i));
          },
          p = () => {
            (document.removeEventListener("touchmove", c),
              document.removeEventListener("touchend", f),
              document.removeEventListener("touchcancel", f),
              i.current === p && (i.current = null));
          };
        (null == (t = i.current) || t.call(i),
          (i.current = p),
          n
            ? document.addEventListener("touchmove", c, {
                passive: !1,
              })
            : document.addEventListener("touchmove", c),
          document.addEventListener("touchend", f),
          document.addEventListener("touchcancel", f));
      },
      [_, d, c, u, s, h],
    )),
    (g = (0, React.useCallback)(
      (e) => {
        var t;
        let n = u();
        if (_ || (!A && !n)) return;
        let a = s(!1),
          l = n && a,
          { x: c, y: p } = ae({
            rotated: l,
            clientX: e.clientX,
            clientY: e.clientY,
          });
        h(c, p, e.timeStamp, {
          manualOnScroll: s(),
          mockScroll: n,
          pointerRotated: l,
          rotated: a,
        });
        let g = () => {
            var e, t;
            let n = r.current;
            if (Math.abs(n.lastAt - n.startAt) > 2) {
              let e = (e) => {
                (e.preventDefault(), e.stopPropagation(), (o.current = null));
              };
              (null == (t = o.current) || t.call(o),
                document.addEventListener("click", e, {
                  once: !0,
                  capture: !0,
                }),
                (o.current = () => {
                  (document.removeEventListener("click", e, !0), (o.current = null));
                }));
            }
            (d(!1), null == (e = i.current) || e.call(i));
          },
          m = () => {
            (document.removeEventListener("mousemove", f),
              document.removeEventListener("mouseup", g),
              i.current === m && (i.current = null));
          };
        (null == (t = i.current) || t.call(i),
          (i.current = m),
          document.addEventListener("mousemove", f),
          document.addEventListener("mouseup", g));
      },
      [A, _, h, f, d, u, s],
    )),
    (0, React.useEffect)(
      () => () => {
        var e, t;
        let n = r.current;
        ((n.active = !1),
          n.animationFrameId && window.cancelAnimationFrame(n.animationFrameId),
          null == (e = i.current) || e.call(i),
          null == (t = o.current) || t.call(o));
      },
      [],
    ),
    {
      onTouchStart: p,
      onMouseDown: g,
    });
  return (0, jsxRuntime.jsxs)("div", {
    className: ar("PLmCDL", className),
    "data-direction": direction,
    children: [
      (0, jsxRuntime.jsx)("div", {
        ref: D,
        className: "ryLr2A",
        style: {
          height: "y" === direction ? height : void 0,
          width: "x" === direction ? width : void 0,
        },
        children: (0, jsxRuntime.jsx)("div", {
          ref: B,
          className: ar("jQLmyF", "0px" === q && "Gk8brG"),
          onScroll: en,
          onMouseDown: ep.onMouseDown,
          onTouchStart: ep.onTouchStart,
          style: {
            overflow: _ ? "hidden" : void 0,
            overscrollBehavior: overscrollBehavior,
          },
          children: (0, jsxRuntime.jsx)("div", {
            ref: I,
            className: "kxOdg5",
            children: children,
          }),
        }),
      }),
      E
        ? (0, jsxRuntime.jsx)("div", {
            ref: F,
            "data-testid": "scrollbar",
            className: ar("MYv8Sn", W.dragging && "Vgjc9z", V && "MOgPNi", S && "HBFlWy", scrollBarClassName),
            onMouseEnter: K,
            onMouseLeave: Y,
            children: (0, jsxRuntime.jsx)("div", {
              ref: L,
              "data-testid": "thumb",
              className: ar("XOcuJG", thumbClassName),
              onMouseDown: () => el(),
              onTouchStart: el,
            }),
          })
        : null,
    ],
  });
});
ao.displayName = "Scroll";
let aa = ao;

