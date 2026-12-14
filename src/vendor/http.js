import { loadModule } from "./runtime";

// 原版请求适配和错误类型，保留超时及错误展示语义。
let j, C, T, R;
var I,
  F,
  L,
  B,
  $ = {};
loadModule.r($), loadModule.d($, {
  hasBrowserEnv: function () {
    return fG;
  },
  hasStandardBrowserEnv: function () {
    return fY;
  },
  hasStandardBrowserWebWorkerEnv: function () {
    return fQ;
  },
  navigator: function () {
    return fK;
  },
  origin: function () {
    return fX;
  }
});
function emptyCallback() {}
function cU(e, t) {
  return function () {
    return e.apply(t, arguments);
  };
}
loadModule(6721), loadModule(8631), loadModule(1879), loadModule(1137), loadModule(7041), loadModule(8036), loadModule(3133), loadModule(341), loadModule(5160), loadModule(9530);
let {
    toString: toString
  } = Object.prototype,
  {
    getPrototypeOf: getPrototypeOf
  } = Object,
  {
    iterator: iterator,
    toStringTag: toStringTag
  } = Symbol,
  cz = (e => {
    let {
      hasOwnProperty: hasOwnProperty
    } = e;
    return (e, n) => hasOwnProperty.call(e, n);
  })(Object.prototype),
  c$ = (e, t) => {
    let n = e,
      r = [];
    for (; null != n && n !== Object.prototype && -1 === r.indexOf(n);) {
      if (r.push(n), cz(n, t)) return !0;
      n = getPrototypeOf(n);
    }
    return !1;
  },
  cG = (j = Object.create(null), e => {
    let t = toString.call(e);
    return j[t] || (j[t] = t.slice(8, -1).toLowerCase());
  }),
  cK = e => (e = e.toLowerCase(), t => cG(t) === e),
  cY = e => t => typeof t === e,
  {
    isArray: isArray
  } = Array,
  cX = cY("undefined");
