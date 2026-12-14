import { loadModule } from "./runtime";

// 保留旧版浏览器的 ResizeObserver 降级实现。
var oL = function () {
    if ("u" > typeof Map) return Map;
    function e(e, t) {
      var n = -1;
      return e.some(function (e, r) {
        return e[0] === t && (n = r, !0);
      }), n;
    }
    function t() {
      this.__entries__ = [];
    }
    return Object.defineProperty(t.prototype, "size", {
      get: function () {
        return this.__entries__.length;
      },
      enumerable: !0,
      configurable: !0
    }), t.prototype.get = function (t) {
      var n = e(this.__entries__, t),
        r = this.__entries__[n];
      return r && r[1];
    }, t.prototype.set = function (t, n) {
      var r = e(this.__entries__, t);
      ~r ? this.__entries__[r][1] = n : this.__entries__.push([t, n]);
    }, t.prototype.delete = function (t) {
      var n = this.__entries__,
        r = e(n, t);
      ~r && n.splice(r, 1);
    }, t.prototype.has = function (t) {
      return !!~e(this.__entries__, t);
    }, t.prototype.clear = function () {
      this.__entries__.splice(0);
    }, t.prototype.forEach = function (e, t) {
      void 0 === t && (t = null);
      for (var n = 0, r = this.__entries__; n < r.length; n++) {
        var i = r[n];
        e.call(t, i[1], i[0]);
      }
    }, t;
  }(),
  oB = "u" > typeof window && "u" > typeof document && window.document === document,
  oU = void 0 !== loadModule.g && loadModule.g.Math === Math ? loadModule.g : "u" > typeof self && self.Math === Math ? self : "u" > typeof window && window.Math === Math ? window : Function("return this")(),
  oq = "function" == typeof requestAnimationFrame ? requestAnimationFrame.bind(oU) : function (e) {
    return setTimeout(function () {
      return e(Date.now());
    }, 1e3 / 60);
  },
  oW = ["top", "right", "bottom", "left", "width", "height", "size", "weight"],
  oH = "u" > typeof MutationObserver,
  oV = function () {
    function e() {
      this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function (e) {
        var t = !1,
          n = !1,
          r = 0;
        function i() {
          t && (t = !1, e()), n && a();
        }
        function o() {
          oq(i);
        }
        function a() {
          var e = Date.now();
          if (t) {
            if (e - r < 2) return;
            n = !0;
          } else t = !0, n = !1, setTimeout(o, 20);
          r = e;
        }
        return a;
      }(this.refresh.bind(this));
    }
    return e.prototype.addObserver = function (e) {
      ~this.observers_.indexOf(e) || this.observers_.push(e), this.connected_ || this.connect_();
    }, e.prototype.removeObserver = function (e) {
      var t = this.observers_,
        n = t.indexOf(e);
      ~n && t.splice(n, 1), !t.length && this.connected_ && this.disconnect_();
    }, e.prototype.refresh = function () {
      this.updateObservers_() && this.refresh();
    }, e.prototype.updateObservers_ = function () {
      var e = this.observers_.filter(function (e) {
        return e.gatherActive(), e.hasActive();
      });
      return e.forEach(function (e) {
        return e.broadcastActive();
      }), e.length > 0;
    }, e.prototype.connect_ = function () {
      oB && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), oH ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
        attributes: !0,
        childList: !0,
        characterData: !0,
        subtree: !0
      })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0);
    }, e.prototype.disconnect_ = function () {
      oB && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1);
    }, e.prototype.onTransitionEnd_ = function (e) {
      var t = e.propertyName,
        n = void 0 === t ? "" : t;
      oW.some(function (e) {
        return !!~n.indexOf(e);
      }) && this.refresh();
    }, e.getInstance = function () {
      return this.instance_ || (this.instance_ = new e()), this.instance_;
    }, e.instance_ = null, e;
  }(),
  oz = function (e, t) {
    for (var n = 0, r = Object.keys(t); n < r.length; n++) {
      var i = r[n];
      Object.defineProperty(e, i, {
        value: t[i],
        enumerable: !1,
        writable: !1,
        configurable: !0
      });
    }
    return e;
  },
  o$ = function (e) {
    return e && e.ownerDocument && e.ownerDocument.defaultView || oU;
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
var oQ = "u" > typeof SVGGraphicsElement ? function (e) {
  return e instanceof o$(e).SVGGraphicsElement;
} : function (e) {
  return e instanceof o$(e).SVGElement && "function" == typeof e.getBBox;
};
function oX(e, t, n, r) {
  return {
    x: e,
    y: t,
    width: n,
    height: r
  };
}
var oJ = function () {
    function e(e) {
      this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = oX(0, 0, 0, 0), this.target = e;
    }
    return e.prototype.isActive = function () {
      var e = function (e) {
        if (!oB) return oG;
        if (oQ(e)) {
          var t;
          return oX(0, 0, (t = e.getBBox()).width, t.height);
        }
        return function (e) {
          var t = e.clientWidth,
            n = e.clientHeight;
          if (!t && !n) return oG;
          var r = o$(e).getComputedStyle(e),
            i = function (e) {
              for (var t = {}, n = 0, r = ["top", "right", "bottom", "left"]; n < r.length; n++) {
                var i = r[n],
                  o = e["padding-" + i];
                t[i] = oK(o);
              }
              return t;
            }(r),
            o = i.left + i.right,
            a = i.top + i.bottom,
            s = oK(r.width),
            u = oK(r.height);
          if ("border-box" === r.boxSizing && (Math.round(s + o) !== t && (s -= oY(r, "left", "right") + o), Math.round(u + a) !== n && (u -= oY(r, "top", "bottom") + a)), e !== o$(e).document.documentElement) {
            var l = Math.round(s + o) - t,
              c = Math.round(u + a) - n;
            1 !== Math.abs(l) && (s -= l), 1 !== Math.abs(c) && (u -= c);
          }
          return oX(i.left, i.top, s, u);
        }(e);
      }(this.target);
      return this.contentRect_ = e, e.width !== this.broadcastWidth || e.height !== this.broadcastHeight;
    }, e.prototype.broadcastRect = function () {
      var e = this.contentRect_;
      return this.broadcastWidth = e.width, this.broadcastHeight = e.height, e;
    }, e;
  }(),
  oZ = function (e, t) {
    var n,
      r,
      i,
      o,
      a,
      s = (n = t.x, r = t.y, i = t.width, o = t.height, oz(a = Object.create(("u" > typeof DOMRectReadOnly ? DOMRectReadOnly : Object).prototype), {
        x: n,
        y: r,
        width: i,
        height: o,
        top: r,
        right: n + i,
        bottom: o + r,
        left: n
      }), a);
    oz(this, {
      target: e,
      contentRect: s
    });
  },
  o0 = function () {
    function e(e, t, n) {
      if (this.activeObservations_ = [], this.observations_ = new oL(), "function" != typeof e) throw TypeError("The callback provided as parameter 1 is not a function.");
      this.callback_ = e, this.controller_ = t, this.callbackCtx_ = n;
    }
    return e.prototype.observe = function (e) {
      if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
      if (!("u" < typeof Element) && Element instanceof Object) {
        if (!(e instanceof o$(e).Element)) throw TypeError('parameter 1 is not of type "Element".');
        var t = this.observations_;
        t.has(e) || (t.set(e, new oJ(e)), this.controller_.addObserver(this), this.controller_.refresh());
      }
    }, e.prototype.unobserve = function (e) {
      if (!arguments.length) throw TypeError("1 argument required, but only 0 present.");
      if (!("u" < typeof Element) && Element instanceof Object) {
        if (!(e instanceof o$(e).Element)) throw TypeError('parameter 1 is not of type "Element".');
        var t = this.observations_;
        t.has(e) && (t.delete(e), t.size || this.controller_.removeObserver(this));
      }
    }, e.prototype.disconnect = function () {
      this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this);
    }, e.prototype.gatherActive = function () {
      var e = this;
      this.clearActive(), this.observations_.forEach(function (t) {
        t.isActive() && e.activeObservations_.push(t);
      });
    }, e.prototype.broadcastActive = function () {
      if (this.hasActive()) {
        var e = this.callbackCtx_,
          t = this.activeObservations_.map(function (e) {
            return new oZ(e.target, e.broadcastRect());
          });
        this.callback_.call(e, t, e), this.clearActive();
      }
    }, e.prototype.clearActive = function () {
      this.activeObservations_.splice(0);
    }, e.prototype.hasActive = function () {
      return this.activeObservations_.length > 0;
    }, e;
  }(),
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
var ScrollResizeObserver = void 0 !== oU.ResizeObserver ? oU.ResizeObserver : o2;

export { ScrollResizeObserver, ScrollResizeObserver as LayoutObserver };