function cJ(e) {
  return null !== e && !cX(e) && null !== e.constructor && !cX(e.constructor) && c1(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
let cZ = cK("ArrayBuffer"),
  c0 = cY("string"),
  c1 = cY("function"),
  c2 = cY("number"),
  c5 = e => null !== e && "object" == typeof e,
  c3 = e => {
    if (!c5(e)) return !1;
    let t = getPrototypeOf(e);
    return (null === t || t === Object.prototype || null === getPrototypeOf(t)) && !c$(e, toStringTag) && !c$(e, iterator);
  },
  c4 = cK("Date"),
  c6 = cK("File"),
  c8 = cK("Blob"),
  c9 = cK("FileList"),
  c7 = "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : "u" > typeof window ? window : void 0 !== loadModule.g ? loadModule.g : {},
  fe = void 0 !== c7.FormData ? c7.FormData : void 0,
  ft = cK("URLSearchParams"),
  [fn, fr, fi, fo] = ["ReadableStream", "Request", "Response", "Headers"].map(cK);
function fa(e, t) {
  let n,
    r,
    {
      allOwnKeys: i = !1
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
  if (null != e) if ("object" != typeof e && (e = [e]), isArray(e)) for (n = 0, r = e.length; n < r; n++) t.call(null, e[n], n, e);else {
    let r;
    if (cJ(e)) return;
    let o = i ? Object.getOwnPropertyNames(e) : Object.keys(e),
      a = o.length;
    for (n = 0; n < a; n++) r = o[n], t.call(null, e[r], r, e);
  }
}
function fs(e, t) {
  let n;
  if (cJ(e)) return null;
  t = t.toLowerCase();
  let r = Object.keys(e),
    i = r.length;
  for (; i-- > 0;) if (t === (n = r[i]).toLowerCase()) return n;
  return null;
}
let fu = "u" > typeof globalThis ? globalThis : "u" > typeof self ? self : "u" > typeof window ? window : loadModule.g,
  fl = e => !cX(e) && e !== fu,
  fc = (C = "u" > typeof Uint8Array && getPrototypeOf(Uint8Array), e => C && e instanceof C),
  ff = cK("HTMLFormElement"),
  {
    propertyIsEnumerable: propertyIsEnumerable
  } = Object.prototype,
  fh = cK("RegExp"),
  fp = (e, t) => {
    let n = Object.getOwnPropertyDescriptors(e),
      r = {};
    fa(n, (n, i) => {
      let o;
      !1 !== (o = t(n, i, e)) && (r[i] = o || n);
    }), Object.defineProperties(e, r);
  },
  fg = cK("AsyncFunction"),
  fm = (I = "function" == typeof setImmediate, F = c1(fu.postMessage), I ? setImmediate : F ? (L = "axios@".concat(Math.random()), B = [], fu.addEventListener("message", e => {
    let {
      source: source,
      data: data
    } = e;
    source === fu && data === L && B.length && B.shift()();
  }, !1), e => {
    B.push(e), fu.postMessage(L, "*");
  }) : e => setTimeout(e)),
  fv = "u" > typeof queueMicrotask ? queueMicrotask.bind(fu) : "u" > typeof process && process.nextTick || fm,
  fy = e => null != e && c1(e[iterator]);
var fb = {
  isArray: isArray,
  isArrayBuffer: cZ,
  isBuffer: cJ,
  isFormData: e => {
    if (!e) return !1;
    if (fe && e instanceof fe) return !0;
    let t = getPrototypeOf(e);
    if (!t || t === Object.prototype || !c1(e.append)) return !1;
    let n = cG(e);
    return "formdata" === n || "object" === n && c1(e.toString) && "[object FormData]" === e.toString();
  },
  isArrayBufferView: function (e) {
    return "u" > typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && cZ(e.buffer);
  },
  isString: c0,
  isNumber: c2,
  isBoolean: e => !0 === e || !1 === e,
  isObject: c5,
  isPlainObject: c3,
  isEmptyObject: e => {
    if (!c5(e) || cJ(e)) return !1;
    try {
      return 0 === Object.keys(e).length && Object.getPrototypeOf(e) === Object.prototype;
    } catch (e) {
      return !1;
    }
  },
  isReadableStream: fn,
  isRequest: fr,
  isResponse: fi,
  isHeaders: fo,
  isUndefined: cX,
  isDate: c4,
  isFile: c6,
  isReactNativeBlob: e => !!(e && void 0 !== e.uri),
  isReactNative: e => e && void 0 !== e.getParts,
  isBlob: c8,
  isRegExp: fh,
  isFunction: c1,
  isStream: e => c5(e) && c1(e.pipe),
  isURLSearchParams: ft,
  isTypedArray: fc,
  isFileList: c9,
  forEach: fa,
  merge: function e() {
    for (var t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    let {
        caseless: caseless,
        skipUndefined: skipUndefined
      } = fl(this) && this || {},
      a = {},
      s = (t, n) => {
        if ("__proto__" === n || "constructor" === n || "prototype" === n) return;
        let r = caseless && "string" == typeof n && fs(a, n) || n,
          s = cz(a, r) ? a[r] : void 0;
        c3(s) && c3(t) ? a[r] = e(s, t) : c3(t) ? a[r] = e({}, t) : isArray(t) ? a[r] = t.slice() : skipUndefined && cX(t) || (a[r] = t);
      };
    for (let e = 0, t = n.length; e < t; e++) {
      let t = n[e];
      if (!t || cJ(t) || (fa(t, s), "object" != typeof t || isArray(t))) continue;
      let r = Object.getOwnPropertySymbols(t);
      for (let e = 0; e < r.length; e++) {
        let n = r[e];
        propertyIsEnumerable.call(t, n) && s(t[n], n);
      }
    }
    return a;
  },
  extend: function (e, t, n) {
    let {
      allOwnKeys: allOwnKeys
    } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
    return fa(t, (t, r) => {
      n && c1(t) ? Object.defineProperty(e, r, {
        __proto__: null,
        value: cU(t, n),
        writable: !0,
        enumerable: !0,
        configurable: !0
      }) : Object.defineProperty(e, r, {
        __proto__: null,
        value: t,
        writable: !0,
        enumerable: !0,
        configurable: !0
      });
    }, {
      allOwnKeys: allOwnKeys
    }), e;
  },
  trim: e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
  stripBOM: e => (65279 === e.charCodeAt(0) && (e = e.slice(1)), e),
  inherits: (e, t, n, r) => {
    e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
      __proto__: null,
      value: e,
      writable: !0,
      enumerable: !1,
      configurable: !0
    }), Object.defineProperty(e, "super", {
      __proto__: null,
      value: t.prototype
    }), n && Object.assign(e.prototype, n);
  },
  toFlatObject: (e, t, n, r) => {
    let i,
      o,
      a,
      s = {};
    if (t = t || {}, null == e) return t;
    do {
      for (o = (i = Object.getOwnPropertyNames(e)).length; o-- > 0;) a = i[o], (!r || r(a, e, t)) && !s[a] && (t[a] = e[a], s[a] = !0);
      e = !1 !== n && getPrototypeOf(e);
    } while (e && (!n || n(e, t)) && e !== Object.prototype);
    return t;
  },
  kindOf: cG,
  kindOfTest: cK,
  endsWith: (e, t, n) => {
    e = String(e), (void 0 === n || n > e.length) && (n = e.length), n -= t.length;
    let r = e.indexOf(t, n);
    return -1 !== r && r === n;
  },
  toArray: e => {
    if (!e) return null;
    if (isArray(e)) return e;
    let t = e.length;
    if (!c2(t)) return null;
    let n = Array(t);
    for (; t-- > 0;) n[t] = e[t];
    return n;
  },
  forEachEntry: (e, t) => {
    let n,
      r = (e && e[iterator]).call(e);
    for (; (n = r.next()) && !n.done;) {
      let r = n.value;
      t.call(e, r[0], r[1]);
    }
  },
  matchAll: (e, t) => {
    let n,
      r = [];
    for (; null !== (n = e.exec(t));) r.push(n);
    return r;
  },
  isHTMLForm: ff,
  hasOwnProperty: cz,
  hasOwnProp: cz,
  hasOwnInPrototypeChain: c$,
  getSafeProp: (e, t) => null != e && c$(e, t) ? e[t] : void 0,
  reduceDescriptors: fp,
  freezeMethods: e => {
    fp(e, (t, n) => {
      if (c1(e) && ["arguments", "caller", "callee"].includes(n)) return !1;
      if (c1(e[n])) {
        if (t.enumerable = !1, "writable" in t) {
          t.writable = !1;
          return;
        }
        t.set || (t.set = () => {
          throw Error("Can not rewrite read-only method '" + n + "'");
        });
      }
    });
  },
  toObjectSet: (e, t) => {
    let n = {};
    return (isArray(e) ? e : String(e).split(t)).forEach(e => {
      n[e] = !0;
    }), n;
  },
  toCamelCase: e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (e, t, n) {
    return t.toUpperCase() + n;
  }),
  noop: () => {},
  toFiniteNumber: (e, t) => null != e && Number.isFinite(e *= 1) ? e : t,
  findKey: fs,
  global: fu,
  isContextDefined: fl,
  isSpecCompliantForm: function (e) {
    return !!(e && c1(e.append) && "FormData" === e[toStringTag] && e[iterator]);
  },
  toJSONObject: e => {
    let t = new WeakSet(),
      n = e => {
        if (c5(e)) {
          if (t.has(e)) return;
          if (cJ(e)) return e;
          if (!("toJSON" in e)) {
            t.add(e);
            let r = isArray(e) ? [] : {};
            return fa(e, (e, t) => {
              let i = n(e);
              cX(i) || (r[t] = i);
            }), t.delete(e), r;
          }
        }
        return e;
      };
    return n(e);
  },
  isAsyncFn: fg,
  isThenable: e => e && (c5(e) || c1(e)) && c1(e.then) && c1(e.catch),
  setImmediate: fm,
  asap: fv,
  isIterable: fy,
  isSafeIterable: e => null != e && c$(e, iterator) && fy(e)
};
let fw = fb.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"]),
  f_ = RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"),
  fE = RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function fS(e, t) {
  return fb.isArray(e) ? e.map(e => fS(e, t)) : function (e) {
    let t = 0,
      n = e.length;
    for (; t < n;) {
      let n = e.charCodeAt(t);
      if (9 !== n && 32 !== n) break;
      t += 1;
    }
    for (; n > t;) {
      let t = e.charCodeAt(n - 1);
      if (9 !== t && 32 !== t) break;
      n -= 1;
    }
    return 0 === t && n === e.length ? e : e.slice(t, n);
  }(String(e).replace(t, ""));
}
function fx(e) {
  let t = Object.create(null);
  return fb.forEach(e.toJSON(), (e, n) => {
    t[n] = fS(e, fE);
  }), t;
}
let fO = Symbol("internals");
function fP(e) {
  return e && String(e).trim().toLowerCase();
}
function fk(e) {
  return !1 === e || null == e ? e : fb.isArray(e) ? e.map(fk) : fS(String(e), f_);
}
function fA(e, t, n, r, i) {
  if (fb.isFunction(r)) return r.call(this, t, n);
  if (i && (t = n), fb.isString(t)) {
    if (fb.isString(r)) return -1 !== t.indexOf(r);
    if (fb.isRegExp(r)) return r.test(t);
  }
}
class fj {
  set(e, t, n) {
    let r = this;
    function i(e, t, n) {
      let i = fP(t);
      if (!i) return;
      let o = fb.findKey(r, i);
      o && void 0 !== r[o] && !0 !== n && (void 0 !== n || !1 === r[o]) || (r[o || t] = fk(e));
    }
    let o = (e, t) => fb.forEach(e, (e, n) => i(e, n, t));
    if (fb.isPlainObject(e) || e instanceof this.constructor) o(e, t);else {
      let r;
      if (fb.isString(e) && (e = e.trim()) && (r = e, !/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(r.trim()))) {
        var a;
        let n, r, i, s;
        o((s = {}, (a = e) && a.split("\n").forEach(function (e) {
          i = e.indexOf(":"), n = e.substring(0, i).trim().toLowerCase(), r = e.substring(i + 1).trim(), !n || s[n] && fw[n] || ("set-cookie" === n ? s[n] ? s[n].push(r) : s[n] = [r] : s[n] = s[n] ? s[n] + ", " + r : r);
        }), s), t);
      } else if (fb.isObject(e) && fb.isSafeIterable(e)) {
        let n = Object.create(null),
          r,
          i;
        for (let t of e) {
          if (!fb.isArray(t)) throw TypeError("Object iterator must return a key-value pair");
          i = t[0], fb.hasOwnProp(n, i) ? (r = n[i], n[i] = fb.isArray(r) ? [...r, t[1]] : [r, t[1]]) : n[i] = t[1];
        }
        o(n, t);
      } else null != e && i(t, e, n);
    }
    return this;
  }
  get(e, t) {
    if (e = fP(e)) {
      let n = fb.findKey(this, e);
      if (n) {
        let e = this[n];
        if (!t) return e;
        if (!0 === t) {
          let t,
            n = Object.create(null),
            r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
          for (; t = r.exec(e);) n[t[1]] = t[2];
          return n;
        }
        if (fb.isFunction(t)) return t.call(this, e, n);
        if (fb.isRegExp(t)) return t.exec(e);
        throw TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(e, t) {
    if (e = fP(e)) {
      let n = fb.findKey(this, e);
      return !!(n && void 0 !== this[n] && (!t || fA(this, this[n], n, t)));
    }
    return !1;
  }
  delete(e, t) {
    let n = this,
      r = !1;
    function i(e) {
      if (e = fP(e)) {
        let i = fb.findKey(n, e);
        i && (!t || fA(n, n[i], i, t)) && (delete n[i], r = !0);
      }
    }
    return fb.isArray(e) ? e.forEach(i) : i(e), r;
  }
  clear(e) {
    let t = Object.keys(this),
      n = t.length,
      r = !1;
    for (; n--;) {
      let i = t[n];
      (!e || fA(this, this[i], i, e, !0)) && (delete this[i], r = !0);
    }
    return r;
  }
  normalize(e) {
    let t = this,
      n = {};
    return fb.forEach(this, (r, i) => {
      let o = fb.findKey(n, i);
      if (o) {
        t[o] = fk(r), delete t[i];
        return;
      }
      let a = e ? i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n) : String(i).trim();
      a !== i && delete t[i], t[a] = fk(r), n[a] = !0;
    }), this;
  }
  concat() {
    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return this.constructor.concat(this, ...t);
  }
  toJSON(e) {
    let t = Object.create(null);
    return fb.forEach(this, (n, r) => {
      null != n && !1 !== n && (t[r] = e && fb.isArray(n) ? n.join(", ") : n);
    }), t;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(e => {
      let [t, n] = e;
      return t + ": " + n;
    }).join("\n");
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(e) {
    return e instanceof this ? e : new this(e);
  }
  static concat(e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
    let i = new this(e);
    return n.forEach(e => i.set(e)), i;
  }
  static accessor(e) {
    let t = (this[fO] = this[fO] = {
        accessors: {}
      }).accessors,
      n = this.prototype;
    function r(e) {
      let r = fP(e);
      if (!t[r]) {
        let i;
        i = fb.toCamelCase(" " + e), ["get", "set", "has"].forEach(t => {
          Object.defineProperty(n, t + i, {
            __proto__: null,
            value: function (n, r, i) {
              return this[t].call(this, e, n, r, i);
            },
            configurable: !0
          });
        }), t[r] = !0;
      }
    }
    return fb.isArray(e) ? e.forEach(r) : r(e), this;
  }
  constructor(e) {
    e && this.set(e);
  }
}
fj.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]), fb.reduceDescriptors(fj.prototype, (e, t) => {
  let {
      value: value
    } = e,
    r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => value,
    set(e) {
      this[r] = e;
    }
  };
}), fb.freezeMethods(fj);
class fC extends Error {
  static from(e, t, n, r, i, o) {
    let a = new fC(e.message, t || e.code, n, r, i);
    return a.cause = e, a.name = e.name, null != e.status && null == a.status && (a.status = e.status), o && Object.assign(a, o), a;
  }
  toJSON() {
    let e,
      t,
      n,
      r = this.config,
      i = r && fb.hasOwnProp(r, "redact") ? r.redact : void 0,
      o = fb.isArray(i) && i.length > 0 ? (e = new Set(i.map(e => String(e).toLowerCase())), t = [], (n = r => {
        let i;
        if (null === r || "object" != typeof r || fb.isBuffer(r)) return r;
        if (-1 === t.indexOf(r)) {
          if (r instanceof fj && (r = r.toJSON()), t.push(r), fb.isArray(r)) i = [], r.forEach((e, t) => {
            let r = n(e);
            fb.isUndefined(r) || (i[t] = r);
          });else {
            if (!fb.isPlainObject(r) && function (e) {
              if (fb.hasOwnProp(e, "toJSON")) return !0;
              let t = Object.getPrototypeOf(e);
              for (; t && t !== Object.prototype;) {
                if (fb.hasOwnProp(t, "toJSON")) return !0;
                t = Object.getPrototypeOf(t);
              }
              return !1;
            }(r)) return t.pop(), r;
            for (let [t, o] of (i = Object.create(null), Object.entries(r))) {
              let r = e.has(t.toLowerCase()) ? "[REDACTED ****]" : n(o);
              fb.isUndefined(r) || (i[t] = r);
            }
          }
          return t.pop(), i;
        }
      })(r)) : fb.toJSONObject(r);
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: o,
      code: this.code,
      status: this.status
    };
  }
  constructor(e, t, n, r, i) {
    super(e), Object.defineProperty(this, "message", {
      __proto__: null,
      value: e,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, t && (this.code = t), n && (this.config = n), r && (this.request = r), i && (this.response = i, this.status = i.status);
  }
}
fC.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE", fC.ERR_BAD_OPTION = "ERR_BAD_OPTION", fC.ECONNABORTED = "ECONNABORTED", fC.ETIMEDOUT = "ETIMEDOUT", fC.ECONNREFUSED = "ECONNREFUSED", fC.ERR_NETWORK = "ERR_NETWORK", fC.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS", fC.ERR_DEPRECATED = "ERR_DEPRECATED", fC.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE", fC.ERR_BAD_REQUEST = "ERR_BAD_REQUEST", fC.ERR_CANCELED = "ERR_CANCELED", fC.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT", fC.ERR_INVALID_URL = "ERR_INVALID_URL", fC.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
var fT = fC;
function fR(e) {
  return fb.isPlainObject(e) || fb.isArray(e);
}
function fM(e) {
  return fb.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function fD(e, t, n) {
  return e ? e.concat(t).map(function (e, t) {
    return e = fM(e), !n && t ? "[" + e + "]" : e;
  }).join(n ? "." : "") : t;
}
let fN = fb.toFlatObject(fb, {}, null, function (e) {
  return /^is[A-Z]/.test(e);
});
var fI = function (e, t, n) {
  if (!fb.isObject(e)) throw TypeError("target must be an object");
  t = t || new FormData();
  let r = (n = fb.toFlatObject(n, {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    }, !1, function (e, t) {
      return !fb.isUndefined(t[e]);
    })).metaTokens,
    i = n.visitor || h,
    o = n.dots,
    a = n.indexes,
    s = n.Blob || "u" > typeof Blob && Blob,
    u = void 0 === n.maxDepth ? 100 : n.maxDepth,
    l = s && fb.isSpecCompliantForm(t),
    c = [];
  if (!fb.isFunction(i)) throw TypeError("visitor must be a function");
  function f(e) {
    if (null === e) return "";
    if (fb.isDate(e)) return e.toISOString();
    if (fb.isBoolean(e)) return e.toString();
    if (!l && fb.isBlob(e)) throw new fT("Blob is not supported. Use a Buffer instead.");
    return fb.isArrayBuffer(e) || fb.isTypedArray(e) ? l && "function" == typeof Blob ? new Blob([e]) : Buffer.from(e) : e;
  }
  function d(e) {
    if (e > u) throw new fT("Object is too deeply nested (" + e + " levels). Max depth: " + u, fT.ERR_FORM_DATA_DEPTH_EXCEEDED);
  }
  function h(e, n, i) {
    let s = e;
    if (fb.isReactNative(t) && fb.isReactNativeBlob(e)) return t.append(fD(i, n, o), f(e)), !1;
    if (e && !i && "object" == typeof e) if (fb.endsWith(n, "{}")) n = r ? n : n.slice(0, -2), e = function (e) {
      if (u === 1 / 0) return JSON.stringify(e);
      let t = [];
      return JSON.stringify(e, function (e, n) {
        if (!fb.isObject(n)) return n;
        for (; t.length && t[t.length - 1] !== this;) t.pop();
        return t.push(n), d(1 + t.length - 1), n;
      });
    }(e);else {
      var l;
      if (fb.isArray(e) && (l = e, fb.isArray(l) && !l.some(fR)) || (fb.isFileList(e) || fb.endsWith(n, "[]")) && (s = fb.toArray(e))) return n = fM(n), s.forEach(function (e, r) {
        fb.isUndefined(e) || null === e || t.append(!0 === a ? fD([n], r, o) : null === a ? n : n + "[]", f(e));
      }), !1;
    }
    return !!fR(e) || (t.append(fD(i, n, o), f(e)), !1);
  }
  let p = Object.assign(fN, {
    defaultVisitor: h,
    convertValue: f,
    isVisitable: fR
  });
  if (!fb.isObject(e)) throw TypeError("data must be an object");
  return !function e(n, r) {
    let o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    if (!fb.isUndefined(n)) {
      if (d(o), -1 !== c.indexOf(n)) throw Error("Circular reference detected in " + r.join("."));
      c.push(n), fb.forEach(n, function (n, a) {
        !0 === (!(fb.isUndefined(n) || null === n) && i.call(t, n, fb.isString(a) ? a.trim() : a, r, p)) && e(n, r ? r.concat(a) : [a], o + 1);
      }), c.pop();
    }
  }(e), t;
};
function fF(e) {
  let t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function (e) {
    return t[e];
  });
}
function fL(e, t) {
  this._pairs = [], e && fI(e, this, t);
}
let fB = fL.prototype;
function fU(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function fq(e, t, n) {
  let r;
  if (!t) return e;
  let i = fb.isFunction(n) ? {
      serialize: n
    } : n,
    o = fb.getSafeProp(i, "encode") || fU,
    a = fb.getSafeProp(i, "serialize");
  if (r = a ? a(t, i) : fb.isURLSearchParams(t) ? t.toString() : new fL(t, i).toString(o)) {
    let t = e.indexOf("#");
    -1 !== t && (e = e.slice(0, t)), e += (-1 === e.indexOf("?") ? "?" : "&") + r;
  }
  return e;
}
fB.append = function (e, t) {
  this._pairs.push([e, t]);
}, fB.toString = function (e) {
  let t = e ? function (t) {
    return e.call(this, t, fF);
  } : fF;
  return this._pairs.map(function (e) {
    return t(e[0]) + "=" + t(e[1]);
  }, "").join("&");
};
var fW = class {
    use(e, t, n) {
      return this.handlers.push({
        fulfilled: e,
        rejected: t,
        synchronous: !!n && n.synchronous,
        runWhen: n ? n.runWhen : null
      }), this.handlers.length - 1;
    }
    eject(e) {
      this.handlers[e] && (this.handlers[e] = null);
    }
    clear() {
      this.handlers && (this.handlers = []);
    }
    forEach(e) {
      fb.forEach(this.handlers, function (t) {
        null !== t && e(t);
      });
    }
    constructor() {
      this.handlers = [];
    }
  },
  fH = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0,
    advertiseZstdAcceptEncoding: !1,
    validateStatusUndefinedResolves: !0
  },
  fV = "u" > typeof URLSearchParams ? URLSearchParams : fL,
  fz = "u" > typeof FormData ? FormData : null,
  f$ = "u" > typeof Blob ? Blob : null;
let fG = "u" > typeof window && "u" > typeof document,
  fK = "object" == typeof navigator && navigator || void 0,
  fY = fG && (!fK || 0 > ["ReactNative", "NativeScript", "NS"].indexOf(fK.product)),
  fQ = "u" > typeof WorkerGlobalScope && self instanceof WorkerGlobalScope && "function" == typeof self.importScripts,
  fX = fG && window.location.href || "http://localhost";
var fJ = function (e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function (e) {
      return Object.getOwnPropertyDescriptor(n, e).enumerable;
    }))), r.forEach(function (t) {
      var r;
      r = n[t], t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[t] = r;
    });
  }
  return e;
}({}, $, {
  isBrowser: !0,
  classes: {
    URLSearchParams: fV,
    FormData: fz,
    Blob: f$
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
});
function fZ(e) {
  if (e > 100) throw new fT("FormData field is too deeply nested (" + e + " levels). Max depth: 100", fT.ERR_FORM_DATA_DEPTH_EXCEEDED);
}
var f0 = function (e) {
  if (fb.isFormData(e) && fb.isFunction(e.entries)) {
    let t = {};
    return fb.forEachEntry(e, (e, n) => {
      !function e(t, n, r, i) {
        fZ(i);
        let o = t[i++];
        if ("__proto__" === o) return !0;
        let a = Number.isFinite(+o),
          s = i >= t.length;
        return (o = !o && fb.isArray(r) ? r.length : o, s) ? fb.hasOwnProp(r, o) ? r[o] = fb.isArray(r[o]) ? r[o].concat(n) : [r[o], n] : r[o] = n : (fb.hasOwnProp(r, o) && fb.isObject(r[o]) || (r[o] = []), e(t, n, r[o], i) && fb.isArray(r[o]) && (r[o] = function (e) {
          let t,
            n,
            r = {},
            i = Object.keys(e),
            o = i.length;
          for (t = 0; t < o; t++) r[n = i[t]] = e[n];
          return r;
        }(r[o]))), !a;
      }(function (e) {
        let t,
          n = [],
          r = /\w+|\[(\w*)]/g;
        for (; null !== (t = r.exec(e));) fZ(n.length), n.push("[]" === t[0] ? "" : t[1] || t[0]);
        return n;
      }(e), n, t, 0);
    }), t;
  }
  return null;
};
let f1 = (e, t) => null != e && fb.hasOwnProp(e, t) ? e[t] : void 0,
  f2 = {
    transitional: fH,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function (e, t) {
      let n,
        r = t.getContentType() || "",
        i = r.indexOf("application/json") > -1,
        o = fb.isObject(e);
      if (o && fb.isHTMLForm(e) && (e = new FormData(e)), fb.isFormData(e)) return i ? JSON.stringify(f0(e)) : e;
      if (fb.isArrayBuffer(e) || fb.isBuffer(e) || fb.isStream(e) || fb.isFile(e) || fb.isBlob(e) || fb.isReadableStream(e)) return e;
      if (fb.isArrayBufferView(e)) return e.buffer;
      if (fb.isURLSearchParams(e)) return t.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
      if (o) {
        let t = f1(this, "formSerializer");
        if (r.indexOf("application/x-www-form-urlencoded") > -1) return fI(e, new fJ.classes.URLSearchParams(), function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {},
              r = Object.keys(n);
            "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function (e) {
              return Object.getOwnPropertyDescriptor(n, e).enumerable;
            }))), r.forEach(function (t) {
              var r;
              r = n[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
              }) : e[t] = r;
            });
          }
          return e;
        }({
          visitor: function (e, t, n, r) {
            return fJ.isNode && fb.isBuffer(e) ? (this.append(t, e.toString("base64")), !1) : r.defaultVisitor.apply(this, arguments);
          }
        }, t)).toString();
        if ((n = fb.isFileList(e)) || r.indexOf("multipart/form-data") > -1) {
          let r = f1(this, "env"),
            i = r && r.FormData;
          return fI(n ? {
            "files[]": e
          } : e, i && new i(), t);
        }
      }
      if (o || i) {
        t.setContentType("application/json", !1);
        var a = e;
        if (fb.isString(a)) try {
          return (0, JSON.parse)(a), fb.trim(a);
        } catch (e) {
          if ("SyntaxError" !== e.name) throw e;
        }
        return (0, JSON.stringify)(a);
      }
      return e;
    }],
    transformResponse: [function (e) {
      let t = f1(this, "transitional") || f2.transitional,
        n = t && t.forcedJSONParsing,
        r = f1(this, "responseType"),
        i = "json" === r;
      if (fb.isResponse(e) || fb.isReadableStream(e)) return e;
      if (e && fb.isString(e) && (n && !r || i)) {
        let n = t && t.silentJSONParsing;
        try {
          return JSON.parse(e, f1(this, "parseReviver"));
        } catch (e) {
          if (!n && i) {
            if ("SyntaxError" === e.name) throw fT.from(e, fT.ERR_BAD_RESPONSE, this, null, f1(this, "response"));
            throw e;
          }
        }
      }
      return e;
    }],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
      FormData: fJ.classes.FormData,
      Blob: fJ.classes.Blob
    },
    validateStatus: function (e) {
      return e >= 200 && e < 300;
    },
    headers: {
      common: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": void 0
      }
    }
  };
function f5(e, t) {
  let n = this || f2,
    r = t || n,
    i = fj.from(r.headers),
    o = r.data;
  return fb.forEach(e, function (e) {
    o = e.call(n, o, i.normalize(), t ? t.status : void 0);
  }), i.normalize(), o;
}
function f3(e) {
  return !!(e && e.__CANCEL__);
}
fb.forEach(["delete", "get", "head", "post", "put", "patch", "query"], e => {
  f2.headers[e] = {};
});
var f4 = class extends fT {
  constructor(e, t, n) {
    super(null == e ? "canceled" : e, fT.ERR_CANCELED, t, n), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function f6(e, t, n) {
  let r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(new fT("Request failed with status code " + n.status, n.status >= 400 && n.status < 500 ? fT.ERR_BAD_REQUEST : fT.ERR_BAD_RESPONSE, n.config, n.request, n));
}
var f8 = function (e, t) {
    let n,
      r = Array(e = e || 10),
      i = Array(e),
      o = 0,
      a = 0;
    return t = void 0 !== t ? t : 1e3, function (s) {
      let u = Date.now(),
        l = i[a];
      n || (n = u), r[o] = s, i[o] = u;
      let c = a,
        f = 0;
      for (; c !== o;) f += r[c++], c %= e;
      if ((o = (o + 1) % e) === a && (a = (a + 1) % e), u - n < t) return;
      let d = l && u - l;
      return d ? Math.round(1e3 * f / d) : void 0;
    };
  },
  f9 = function (e, t) {
    let n,
      r,
      i = 0,
      o = 1e3 / t,
      a = function (t) {
        let o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        i = o, n = null, r && (clearTimeout(r), r = null), e(...t);
      };
    return [function () {
      for (var e = arguments.length, t = Array(e), s = 0; s < e; s++) t[s] = arguments[s];
      let u = Date.now(),
        l = u - i;
      l >= o ? a(t, u) : (n = t, r || (r = setTimeout(() => {
        r = null, a(n);
      }, o - l)));
    }, () => n && a(n)];
  };
let f7 = function (e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
      r = 0,
      i = f8(50, 250);
    return f9(n => {
      if (!n || "number" != typeof n.loaded) return;
      let o = n.loaded,
        a = n.lengthComputable ? n.total : void 0,
        s = null != a ? Math.min(o, a) : o,
        u = Math.max(0, s - r),
        l = i(u);
      r = Math.max(r, s), e({
        loaded: s,
        total: a,
        progress: a ? s / a : void 0,
        bytes: u,
        rate: l || void 0,
        estimated: l && a ? (a - s) / l : void 0,
        event: n,
        lengthComputable: null != a,
        [t ? "download" : "upload"]: !0
      });
    }, n);
  },
  de = (e, t) => {
    let n = null != e;
    return [r => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }), t[1]];
  },
  dt = e => function () {
    for (var t = arguments.length, n = Array(t), r = 0; r < t; r++) n[r] = arguments[r];
    return fb.asap(() => e(...n));
  };
loadModule(8528), loadModule(8200);
var dn = fJ.hasStandardBrowserEnv ? (T = new URL(fJ.origin), R = fJ.navigator && /(msie|trident)/i.test(fJ.navigator.userAgent), e => (e = new URL(e, fJ.origin), T.protocol === e.protocol && T.host === e.host && (R || T.port === e.port))) : () => !0,
  dr = fJ.hasStandardBrowserEnv ? {
    write(e, t, n, r, i, o, a) {
      if ("u" < typeof document) return;
      let s = ["".concat(e, "=").concat(encodeURIComponent(t))];
      fb.isNumber(n) && s.push("expires=".concat(new Date(n).toUTCString())), fb.isString(r) && s.push("path=".concat(r)), fb.isString(i) && s.push("domain=".concat(i)), !0 === o && s.push("secure"), fb.isString(a) && s.push("SameSite=".concat(a)), document.cookie = s.join("; ");
    },
    read(e) {
      if ("u" < typeof document) return null;
      let t = document.cookie.split(";");
      for (let n = 0; n < t.length; n++) {
        let r = t[n].replace(/^\s+/, ""),
          i = r.indexOf("=");
        if (-1 !== i && r.slice(0, i) === e) return decodeURIComponent(r.slice(i + 1));
      }
      return null;
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
    }
  } : {
    write() {},
    read: () => null,
    remove() {}
  };
let di = /^https?:(?!\/\/)/i,
  da = /[\t\n\r]/g;
function ds(e, t) {
  if ("string" == typeof e && di.test(function (e) {
    let t = 0;
    for (; t < e.length && 32 >= e.charCodeAt(t);) t++;
    return e.slice(t);
  }(e).replace(da, ""))) throw new fT('Invalid URL: missing "//" after protocol', fT.ERR_INVALID_URL, t);
}
function du(e, t, n, r) {
  ds(t, r);
  let i = !("string" == typeof t && /^([a-z][a-z\d+\-.]*:)?\/\//i.test(t));
  return e && (i || !1 === n) ? (ds(e, r), t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e) : t;
}
function dl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function (e) {
      return Object.getOwnPropertyDescriptor(n, e).enumerable;
    }))), r.forEach(function (t) {
      var r;
      r = n[t], t in e ? Object.defineProperty(e, t, {
        value: r,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[t] = r;
    });
  }
  return e;
}
let dc = e => e instanceof fj ? dl({}, e) : e;
function df(e, t) {
  t = t || {};
  let n = Object.create(null);
  function r(e, t, n, r) {
    return fb.isPlainObject(e) && fb.isPlainObject(t) ? fb.merge.call({
      caseless: r
    }, e, t) : fb.isPlainObject(t) ? fb.merge({}, t) : fb.isArray(t) ? t.slice() : t;
  }
  function i(e, t, n, i) {
    return fb.isUndefined(t) ? fb.isUndefined(e) ? void 0 : r(void 0, e, n, i) : r(e, t, n, i);
  }
  function o(e, t) {
    if (!fb.isUndefined(t)) return r(void 0, t);
  }
  function a(e, t) {
    return fb.isUndefined(t) ? fb.isUndefined(e) ? void 0 : r(void 0, e) : r(void 0, t);
  }
  function s(n, i, o) {
    return fb.hasOwnProp(t, o) ? r(n, i) : fb.hasOwnProp(e, o) ? r(void 0, n) : void 0;
  }
  Object.defineProperty(n, "hasOwnProperty", {
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: !1,
    writable: !0,
    configurable: !0
  });
  let u = {
    url: o,
    method: o,
    data: o,
    baseURL: a,
    transformRequest: a,
    transformResponse: a,
    paramsSerializer: a,
    timeout: a,
    timeoutMessage: a,
    withCredentials: a,
    withXSRFToken: a,
    adapter: a,
    responseType: a,
    xsrfCookieName: a,
    xsrfHeaderName: a,
    onUploadProgress: a,
    onDownloadProgress: a,
    decompress: a,
    maxContentLength: a,
    maxBodyLength: a,
    beforeRedirect: a,
    transport: a,
    httpAgent: a,
    httpsAgent: a,
    cancelToken: a,
    socketPath: a,
    allowedSocketPaths: a,
    responseEncoding: a,
    validateStatus: s,
    headers: (e, t, n) => i(dc(e), dc(t), n, !0)
  };
  return fb.forEach(Object.keys(dl({}, e, t)), function (r) {
    if ("__proto__" === r || "constructor" === r || "prototype" === r) return;
    let o = fb.hasOwnProp(u, r) ? u[r] : i,
      a = o(fb.hasOwnProp(e, r) ? e[r] : void 0, fb.hasOwnProp(t, r) ? t[r] : void 0, r);
    fb.isUndefined(a) && o !== s || (n[r] = a);
  }), fb.hasOwnProp(t, "validateStatus") && fb.isUndefined(t.validateStatus) && !1 === function (n) {
    let r = fb.hasOwnProp(t, "transitional") ? t.transitional : void 0;
    if (!fb.isUndefined(r)) {
      if (!fb.isPlainObject(r)) return;else if (fb.hasOwnProp(r, n)) return r[n];
    }
    let i = fb.hasOwnProp(e, "transitional") ? e.transitional : void 0;
    if (fb.isPlainObject(i) && fb.hasOwnProp(i, n)) return i[n];
  }("validateStatusUndefinedResolves") && (fb.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
let dd = ["content-type", "content-length"];
var dh = function (e) {
    let t = df({}, e),
      n = e => fb.hasOwnProp(t, e) ? t[e] : void 0,
      r = n("data"),
      i = n("withXSRFToken"),
      o = n("xsrfHeaderName"),
      a = n("xsrfCookieName"),
      s = n("headers"),
      u = n("auth"),
      l = n("baseURL"),
      c = n("allowAbsoluteUrls"),
      f = n("url");
    if (t.headers = s = fj.from(s), t.url = fq(du(l, f, c, t), n("params"), n("paramsSerializer")), u) {
      let e = fb.getSafeProp(u, "username") || "",
        t = fb.getSafeProp(u, "password") || "";
      s.set("Authorization", "Basic " + btoa(e + ":" + (t ? encodeURIComponent(t).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))) : "")));
    }
    if (fb.isFormData(r)) if (fJ.hasStandardBrowserEnv || fJ.hasStandardBrowserWebWorkerEnv || fb.isReactNative(r)) s.setContentType(void 0);else {
      var d, h;
      fb.isFunction(r.getHeaders) && (d = s, h = r.getHeaders(), "content-only" !== n("formDataHeaderPolicy") ? d.set(h) : Object.entries(h).forEach(e => {
        let [t, n] = e;
        dd.includes(t.toLowerCase()) && d.set(t, n);
      }));
    }
    if (fJ.hasStandardBrowserEnv && (fb.isFunction(i) && (i = i(t)), !0 === i || null == i && dn(t.url))) {
      let e = o && a && dr.read(a);
      e && s.set(o, e);
    }
    return t;
  },
  dp = "u" > typeof XMLHttpRequest && function (e) {
    return new Promise(function (t, n) {
      var r;
      let i,
        o,
        a,
        s,
        u,
        l,
        c = dh(e),
        f = c.data,
        d = fj.from(c.headers).normalize(),
        {
          responseType: responseType,
          onUploadProgress: onUploadProgress,
          onDownloadProgress: onDownloadProgress
        } = c;
      function m() {
        s && s(), u && u(), c.cancelToken && c.cancelToken.unsubscribe(i), c.signal && c.signal.removeEventListener("abort", i);
      }
      let v = new XMLHttpRequest();
      function y() {
        if (!v) return;
        let r = fj.from("getAllResponseHeaders" in v && v.getAllResponseHeaders());
        f6(function (e) {
          t(e), m();
        }, function (e) {
          n(e), m();
        }, {
          data: responseType && "text" !== responseType && "json" !== responseType ? v.response : v.responseText,
          status: v.status,
          statusText: v.statusText,
          headers: r,
          config: e,
          request: v
        }), v = null;
      }
      v.open(c.method.toUpperCase(), c.url, !0), v.timeout = c.timeout, "onloadend" in v ? v.onloadend = y : v.onreadystatechange = function () {
        !v || 4 !== v.readyState || (0 !== v.status || v.responseURL && v.responseURL.startsWith("file:")) && setTimeout(y);
      }, v.onabort = function () {
        v && (n(new fT("Request aborted", fT.ECONNABORTED, e, v)), m(), v = null);
      }, v.onerror = function (t) {
        let r = new fT(t && t.message ? t.message : "Network Error", fT.ERR_NETWORK, e, v);
        r.event = t || null, n(r), m(), v = null;
      }, v.ontimeout = function () {
        let t = c.timeout ? "timeout of " + c.timeout + "ms exceeded" : "timeout exceeded",
          r = c.transitional || fH;
        c.timeoutErrorMessage && (t = c.timeoutErrorMessage), n(new fT(t, r.clarifyTimeoutError ? fT.ETIMEDOUT : fT.ECONNABORTED, e, v)), m(), v = null;
      }, void 0 === f && d.setContentType(null), "setRequestHeader" in v && fb.forEach(fx(d), function (e, t) {
        v.setRequestHeader(t, e);
      }), fb.isUndefined(c.withCredentials) || (v.withCredentials = !!c.withCredentials), responseType && "json" !== responseType && (v.responseType = c.responseType), onDownloadProgress && ([a, u] = f7(onDownloadProgress, !0), v.addEventListener("progress", a)), onUploadProgress && v.upload && ([o, s] = f7(onUploadProgress), v.upload.addEventListener("progress", o), v.upload.addEventListener("loadend", s)), (c.cancelToken || c.signal) && (i = t => {
        v && (n(!t || t.type ? new f4(null, e, v) : t), v.abort(), m(), v = null);
      }, c.cancelToken && c.cancelToken.subscribe(i), c.signal && (c.signal.aborted ? i() : c.signal.addEventListener("abort", i)));
      let b = (r = c.url, (l = /^([-+\w]{1,25}):(?:\/\/)?/.exec(r)) && l[1] || "");
      b && !fJ.protocols.includes(b) ? n(new fT("Unsupported protocol " + b + ":", fT.ERR_BAD_REQUEST, e)) : v.send(f || null);
    });
  };
loadModule(396);
let dg = function* (e, t) {
    let n,
      r = e.byteLength;
    if (!t || r < t) return void (yield e);
    let i = 0;
    for (; i < r;) n = i + t, yield e.slice(i, n), i = n;
  },
  dm = async function* (e, t) {
    for await (let n of dv(e)) yield* dg(n, t);
  },
  dv = async function* (e) {
    if (e[Symbol.asyncIterator]) return void (yield* e);
    let t = e.getReader();
    try {
      for (;;) {
        let {
          done: done,
          value: value
        } = await t.read();
        if (done) break;
        yield value;
      }
    } finally {
      await t.cancel();
    }
  },
  dy = (e, t, n, r) => {
    let i,
      o = dm(e, t),
      a = 0,
      s = e => {
        !i && (i = !0, r && r(e));
      };
    return new ReadableStream({
      async pull(e) {
        try {
          let {
            done: done,
            value: value
          } = await o.next();
          if (done) {
            s(), e.close();
            return;
          }
          let i = value.byteLength;
          if (n) {
            let e = a += i;
            n(e);
          }
          e.enqueue(new Uint8Array(value));
        } catch (e) {
          throw s(e), e;
        }
      },
      cancel: e => (s(e), o.return())
    }, {
      highWaterMark: 2
    });
  },
  db = e => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102,
  dw = (e, t, n) => t + 2 < n && db(e.charCodeAt(t + 1)) && db(e.charCodeAt(t + 2)),
  {
    isFunction: isFunction
  } = fb,
  dE = e => {
    if (!fb.isString(e)) return e;
    try {
      return decodeURIComponent(e);
    } catch (t) {
      return e;
    }
  },
  dS = function (e) {
    for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
    try {
      return !!e(...n);
    } catch (e) {
      return !1;
    }
  },
  dx = e => {
    let t,
      n = void 0 !== fb.global && null !== fb.global ? fb.global : globalThis,
      {
        ReadableStream: r,
        TextEncoder: i
      } = n,
      {
        fetch: o,
        Request: a,
        Response: s
      } = e = fb.merge.call({
        skipUndefined: !0
      }, {
        Request: n.Request,
        Response: n.Response
      }, e),
      u = o ? isFunction(o) : "function" == typeof fetch,
      l = isFunction(a),
      c = isFunction(s);
    if (!u) return !1;
    let f = u && isFunction(r),
      d = u && ("function" == typeof i ? (t = new i(), e => t.encode(e)) : async e => new Uint8Array(await new a(e).arrayBuffer())),
      h = l && f && dS(() => {
        let e = !1,
          t = new a(fJ.origin, {
            body: new r(),
            method: "POST",
            get duplex() {
              return e = !0, "half";
            }
          }),
          n = t.headers.has("Content-Type");
        return null != t.body && t.body.cancel(), e && !n;
      }),
      p = c && f && dS(() => fb.isReadableStream(new s("").body)),
      g = {
        stream: p && (e => e.body)
      };
    u && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(e => {
      g[e] || (g[e] = (t, n) => {
        let r = t && t[e];
        if (r) return r.call(t);
        throw new fT("Response type '".concat(e, "' is not supported"), fT.ERR_NOT_SUPPORT, n);
      });
    });
    let m = async e => {
        if (null == e) return 0;
        if (fb.isBlob(e)) return e.size;
        if (fb.isSpecCompliantForm(e)) {
          let t = new a(fJ.origin, {
            method: "POST",
            body: e
          });
          return (await t.arrayBuffer()).byteLength;
        }
        return fb.isArrayBufferView(e) || fb.isArrayBuffer(e) ? e.byteLength : (fb.isURLSearchParams(e) && (e += ""), fb.isString(e)) ? (await d(e)).byteLength : void 0;
      },
      v = async (e, t) => {
        let n = fb.toFiniteNumber(e.getContentLength());
        return null == n ? m(t) : n;
      };
    return async e => {
      let t,
        {
          url: url,
          method: method,
          data: data,
          signal: signal,
          cancelToken: cancelToken,
          timeout: timeout,
          onDownloadProgress: onDownloadProgress,
          onUploadProgress: onUploadProgress,
          responseType: responseType,
          headers: headers,
          withCredentials: S = "same-origin",
          fetchOptions: fetchOptions,
          maxContentLength: maxContentLength,
          maxBodyLength: maxBodyLength
        } = dh(e),
        k = fb.isNumber(maxContentLength) && maxContentLength > -1,
        A = fb.isNumber(maxBodyLength) && maxBodyLength > -1,
        j = o || fetch;
      responseType = responseType ? (responseType + "").toLowerCase() : "text";
      let C = ((e, t) => {
          if (e = e ? e.filter(Boolean) : [], !t && !e.length) return;
          let n = new AbortController(),
            r = !1,
            i = function (e) {
              if (!r) {
                r = !0, a();
                let t = e instanceof Error ? e : this.reason;
                n.abort(t instanceof fT ? t : new f4(t instanceof Error ? t.message : t));
              }
            },
            o = t && setTimeout(() => {
              o = null, i(new fT("timeout of ".concat(t, "ms exceeded"), fT.ETIMEDOUT));
            }, t),
            a = () => {
              e && (o && clearTimeout(o), o = null, e.forEach(e => {
                e.unsubscribe ? e.unsubscribe(i) : e.removeEventListener("abort", i);
              }), e = null);
            };
          e.forEach(e => e.addEventListener("abort", i));
          let {
            signal: s
          } = n;
          return s.unsubscribe = () => fb.asap(a), s;
        })([signal, cancelToken && cancelToken.toAbortSignal()], timeout),
        T = null,
        R = C && C.unsubscribe && (() => {
          C.unsubscribe();
        }),
        M = null,
        D = () => new fT("Request body larger than maxBodyLength limit", fT.ERR_BAD_REQUEST, e, T);
      try {
        var N, I, F;
        let o,
          c,
          d,
          y,
          L = (c = "auth", fb.hasOwnProp(e, c) ? e[c] : void 0);
        if (L) {
          let e = fb.getSafeProp(L, "username") || "",
            t = fb.getSafeProp(L, "password") || "";
          o = {
            username: e,
            password: t
          };
        }
        if (d = (N = url).indexOf("://"), y = N, -1 !== d && (y = y.slice(d + 3)), y.includes("@") || y.includes(":")) {
          let e = new URL(url, fJ.origin);
          if (!o && (e.username || e.password)) {
            let t = dE(e.username),
              n = dE(e.password);
            o = {
              username: t,
              password: n
            };
          }
          (e.username || e.password) && (e.username = "", e.password = "", url = e.href);
        }
        if (o) {
          let e;
          headers.delete("authorization"), headers.set("Authorization", "Basic " + btoa((e = (o.username || "") + ":" + (o.password || ""), encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))))));
        }
        if (k && "string" == typeof url && url.startsWith("data:") && function (e) {
          if (!e || "string" != typeof e || !e.startsWith("data:")) return 0;
          let t = e.indexOf(",");
          if (t < 0) return 0;
          let n = e.slice(5, t),
            r = e.slice(t + 1);
          if (/;base64/i.test(n)) {
            let e = r.length,
              t = r.length;
            for (let n = 0; n < t; n++) if (37 === r.charCodeAt(n) && n + 2 < t) {
              let t = r.charCodeAt(n + 1),
                i = r.charCodeAt(n + 2);
              db(t) && db(i) && (e -= 2, n += 2);
            }
            let n = 0,
              i = t - 1,
              o = e => e >= 2 && 37 === r.charCodeAt(e - 2) && 51 === r.charCodeAt(e - 1) && (68 === r.charCodeAt(e) || 100 === r.charCodeAt(e));
            i >= 0 && (61 === r.charCodeAt(i) ? (n++, i--) : o(i) && (n++, i -= 3)), 1 === n && i >= 0 && (61 === r.charCodeAt(i) ? n++ : o(i) && n++);
            let a = 3 * Math.floor(e / 4) - (n || 0);
            return a > 0 ? a : 0;
          }
          let i = 0;
          for (let e = 0, t = r.length; e < t; e++) {
            let n = r.charCodeAt(e);
            if (37 === n && dw(r, e, t)) i += 1, e += 2;else if (n < 128) i += 1;else if (n < 2048) i += 2;else if (n >= 55296 && n <= 56319 && e + 1 < t) {
              let t = r.charCodeAt(e + 1);
              t >= 56320 && t <= 57343 ? (i += 4, e++) : i += 3;
            } else i += 3;
          }
          return i;
        }(url) > maxContentLength) throw new fT("maxContentLength size of " + maxContentLength + " exceeded", fT.ERR_BAD_RESPONSE, e, T);
        if (A && "get" !== method && "head" !== method) {
          let e = await m(data);
          if ("number" == typeof e && isFinite(e) && (t = e, e > maxBodyLength)) throw D();
        }
        let B = A && (fb.isReadableStream(data) || fb.isStream(data)),
          U = (e, t, n) => dy(e, 65536, e => {
            if (A && e > maxBodyLength) throw M = D();
            t && t(e);
          }, n);
        if (h && "get" !== method && "head" !== method && (onUploadProgress || B)) {
          if (t = null == t ? await v(headers, data) : t, 0 !== t || B) {
            let e,
              r = new a(url, {
                method: "POST",
                body: data,
                duplex: "half"
              });
            if (fb.isFormData(data) && (e = r.headers.get("content-type")) && headers.setContentType(e), r.body) {
              let [e, n] = onUploadProgress && de(t, f7(dt(onUploadProgress))) || [];
              data = U(r.body, e, n);
            }
          }
        } else if (B && !l && f && "get" !== method && "head" !== method) data = U(data);else if (B && l && !h && "get" !== method && "head" !== method) throw new fT("Stream request bodies are not supported by the current fetch implementation", fT.ERR_NOT_SUPPORT, e, T);
        fb.isString(S) || (S = S ? "include" : "omit");
        let q = l && "credentials" in a.prototype;
        if (fb.isFormData(data)) {
          let e = headers.getContentType();
          e && /^multipart\/form-data/i.test(e) && !/boundary=/i.test(e) && headers.delete("content-type");
        }
        headers.set("User-Agent", "axios/1.18.0", !1);
        let W = (I = function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {},
              r = Object.keys(n);
            "function" == typeof Object.getOwnPropertySymbols && (r = r.concat(Object.getOwnPropertySymbols(n).filter(function (e) {
              return Object.getOwnPropertyDescriptor(n, e).enumerable;
            }))), r.forEach(function (t) {
              var r;
              r = n[t], t in e ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0
              }) : e[t] = r;
            });
          }
          return e;
        }({}, fetchOptions), F = {
          signal: C,
          method: method.toUpperCase(),
          headers: fx(headers.normalize()),
          body: data,
          duplex: "half",
          credentials: q ? S : void 0
        }, F = null != F ? F : {}, Object.getOwnPropertyDescriptors ? Object.defineProperties(I, Object.getOwnPropertyDescriptors(F)) : function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        }(Object(F)).forEach(function (e) {
          Object.defineProperty(I, e, Object.getOwnPropertyDescriptor(F, e));
        }), I);
        T = l && new a(url, W);
        let H = await (l ? j(T, fetchOptions) : j(url, W)),
          V = fj.from(H.headers);
        if (k) {
          let t = fb.toFiniteNumber(V.getContentLength());
          if (null != t && t > maxContentLength) throw new fT("maxContentLength size of " + maxContentLength + " exceeded", fT.ERR_BAD_RESPONSE, e, T);
        }
        let z = p && ("stream" === responseType || "response" === responseType);
        if (p && H.body && (onDownloadProgress || k || z && R)) {
          let t = {};
          ["status", "statusText", "headers"].forEach(e => {
            t[e] = H[e];
          });
          let n = fb.toFiniteNumber(V.getContentLength()),
            [r, i] = onDownloadProgress && de(n, f7(dt(onDownloadProgress), !0)) || [];
          H = new s(dy(H.body, 65536, t => {
            if (k && t > maxContentLength) throw new fT("maxContentLength size of " + maxContentLength + " exceeded", fT.ERR_BAD_RESPONSE, e, T);
            r && r(t);
          }, () => {
            i && i(), R && R();
          }), t);
        }
        responseType = responseType || "text";
        let $ = await g[fb.findKey(g, responseType) || "text"](H, e);
        if (k && !p && !z) {
          let t;
          if (null != $ && ("number" == typeof $.byteLength ? t = $.byteLength : "number" == typeof $.size ? t = $.size : "string" == typeof $ && (t = "function" == typeof i ? new i().encode($).byteLength : $.length)), "number" == typeof t && t > maxContentLength) throw new fT("maxContentLength size of " + maxContentLength + " exceeded", fT.ERR_BAD_RESPONSE, e, T);
        }
        return !z && R && R(), await new Promise((t, n) => {
          f6(t, n, {
            data: $,
            headers: fj.from(H.headers),
            status: H.status,
            statusText: H.statusText,
            config: e,
            request: T
          });
        });
      } catch (t) {
        if (R && R(), C && C.aborted && C.reason instanceof fT) {
          let n = C.reason;
          throw n.config = e, T && (n.request = T), t !== n && (n.cause = t), n;
        }
        if (M) throw T && !M.request && (M.request = T), M;
        if (t instanceof fT) throw T && !t.request && (t.request = T), t;
        if (t && "TypeError" === t.name && /Load failed|fetch/i.test(t.message)) throw Object.assign(new fT("Network Error", fT.ERR_NETWORK, e, T, t && t.response), {
          cause: t.cause || t
        });
        throw fT.from(t, t && t.code, e, T, t && t.response);
      }
    };
  },
  dO = new Map(),
  dP = e => {
    let t = e && e.env || {},
      {
        fetch: n,
        Request: r,
        Response: i
      } = t,
      o = [r, i, n],
      a = o.length,
      s,
      u,
      l = dO;
    for (; a--;) s = o[a], void 0 === (u = l.get(s)) && l.set(s, u = a ? new Map() : dx(t)), l = u;
    return u;
  };
dP();
let dk = {
  http: null,
  xhr: dp,
  fetch: {
    get: dP
  }
};
fb.forEach(dk, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", {
        __proto__: null,
        value: t
      });
    } catch (e) {}
    Object.defineProperty(e, "adapterName", {
      __proto__: null,
      value: t
    });
  }
});
let dA = e => "- ".concat(e),
  dj = e => fb.isFunction(e) || null === e || !1 === e;
var dC = function (e, t) {
  let n,
    r,
    {
      length: length
    } = e = fb.isArray(e) ? e : [e],
    o = {};
  for (let a = 0; a < length; a++) {
    let i;
    if (r = n = e[a], !dj(n) && void 0 === (r = dk[(i = String(n)).toLowerCase()])) throw new fT("Unknown adapter '".concat(i, "'"));
    if (r && (fb.isFunction(r) || (r = r.get(t)))) break;
    o[i || "#" + a] = r;
  }
  if (!r) {
    let e = Object.entries(o).map(e => {
      let [t, n] = e;
      return "adapter ".concat(t, " ") + (!1 === n ? "is not supported by the environment" : "is not available in the build");
    });
    throw new fT("There is no suitable adapter to dispatch the request " + (length ? e.length > 1 ? "since :\n" + e.map(dA).join("\n") : " " + dA(e[0]) : "as no adapter specified"), "ERR_NOT_SUPPORT");
  }
  return r;
};
function dT(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new f4(null, e);
}
function dR(e) {
  return dT(e), e.headers = fj.from(e.headers), e.data = f5.call(e, e.transformRequest), -1 !== ["post", "put", "patch"].indexOf(e.method) && e.headers.setContentType("application/x-www-form-urlencoded", !1), dC(e.adapter || f2.adapter, e)(e).then(function (t) {
    dT(e), e.response = t;
    try {
      t.data = f5.call(e, e.transformResponse, t);
    } finally {
      delete e.response;
    }
    return t.headers = fj.from(t.headers), t;
  }, function (t) {
    if (!f3(t) && (dT(e), t && t.response)) {
      e.response = t.response;
      try {
        t.response.data = f5.call(e, e.transformResponse, t.response);
      } finally {
        delete e.response;
      }
      t.response.headers = fj.from(t.response.headers);
    }
    return Promise.reject(t);
  });
}
let dM = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  dM[e] = function (n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
let dD = {};
dM.transitional = function (e, t, n) {
  function r(e, t) {
    return "[Axios v1.18.0] Transitional option '" + e + "'" + t + (n ? ". " + n : "");
  }
  return (n, i, o) => {
    if (!1 === e) throw new fT(r(i, " has been removed" + (t ? " in " + t : "")), fT.ERR_DEPRECATED);
    return t && !dD[i] && (dD[i] = !0, console.warn(r(i, " has been deprecated since v" + t + " and will be removed in the near future"))), !e || e(n, i, o);
  };
}, dM.spelling = function (e) {
  return (t, n) => (console.warn("".concat(n, " is likely a misspelling of ").concat(e)), !0);
};
var dN = function (e, t, n) {
  if ("object" != typeof e) throw new fT("options must be an object", fT.ERR_BAD_OPTION_VALUE);
  let r = Object.keys(e),
    i = r.length;
  for (; i-- > 0;) {
    let o = r[i],
      a = Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0;
    if (a) {
      let t = e[o],
        n = void 0 === t || a(t, o, e);
      if (!0 !== n) throw new fT("option " + o + " must be " + n, fT.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (!0 !== n) throw new fT("Unknown option " + o, fT.ERR_BAD_OPTION);
  }
};
class dI {
  async request(e, t) {
    try {
      return await this._request(e, t);
    } catch (e) {
      if (e instanceof Error) {
        let t = {};
        Error.captureStackTrace ? Error.captureStackTrace(t) : t = Error();
        let n = (() => {
          if (!t.stack) return "";
          let e = t.stack.indexOf("\n");
          return -1 === e ? "" : t.stack.slice(e + 1);
        })();
        try {
          if (e.stack) {
            if (n) {
              let t = n.indexOf("\n"),
                r = -1 === t ? -1 : n.indexOf("\n", t + 1),
                i = -1 === r ? "" : n.slice(r + 1);
              String(e.stack).endsWith(i) || (e.stack += "\n" + n);
            }
          } else e.stack = n;
        } catch (e) {}
      }
      throw e;
    }
  }
  _request(e, t) {
    let n, r;
    "string" == typeof e ? (t = t || {}).url = e : t = e || {};
    let {
      transitional: transitional,
      paramsSerializer: paramsSerializer,
      headers: headers
    } = t = df(this.defaults, t);
    void 0 !== transitional && dN(transitional, {
      silentJSONParsing: dM.transitional(dM.boolean),
      forcedJSONParsing: dM.transitional(dM.boolean),
      clarifyTimeoutError: dM.transitional(dM.boolean),
      legacyInterceptorReqResOrdering: dM.transitional(dM.boolean),
      advertiseZstdAcceptEncoding: dM.transitional(dM.boolean),
      validateStatusUndefinedResolves: dM.transitional(dM.boolean)
    }, !1), null != paramsSerializer && (fb.isFunction(paramsSerializer) ? t.paramsSerializer = {
      serialize: paramsSerializer
    } : dN(paramsSerializer, {
      encode: dM.function,
      serialize: dM.function
    }, !0)), void 0 !== t.allowAbsoluteUrls || (void 0 !== this.defaults.allowAbsoluteUrls ? t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : t.allowAbsoluteUrls = !0), dN(t, {
      baseUrl: dM.spelling("baseURL"),
      withXsrfToken: dM.spelling("withXSRFToken")
    }, !0), t.method = (t.method || this.defaults.method || "get").toLowerCase();
    let s = headers && fb.merge(headers.common, headers[t.method]);
    headers && fb.forEach(["delete", "get", "head", "post", "put", "patch", "query", "common"], e => {
      delete headers[e];
    }), t.headers = fj.concat(s, headers);
    let u = [],
      l = !0;
    this.interceptors.request.forEach(function (e) {
      if ("function" == typeof e.runWhen && !1 === e.runWhen(t)) return;
      l = l && e.synchronous;
      let n = t.transitional || fH;
      n && n.legacyInterceptorReqResOrdering ? u.unshift(e.fulfilled, e.rejected) : u.push(e.fulfilled, e.rejected);
    });
    let c = [];
    this.interceptors.response.forEach(function (e) {
      c.push(e.fulfilled, e.rejected);
    });
    let f = 0;
    if (!l) {
      let e = [dR.bind(this), void 0];
      for (e.unshift(...u), e.push(...c), r = e.length, n = Promise.resolve(t); f < r;) n = n.then(e[f++], e[f++]);
      return n;
    }
    r = u.length;
    let d = t;
    for (; f < r;) {
      let e = u[f++],
        t = u[f++];
      try {
        d = e(d);
      } catch (e) {
        t.call(this, e);
        break;
      }
    }
    try {
      n = dR.call(this, d);
    } catch (e) {
      return Promise.reject(e);
    }
    for (f = 0, r = c.length; f < r;) n = n.then(c[f++], c[f++]);
    return n;
  }
  getUri(e) {
    return fq(du((e = df(this.defaults, e)).baseURL, e.url, e.allowAbsoluteUrls, e), e.params, e.paramsSerializer);
  }
  constructor(e) {
    this.defaults = e || {}, this.interceptors = {
      request: new fW(),
      response: new fW()
    };
  }
}
fb.forEach(["delete", "get", "head", "options"], function (e) {
  dI.prototype[e] = function (t, n) {
    return this.request(df(n || {}, {
      method: e,
      url: t,
      data: n && fb.hasOwnProp(n, "data") ? n.data : void 0
    }));
  };
}), fb.forEach(["post", "put", "patch", "query"], function (e) {
  function t(t) {
    return function (n, r, i) {
      return this.request(df(i || {}, {
        method: e,
        headers: t ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: n,
        data: r
      }));
    };
  }
  dI.prototype[e] = t(), "query" !== e && (dI.prototype[e + "Form"] = t(!0));
});
class dF {
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(e) {
    this.reason ? e(this.reason) : this._listeners ? this._listeners.push(e) : this._listeners = [e];
  }
  unsubscribe(e) {
    if (!this._listeners) return;
    let t = this._listeners.indexOf(e);
    -1 !== t && this._listeners.splice(t, 1);
  }
  toAbortSignal() {
    let e = new AbortController(),
      t = t => {
        e.abort(t);
      };
    return this.subscribe(t), e.signal.unsubscribe = () => this.unsubscribe(t), e.signal;
  }
  static source() {
    let e;
    return {
      token: new dF(function (t) {
        e = t;
      }),
      cancel: e
    };
  }
  constructor(e) {
    let t;
    if ("function" != typeof e) throw TypeError("executor must be a function.");
    this.promise = new Promise(function (e) {
      t = e;
    });
    const n = this;
    this.promise.then(e => {
      if (!n._listeners) return;
      let t = n._listeners.length;
      for (; t-- > 0;) n._listeners[t](e);
      n._listeners = null;
    }), this.promise.then = e => {
      let t,
        r = new Promise(e => {
          n.subscribe(e), t = e;
        }).then(e);
      return r.cancel = function () {
        n.unsubscribe(t);
      }, r;
    }, e(function (e, r, i) {
      n.reason || (n.reason = new f4(e, r, i), t(n.reason));
    });
  }
}
let dL = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(dL).forEach(e => {
  let [t, n] = e;
  dL[n] = t;
});
let httpClient = function e(t) {
  let n = new dI(t),
    r = cU(dI.prototype.request, n);
  return fb.extend(r, dI.prototype, n, {
    allOwnKeys: !0
  }), fb.extend(r, n, null, {
    allOwnKeys: !0
  }), r.create = function (n) {
    return e(df(t, n));
  }, r;
}(f2);
httpClient.Axios = dI, httpClient.CanceledError = f4, httpClient.CancelToken = dF, httpClient.isCancel = f3, httpClient.VERSION = "1.18.0", httpClient.toFormData = fI, httpClient.AxiosError = fT, httpClient.Cancel = httpClient.CanceledError, httpClient.all = function (e) {
  return Promise.all(e);
}, httpClient.spread = function (e) {
  return function (t) {
    return e.apply(null, t);
  };
}, httpClient.isAxiosError = function (e) {
  return fb.isObject(e) && !0 === e.isAxiosError;
}, httpClient.mergeConfig = df, httpClient.AxiosHeaders = fj, httpClient.formToJSON = e => f0(fb.isHTMLForm(e) ? new FormData(e) : e), httpClient.getAdapter = dC, httpClient.HttpStatusCode = dL, httpClient.default = httpClient, loadModule(143);
let startupDeadline = new class {
  start() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
    this.deadline = e + 3e4;
  }
  finish() {
    this.deadline = null;
  }
  remaining() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
    return null === this.deadline ? 3e4 : Math.max(0, this.deadline - e);
  }
  requestTimeout() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 5e3,
      t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
    return null === this.deadline ? e : Math.max(1, this.remaining(t));
  }
  constructor() {
    !function (e, t) {
      t in e ? Object.defineProperty(e, t, {
        value: null,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[t] = null;
    }(this, "deadline");
  }
}();
function dq(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
class ChannelError extends Error {
  constructor(e, t) {
    super(e), dq(this, "code", void 0), dq(this, "status", void 0), dq(this, "cause", void 0), this.name = "ApiError", this.code = t.code, this.status = t.status, this.cause = t.cause;
  }
}

export { ChannelError, emptyCallback, httpClient, startupDeadline };
