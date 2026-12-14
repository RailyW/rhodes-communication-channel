import { loadModule } from "./runtime";

// 原版异常记录与错误边界依赖。保持 SDK 初始化时序。
let e, t, n, r, i, o, a, u, l, c, f, d, h, p, g, m, v, y, b, oC, oM, oD, oT;
loadModule(4807);
loadModule(3801);
function K(e) {
  return e && e.Math == Math ? e : void 0;
}
loadModule(7430), loadModule(8259);
let Y = "object" == typeof globalThis && K(globalThis) || "object" == typeof window && K(window) || "object" == typeof self && K(self) || "object" == typeof loadModule.g && K(loadModule.g) || function () {
  return this;
}() || {};
function Q(e, t, n) {
  let r = n || Y,
    i = r.__SENTRY__ = r.__SENTRY__ || {};
  return i[e] || (i[e] = t());
}
let X = "production",
  J = Object.prototype.toString;
function isErrorLike(e) {
  switch (J.call(e)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
      return !0;
    default:
      return ec(e, Error);
  }
}
function ee(e, t) {
  return J.call(e) === `[object ${t}]`;
}
function et(e) {
  return ee(e, "ErrorEvent");
}
function en(e) {
  return ee(e, "DOMError");
}
function er(e) {
  return ee(e, "String");
}
function ei(e) {
  return "object" == typeof e && null !== e && "__sentry_template_string__" in e && "__sentry_template_values__" in e;
}
function eo(e) {
  return null === e || ei(e) || "object" != typeof e && "function" != typeof e;
}
function ea(e) {
  return ee(e, "Object");
}
function es(e) {
  return "u" > typeof Event && ec(e, Event);
}
function eu(e) {
  return !!(e && e.then && "function" == typeof e.then);
}
function el(e) {
  return "number" == typeof e && e != e;
}
function ec(e, t) {
  try {
    return e instanceof t;
  } catch (e) {
    return !1;
  }
}
function ef(e) {
  return !!("object" == typeof e && null !== e && (e.__isVue || e._isVue));
}
function ed(e, t = {}) {
  if (!e) return "<unknown>";
  try {
    let n,
      r = e,
      i = [],
      o = 0,
      a = 0,
      s = Array.isArray(t) ? t : t.keyAttrs,
      u = !Array.isArray(t) && t.maxStringLength || 80;
    for (; r && o++ < 5 && (n = function (e, t) {
      let n,
        r,
        i,
        o,
        a,
        s = [];
      if (!e || !e.tagName) return "";
      if (Y.HTMLElement && e instanceof HTMLElement && e.dataset && e.dataset.sentryComponent) return e.dataset.sentryComponent;
      s.push(e.tagName.toLowerCase());
      let u = t && t.length ? t.filter(t => e.getAttribute(t)).map(t => [t, e.getAttribute(t)]) : null;
      if (u && u.length) u.forEach(e => {
        s.push(`[${e[0]}="${e[1]}"]`);
      });else if (e.id && s.push(`#${e.id}`), (n = e.className) && er(n)) for (a = 0, r = n.split(/\s+/); a < r.length; a++) s.push(`.${r[a]}`);
      let l = ["aria-label", "type", "name", "title", "alt"];
      for (a = 0; a < l.length; a++) i = l[a], (o = e.getAttribute(i)) && s.push(`[${i}="${o}"]`);
      return s.join("");
    }(r, s), "html" !== n && (!(o > 1) || !(a + 3 * i.length + n.length >= u)));) i.push(n), a += n.length, r = r.parentNode;
    return i.reverse().join(" > ");
  } catch (e) {
    return "<unknown>";
  }
}
function eh(e) {
  if (!Y.HTMLElement) return null;
  let t = e;
  for (let e = 0; e < 5 && t; e++) {
    if (t instanceof HTMLElement && t.dataset.sentryComponent) return t.dataset.sentryComponent;
    t = t.parentNode;
  }
  return null;
}
let ep = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
  eg = ["debug", "info", "warn", "error", "log", "assert", "trace"],
  em = {};
function ev(e) {
  if (!("console" in Y)) return e();
  let t = Y.console,
    n = {},
    r = Object.keys(em);
  r.forEach(e => {
    let r = em[e];
    n[e] = t[e], t[e] = r;
  });
  try {
    return e();
  } finally {
    r.forEach(e => {
      t[e] = n[e];
    });
  }
}
let diagnosticsLogger = (m = !1, v = {
  enable: () => {
    m = !0;
  },
  disable: () => {
    m = !1;
  },
  isEnabled: () => m
}, ep ? eg.forEach(e => {
  v[e] = (...t) => {
    m && ev(() => {
      Y.console[e](`Sentry Logger [${e}]:`, ...t);
    });
  };
}) : eg.forEach(e => {
  v[e] = () => void 0;
}), v);
function eb(e, t = 0) {
  return "string" != typeof e || 0 === t || e.length <= t ? e : `${e.slice(0, t)}...`;
}
function ew(e, t) {
  if (!Array.isArray(e)) return "";
  let n = [];
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    try {
      ef(r) ? n.push("[VueViewModel]") : n.push(String(r));
    } catch (e) {
      n.push("[value cannot be serialized]");
    }
  }
  return n.join(t);
}
function e_(e, t = [], n = !1) {
  return t.some(t => function (e, t, n = !1) {
    return !!er(e) && (ee(t, "RegExp") ? t.test(e) : !!er(t) && (n ? e === t : e.includes(t)));
  }(e, t, n));
}
function eE(e, t, n) {
  if (!(t in e)) return;
  let r = e[t],
    i = n(r);
  "function" == typeof i && ex(i, r), e[t] = i;
}
function eS(e, t, n) {
  try {
    Object.defineProperty(e, t, {
      value: n,
      writable: !0,
      configurable: !0
    });
  } catch (n) {
    ep && diagnosticsLogger.log(`Failed to add non-enumerable property "${t}" to object`, e);
  }
}
function ex(e, t) {
  try {
    let n = t.prototype || {};
    e.prototype = t.prototype = n, eS(e, "__sentry_original__", t);
  } catch (e) {}
}
function eO(e) {
  return e.__sentry_original__;
}
function eP(e) {
  if (isErrorLike(e)) return {
    message: e.message,
    name: e.name,
    stack: e.stack,
    ...eA(e)
  };
  if (!es(e)) return e;
  {
    let t = {
      type: e.type,
      target: ek(e.target),
      currentTarget: ek(e.currentTarget),
      ...eA(e)
    };
    return "u" > typeof CustomEvent && ec(e, CustomEvent) && (t.detail = e.detail), t;
  }
}
function ek(e) {
  try {
    return "u" > typeof Element && ec(e, Element) ? ed(e) : Object.prototype.toString.call(e);
  } catch (e) {
    return "<unknown>";
  }
}
function eA(e) {
  if ("object" != typeof e || null === e) return {};
  {
    let t = {};
    for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
    return t;
  }
}
function ej(e) {
  return function e(t, n) {
    if (function (e) {
      if (!ea(e)) return !1;
      try {
        let t = Object.getPrototypeOf(e).constructor.name;
        return !t || "Object" === t;
      } catch (e) {
        return !0;
      }
    }(t)) {
      let r = n.get(t);
      if (void 0 !== r) return r;
      let i = {};
      for (let r of (n.set(t, i), Object.keys(t))) void 0 !== t[r] && (i[r] = e(t[r], n));
      return i;
    }
    if (Array.isArray(t)) {
      let r = n.get(t);
      if (void 0 !== r) return r;
      let i = [];
      return n.set(t, i), t.forEach(t => {
        i.push(e(t, n));
      }), i;
    }
    return t;
  }(e, new Map());
}
function eC() {
  let e = Y.crypto || Y.msCrypto,
    t = () => 16 * Math.random();
  try {
    if (e && e.randomUUID) return e.randomUUID().replace(/-/g, "");
    e && e.getRandomValues && (t = () => {
      let t = new Uint8Array(1);
      return e.getRandomValues(t), t[0];
    });
  } catch (e) {}
  return "10000000100040008000100000000000".replace(/[018]/g, e => (e ^ (15 & t()) >> e / 4).toString(16));
}
function eT(e) {
  return e.exception && e.exception.values ? e.exception.values[0] : void 0;
}
function eR(e) {
  let {
    message: t,
    event_id: n
  } = e;
  if (t) return t;
  let r = eT(e);
  return r ? r.type && r.value ? `${r.type}: ${r.value}` : r.type || r.value || n || "<unknown>" : n || "<unknown>";
}
function eM(e, t, n) {
  let r = e.exception = e.exception || {},
    i = r.values = r.values || [],
    o = i[0] = i[0] || {};
  o.value || (o.value = t || ""), o.type || (o.type = n || "Error");
}
function eD(e, t) {
  let n = eT(e);
  if (!n) return;
  let r = n.mechanism;
  if (n.mechanism = {
    type: "generic",
    handled: !0,
    ...r,
    ...t
  }, t && "data" in t) {
    let e = {
      ...(r && r.data),
      ...t.data
    };
    n.mechanism.data = e;
  }
}
function eN(e) {
  if (e && e.__sentry_captured__) return !0;
  try {
    eS(e, "__sentry_captured__", !0);
  } catch (e) {}
  return !1;
}
function eI(e) {
  return Array.isArray(e) ? e : [e];
}
function eF() {
  return Date.now() / 1e3;
}
let eL = function () {
    let {
      performance: e
    } = Y;
    if (!e || !e.now) return eF;
    let t = Date.now() - e.now(),
      n = void 0 == e.timeOrigin ? t : e.timeOrigin;
    return () => (n + e.now()) / 1e3;
  }(),
  eB = (() => {
    let {
      performance: e
    } = Y;
    if (!e || !e.now) return;
    let t = e.now(),
      n = Date.now(),
      r = e.timeOrigin ? Math.abs(e.timeOrigin + t - n) : 36e5,
      i = e.timing && e.timing.navigationStart,
      o = "number" == typeof i ? Math.abs(i + t - n) : 36e5;
    if (r < 36e5 || o < 36e5) if (r <= o) return e.timeOrigin;else return i;
    return n;
  })(),
  eU = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
function eq(e) {
  return new eH(t => {
    t(e);
  });
}
function eW(e) {
  return new eH((t, n) => {
    n(e);
  });
}
(oC = oM || (oM = {}))[oC.PENDING = 0] = "PENDING", oC[oC.RESOLVED = 1] = "RESOLVED", oC[oC.REJECTED = 2] = "REJECTED";
class eH {
  constructor(e) {
    eH.prototype.__init.call(this), eH.prototype.__init2.call(this), eH.prototype.__init3.call(this), eH.prototype.__init4.call(this), this._state = oM.PENDING, this._handlers = [];
    try {
      e(this._resolve, this._reject);
    } catch (e) {
      this._reject(e);
    }
  }
  then(e, t) {
    return new eH((n, r) => {
      this._handlers.push([!1, t => {
        if (e) try {
          n(e(t));
        } catch (e) {
          r(e);
        } else n(t);
      }, e => {
        if (t) try {
          n(t(e));
        } catch (e) {
          r(e);
        } else r(e);
      }]), this._executeHandlers();
    });
  }
  catch(e) {
    return this.then(e => e, e);
  }
  finally(e) {
    return new eH((t, n) => {
      let r, i;
      return this.then(t => {
        i = !1, r = t, e && e();
      }, t => {
        i = !0, r = t, e && e();
      }).then(() => {
        i ? n(r) : t(r);
      });
    });
  }
  __init() {
    this._resolve = e => {
      this._setResult(oM.RESOLVED, e);
    };
  }
  __init2() {
    this._reject = e => {
      this._setResult(oM.REJECTED, e);
    };
  }
  __init3() {
    this._setResult = (e, t) => {
      if (this._state === oM.PENDING) {
        if (eu(t)) return void t.then(this._resolve, this._reject);
        this._state = e, this._value = t, this._executeHandlers();
      }
    };
  }
  __init4() {
    this._executeHandlers = () => {
      if (this._state === oM.PENDING) return;
      let e = this._handlers.slice();
      this._handlers = [], e.forEach(e => {
        e[0] || (this._state === oM.RESOLVED && e[1](this._value), this._state === oM.REJECTED && e[2](this._value), e[0] = !0);
      });
    };
  }
}
function eV() {
  return Q("globalEventProcessors", () => []);
}
function ez(e) {
  eV().push(e);
}
function e$(e, t, n, r = 0) {
  return new eH((i, o) => {
    let a = e[r];
    if (null === t || "function" != typeof a) i(t);else {
      let s = a({
        ...t
      }, n);
      eU && a.id && null === s && diagnosticsLogger.log(`Event processor "${a.id}" dropped event`), eu(s) ? s.then(t => e$(e, t, n, r + 1).then(i)).then(null, o) : e$(e, s, n, r + 1).then(i).then(null, o);
    }
  });
}
function eG(e) {
  let t = eL(),
    n = {
      sid: eC(),
      init: !0,
      timestamp: t,
      started: t,
      duration: 0,
      status: "ok",
      errors: 0,
      ignoreDuration: !1,
      toJSON: () => {
        var e;
        return e = n, ej({
          sid: `${e.sid}`,
          init: e.init,
          started: new Date(1e3 * e.started).toISOString(),
          timestamp: new Date(1e3 * e.timestamp).toISOString(),
          status: e.status,
          errors: e.errors,
          did: "number" == typeof e.did || "string" == typeof e.did ? `${e.did}` : void 0,
          duration: e.duration,
          abnormal_mechanism: e.abnormal_mechanism,
          attrs: {
            release: e.release,
            environment: e.environment,
            ip_address: e.ipAddress,
            user_agent: e.userAgent
          }
        });
      }
    };
  return e && eK(n, e), n;
}
function eK(e, t = {}) {
  if (t.user && (!e.ipAddress && t.user.ip_address && (e.ipAddress = t.user.ip_address), e.did || t.did || (e.did = t.user.id || t.user.email || t.user.username)), e.timestamp = t.timestamp || eL(), t.abnormal_mechanism && (e.abnormal_mechanism = t.abnormal_mechanism), t.ignoreDuration && (e.ignoreDuration = t.ignoreDuration), t.sid && (e.sid = 32 === t.sid.length ? t.sid : eC()), void 0 !== t.init && (e.init = t.init), !e.did && t.did && (e.did = `${t.did}`), "number" == typeof t.started && (e.started = t.started), e.ignoreDuration) e.duration = void 0;else if ("number" == typeof t.duration) e.duration = t.duration;else {
    let t = e.timestamp - e.started;
    e.duration = t >= 0 ? t : 0;
  }
  t.release && (e.release = t.release), t.environment && (e.environment = t.environment), !e.ipAddress && t.ipAddress && (e.ipAddress = t.ipAddress), !e.userAgent && t.userAgent && (e.userAgent = t.userAgent), "number" == typeof t.errors && (e.errors = t.errors), t.status && (e.status = t.status);
}
function eY(e, t) {
  let n = {};
  t ? n = {
    status: t
  } : "ok" === e.status && (n = {
    status: "exited"
  }), eK(e, n);
}
function eQ(e) {
  return e.transaction;
}
let eX = "baggage",
  eJ = "sentry-",
  eZ = /^sentry-/;
function e0(e) {
  if (e) {
    var t = Object.entries(e).reduce((e, [t, n]) => (n && (e[`${eJ}${t}`] = n), e), {});
    return 0 !== Object.keys(t).length ? Object.entries(t).reduce((e, [t, n], r) => {
      let i = `${encodeURIComponent(t)}=${encodeURIComponent(n)}`,
        o = 0 === r ? i : `${e},${i}`;
      return o.length > 8192 ? (ep && diagnosticsLogger.warn(`Not adding key: ${t} with val: ${n} to baggage header due to exceeding baggage size limits.`), e) : o;
    }, "") : void 0;
  }
}
function e1(e) {
  return e.split(",").map(e => e.split("=").map(e => decodeURIComponent(e.trim()))).reduce((e, [t, n]) => (e[t] = n, e), {});
}
let e2 = RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");
function e5(e = eC(), t = eC().substring(16), n) {
  let r = "";
  return void 0 !== n && (r = n ? "-1" : "-0"), `${e}-${t}${r}`;
}
function e3(e) {
  let {
      spanId: t,
      traceId: n
    } = e.spanContext(),
    {
      data: r,
      op: i,
      parent_span_id: o,
      status: a,
      tags: s,
      origin: u
    } = e9(e);
  return ej({
    data: r,
    op: i,
    parent_span_id: o,
    span_id: t,
    status: a,
    tags: s,
    trace_id: n,
    origin: u
  });
}
function e4(e) {
  let {
    traceId: t,
    spanId: n
  } = e.spanContext();
  return e5(t, n, e7(e));
}
function e6(e) {
  return "number" == typeof e ? e8(e) : Array.isArray(e) ? e[0] + e[1] / 1e9 : e instanceof Date ? e8(e.getTime()) : eL();
}
function e8(e) {
  return e > 0x2540be3ff ? e / 1e3 : e;
}
function e9(e) {
  return "function" == typeof e.getSpanJSON ? e.getSpanJSON() : "function" == typeof e.toJSON ? e.toJSON() : {};
}
function e7(e) {
  let {
    traceFlags: t
  } = e.spanContext();
  return !!(1 & t);
}
function te(e, t, n) {
  let r = t.getOptions(),
    {
      publicKey: i
    } = t.getDsn() || {},
    {
      segment: o
    } = n && n.getUser() || {},
    a = ej({
      environment: r.environment || X,
      release: r.release,
      user_segment: o,
      public_key: i,
      trace_id: e
    });
  return t.emit && t.emit("createDsc", a), a;
}
function tt(e) {
  let t = getClient();
  if (!t) return {};
  let n = te(e9(e).trace_id || "", t, tj()),
    r = eQ(e);
  if (!r) return n;
  let i = r && r._frozenDynamicSamplingContext;
  if (i) return i;
  let {
    sampleRate: o,
    source: a
  } = r.metadata;
  null != o && (n.sample_rate = `${o}`);
  let s = e9(r);
  return a && "url" !== a && (n.transaction = s.description), n.sampled = String(e7(r)), t.emit && t.emit("createDsc", n), n;
}
function tn(e, t) {
  var n, r, i, o, a, s;
  let u,
    {
      fingerprint: l,
      span: c,
      breadcrumbs: f,
      sdkProcessingMetadata: d
    } = t;
  (function (e, t) {
    let {
        extra: n,
        tags: r,
        user: i,
        contexts: o,
        level: a,
        transactionName: s
      } = t,
      u = ej(n);
    u && Object.keys(u).length && (e.extra = {
      ...u,
      ...e.extra
    });
    let l = ej(r);
    l && Object.keys(l).length && (e.tags = {
      ...l,
      ...e.tags
    });
    let c = ej(i);
    c && Object.keys(c).length && (e.user = {
      ...c,
      ...e.user
    });
    let f = ej(o);
    f && Object.keys(f).length && (e.contexts = {
      ...f,
      ...e.contexts
    }), a && (e.level = a), s && (e.transaction = s);
  })(e, t), c && function (e, t) {
    e.contexts = {
      trace: e3(t),
      ...e.contexts
    };
    let n = eQ(t);
    if (n) {
      e.sdkProcessingMetadata = {
        dynamicSamplingContext: tt(t),
        ...e.sdkProcessingMetadata
      };
      let r = e9(n).description;
      r && (e.tags = {
        transaction: r,
        ...e.tags
      });
    }
  }(e, c), n = e, r = l, n.fingerprint = n.fingerprint ? eI(n.fingerprint) : [], r && (n.fingerprint = n.fingerprint.concat(r)), n.fingerprint && !n.fingerprint.length && delete n.fingerprint, i = e, o = f, u = [...(i.breadcrumbs || []), ...o], i.breadcrumbs = u.length ? u : void 0, a = e, s = d, a.sdkProcessingMetadata = {
    ...a.sdkProcessingMetadata,
    ...s
  };
}
function tr(e, t) {
  let {
    extra: n,
    tags: r,
    user: i,
    contexts: o,
    level: a,
    sdkProcessingMetadata: s,
    breadcrumbs: u,
    fingerprint: l,
    eventProcessors: c,
    attachments: f,
    propagationContext: d,
    transactionName: h,
    span: p
  } = t;
  ti(e, "extra", n), ti(e, "tags", r), ti(e, "user", i), ti(e, "contexts", o), ti(e, "sdkProcessingMetadata", s), a && (e.level = a), h && (e.transactionName = h), p && (e.span = p), u.length && (e.breadcrumbs = [...e.breadcrumbs, ...u]), l.length && (e.fingerprint = [...e.fingerprint, ...l]), c.length && (e.eventProcessors = [...e.eventProcessors, ...c]), f.length && (e.attachments = [...e.attachments, ...f]), e.propagationContext = {
    ...e.propagationContext,
    ...d
  };
}
function ti(e, t, n) {
  if (n && Object.keys(n).length) for (let r in e[t] = {
    ...e[t]
  }, n) Object.prototype.hasOwnProperty.call(n, r) && (e[t][r] = n[r]);
}
class to {
  constructor() {
    this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = ta();
  }
  static clone(e) {
    return e ? e.clone() : new to();
  }
  clone() {
    let e = new to();
    return e._breadcrumbs = [...this._breadcrumbs], e._tags = {
      ...this._tags
    }, e._extra = {
      ...this._extra
    }, e._contexts = {
      ...this._contexts
    }, e._user = this._user, e._level = this._level, e._span = this._span, e._session = this._session, e._transactionName = this._transactionName, e._fingerprint = this._fingerprint, e._eventProcessors = [...this._eventProcessors], e._requestSession = this._requestSession, e._attachments = [...this._attachments], e._sdkProcessingMetadata = {
      ...this._sdkProcessingMetadata
    }, e._propagationContext = {
      ...this._propagationContext
    }, e._client = this._client, e;
  }
  setClient(e) {
    this._client = e;
  }
  getClient() {
    return this._client;
  }
  addScopeListener(e) {
    this._scopeListeners.push(e);
  }
  addEventProcessor(e) {
    return this._eventProcessors.push(e), this;
  }
  setUser(e) {
    return this._user = e || {
      email: void 0,
      id: void 0,
      ip_address: void 0,
      segment: void 0,
      username: void 0
    }, this._session && eK(this._session, {
      user: e
    }), this._notifyScopeListeners(), this;
  }
  getUser() {
    return this._user;
  }
  getRequestSession() {
    return this._requestSession;
  }
  setRequestSession(e) {
    return this._requestSession = e, this;
  }
  setTags(e) {
    return this._tags = {
      ...this._tags,
      ...e
    }, this._notifyScopeListeners(), this;
  }
  setTag(e, t) {
    return this._tags = {
      ...this._tags,
      [e]: t
    }, this._notifyScopeListeners(), this;
  }
  setExtras(e) {
    return this._extra = {
      ...this._extra,
      ...e
    }, this._notifyScopeListeners(), this;
  }
  setExtra(e, t) {
    return this._extra = {
      ...this._extra,
      [e]: t
    }, this._notifyScopeListeners(), this;
  }
  setFingerprint(e) {
    return this._fingerprint = e, this._notifyScopeListeners(), this;
  }
  setLevel(e) {
    return this._level = e, this._notifyScopeListeners(), this;
  }
  setTransactionName(e) {
    return this._transactionName = e, this._notifyScopeListeners(), this;
  }
  setContext(e, t) {
    return null === t ? delete this._contexts[e] : this._contexts[e] = t, this._notifyScopeListeners(), this;
  }
  setSpan(e) {
    return this._span = e, this._notifyScopeListeners(), this;
  }
  getSpan() {
    return this._span;
  }
  getTransaction() {
    let e = this._span;
    return e && e.transaction;
  }
  setSession(e) {
    return e ? this._session = e : delete this._session, this._notifyScopeListeners(), this;
  }
  getSession() {
    return this._session;
  }
  update(e) {
    if (!e) return this;
    let t = "function" == typeof e ? e(this) : e;
    if (t instanceof to) {
      let e = t.getScopeData();
      this._tags = {
        ...this._tags,
        ...e.tags
      }, this._extra = {
        ...this._extra,
        ...e.extra
      }, this._contexts = {
        ...this._contexts,
        ...e.contexts
      }, e.user && Object.keys(e.user).length && (this._user = e.user), e.level && (this._level = e.level), e.fingerprint.length && (this._fingerprint = e.fingerprint), t.getRequestSession() && (this._requestSession = t.getRequestSession()), e.propagationContext && (this._propagationContext = e.propagationContext);
    } else ea(t) && (this._tags = {
      ...this._tags,
      ...e.tags
    }, this._extra = {
      ...this._extra,
      ...e.extra
    }, this._contexts = {
      ...this._contexts,
      ...e.contexts
    }, e.user && (this._user = e.user), e.level && (this._level = e.level), e.fingerprint && (this._fingerprint = e.fingerprint), e.requestSession && (this._requestSession = e.requestSession), e.propagationContext && (this._propagationContext = e.propagationContext));
    return this;
  }
  clear() {
    return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._requestSession = void 0, this._span = void 0, this._session = void 0, this._notifyScopeListeners(), this._attachments = [], this._propagationContext = ta(), this;
  }
  addBreadcrumb(e, t) {
    let n = "number" == typeof t ? t : 100;
    if (n <= 0) return this;
    let r = {
        timestamp: eF(),
        ...e
      },
      i = this._breadcrumbs;
    return i.push(r), this._breadcrumbs = i.length > n ? i.slice(-n) : i, this._notifyScopeListeners(), this;
  }
  getLastBreadcrumb() {
    return this._breadcrumbs[this._breadcrumbs.length - 1];
  }
  clearBreadcrumbs() {
    return this._breadcrumbs = [], this._notifyScopeListeners(), this;
  }
  addAttachment(e) {
    return this._attachments.push(e), this;
  }
  getAttachments() {
    return this.getScopeData().attachments;
  }
  clearAttachments() {
    return this._attachments = [], this;
  }
  getScopeData() {
    let {
      _breadcrumbs: e,
      _attachments: t,
      _contexts: n,
      _tags: r,
      _extra: i,
      _user: o,
      _level: a,
      _fingerprint: s,
      _eventProcessors: u,
      _propagationContext: l,
      _sdkProcessingMetadata: c,
      _transactionName: f,
      _span: d
    } = this;
    return {
      breadcrumbs: e,
      attachments: t,
      contexts: n,
      tags: r,
      extra: i,
      user: o,
      level: a,
      fingerprint: s || [],
      eventProcessors: u,
      propagationContext: l,
      sdkProcessingMetadata: c,
      transactionName: f,
      span: d
    };
  }
  applyToEvent(e, t = {}, n = []) {
    return tn(e, this.getScopeData()), e$([...n, ...eV(), ...this._eventProcessors], e, t);
  }
  setSDKProcessingMetadata(e) {
    return this._sdkProcessingMetadata = {
      ...this._sdkProcessingMetadata,
      ...e
    }, this;
  }
  setPropagationContext(e) {
    return this._propagationContext = e, this;
  }
  getPropagationContext() {
    return this._propagationContext;
  }
  captureException(e, t) {
    let n = t && t.event_id ? t.event_id : eC();
    if (!this._client) return diagnosticsLogger.warn("No client configured on scope - will not capture exception!"), n;
    let r = Error("Sentry syntheticException");
    return this._client.captureException(e, {
      originalException: e,
      syntheticException: r,
      ...t,
      event_id: n
    }, this), n;
  }
  captureMessage(e, t, n) {
    let r = n && n.event_id ? n.event_id : eC();
    if (!this._client) return diagnosticsLogger.warn("No client configured on scope - will not capture message!"), r;
    let i = Error(e);
    return this._client.captureMessage(e, t, {
      originalException: e,
      syntheticException: i,
      ...n,
      event_id: r
    }, this), r;
  }
  captureEvent(e, t) {
    let n = t && t.event_id ? t.event_id : eC();
    return this._client ? this._client.captureEvent(e, {
      ...t,
      event_id: n
    }, this) : diagnosticsLogger.warn("No client configured on scope - will not capture event!"), n;
  }
  _notifyScopeListeners() {
    this._notifyingListeners || (this._notifyingListeners = !0, this._scopeListeners.forEach(e => {
      e(this);
    }), this._notifyingListeners = !1);
  }
}
function ta() {
  return {
    traceId: eC(),
    spanId: eC().substring(16)
  };
}
let ts = "7.120.4",
  tu = parseFloat(ts);
class tl {
  constructor(e, t, n, r = tu) {
    let i, o;
    this._version = r, t ? i = t : (i = new to()).setClient(e), n ? o = n : (o = new to()).setClient(e), this._stack = [{
      scope: i
    }], e && this.bindClient(e), this._isolationScope = o;
  }
  isOlderThan(e) {
    return this._version < e;
  }
  bindClient(e) {
    let t = this.getStackTop();
    t.client = e, t.scope.setClient(e), e && e.setupIntegrations && e.setupIntegrations();
  }
  pushScope() {
    let e = this.getScope().clone();
    return this.getStack().push({
      client: this.getClient(),
      scope: e
    }), e;
  }
  popScope() {
    return !(this.getStack().length <= 1) && !!this.getStack().pop();
  }
  withScope(e) {
    let t,
      n = this.pushScope();
    try {
      t = e(n);
    } catch (e) {
      throw this.popScope(), e;
    }
    return eu(t) ? t.then(e => (this.popScope(), e), e => {
      throw this.popScope(), e;
    }) : (this.popScope(), t);
  }
  getClient() {
    return this.getStackTop().client;
  }
  getScope() {
    return this.getStackTop().scope;
  }
  getIsolationScope() {
    return this._isolationScope;
  }
  getStack() {
    return this._stack;
  }
  getStackTop() {
    return this._stack[this._stack.length - 1];
  }
  captureException(e, t) {
    let n = this._lastEventId = t && t.event_id ? t.event_id : eC(),
      r = Error("Sentry syntheticException");
    return this.getScope().captureException(e, {
      originalException: e,
      syntheticException: r,
      ...t,
      event_id: n
    }), n;
  }
  captureMessage(e, t, n) {
    let r = this._lastEventId = n && n.event_id ? n.event_id : eC(),
      i = Error(e);
    return this.getScope().captureMessage(e, t, {
      originalException: e,
      syntheticException: i,
      ...n,
      event_id: r
    }), r;
  }
  captureEvent(e, t) {
    let n = t && t.event_id ? t.event_id : eC();
    return e.type || (this._lastEventId = n), this.getScope().captureEvent(e, {
      ...t,
      event_id: n
    }), n;
  }
  lastEventId() {
    return this._lastEventId;
  }
  addBreadcrumb(e, t) {
    let {
      scope: n,
      client: r
    } = this.getStackTop();
    if (!r) return;
    let {
      beforeBreadcrumb: i = null,
      maxBreadcrumbs: o = 100
    } = r.getOptions && r.getOptions() || {};
    if (o <= 0) return;
    let a = {
        timestamp: eF(),
        ...e
      },
      s = i ? ev(() => i(a, t)) : a;
    null !== s && (r.emit && r.emit("beforeAddBreadcrumb", s, t), n.addBreadcrumb(s, o));
  }
  setUser(e) {
    this.getScope().setUser(e), this.getIsolationScope().setUser(e);
  }
  setTags(e) {
    this.getScope().setTags(e), this.getIsolationScope().setTags(e);
  }
  setExtras(e) {
    this.getScope().setExtras(e), this.getIsolationScope().setExtras(e);
  }
  setTag(e, t) {
    this.getScope().setTag(e, t), this.getIsolationScope().setTag(e, t);
  }
  setExtra(e, t) {
    this.getScope().setExtra(e, t), this.getIsolationScope().setExtra(e, t);
  }
  setContext(e, t) {
    this.getScope().setContext(e, t), this.getIsolationScope().setContext(e, t);
  }
  configureScope(e) {
    let {
      scope: t,
      client: n
    } = this.getStackTop();
    n && e(t);
  }
  run(e) {
    let t = tf(this);
    try {
      e(this);
    } finally {
      tf(t);
    }
  }
  getIntegration(e) {
    let t = this.getClient();
    if (!t) return null;
    try {
      return t.getIntegration(e);
    } catch (t) {
      return eU && diagnosticsLogger.warn(`Cannot retrieve integration ${e.id} from the current Hub`), null;
    }
  }
  startTransaction(e, t) {
    let n = this._callExtensionMethod("startTransaction", e, t);
    return eU && !n && (this.getClient() ? diagnosticsLogger.warn(`Tracing extension 'startTransaction' has not been added. Call 'addTracingExtensions' before calling 'init':
Sentry.addTracingExtensions();
Sentry.init({...});
`) : diagnosticsLogger.warn("Tracing extension 'startTransaction' is missing. You should 'init' the SDK before calling 'startTransaction'")), n;
  }
  traceHeaders() {
    return this._callExtensionMethod("traceHeaders");
  }
  captureSession(e = !1) {
    if (e) return this.endSession();
    this._sendSessionUpdate();
  }
  endSession() {
    let e = this.getStackTop().scope,
      t = e.getSession();
    t && eY(t), this._sendSessionUpdate(), e.setSession();
  }
  startSession(e) {
    let {
        scope: t,
        client: n
      } = this.getStackTop(),
      {
        release: r,
        environment: i = X
      } = n && n.getOptions() || {},
      {
        userAgent: o
      } = Y.navigator || {},
      a = eG({
        release: r,
        environment: i,
        user: t.getUser(),
        ...(o && {
          userAgent: o
        }),
        ...e
      }),
      s = t.getSession && t.getSession();
    return s && "ok" === s.status && eK(s, {
      status: "exited"
    }), this.endSession(), t.setSession(a), a;
  }
  shouldSendDefaultPii() {
    let e = this.getClient(),
      t = e && e.getOptions();
    return !!(t && t.sendDefaultPii);
  }
  _sendSessionUpdate() {
    let {
        scope: e,
        client: t
      } = this.getStackTop(),
      n = e.getSession();
    n && t && t.captureSession && t.captureSession(n);
  }
  _callExtensionMethod(e, ...t) {
    let n = tc().__SENTRY__;
    if (n && n.extensions && "function" == typeof n.extensions[e]) return n.extensions[e].apply(this, t);
    eU && diagnosticsLogger.warn(`Extension method ${e} couldn't be found, doing nothing.`);
  }
}
function tc() {
  return Y.__SENTRY__ = Y.__SENTRY__ || {
    extensions: {},
    hub: void 0
  }, Y;
}
function tf(e) {
  let t = tc(),
    n = tp(t);
  return tg(t, e), n;
}
function td() {
  let e = tc();
  if (e.__SENTRY__ && e.__SENTRY__.acs) {
    let t = e.__SENTRY__.acs.getCurrentHub();
    if (t) return t;
  }
  return function (e = tc()) {
    var t;
    return (!((t = e) && t.__SENTRY__ && t.__SENTRY__.hub) || tp(e).isOlderThan(tu)) && tg(e, new tl()), tp(e);
  }(e);
}
function th() {
  return td().getIsolationScope();
}
function tp(e) {
  return Q("hub", () => new tl(), e);
}
function tg(e, t) {
  return !!e && ((e.__SENTRY__ = e.__SENTRY__ || {}).hub = t, !0);
}
let tm = /\(error: (.*)\)/,
  tv = /captureMessage|captureException/;
function ty(...e) {
  let t = e.sort((e, t) => e[0] - t[0]).map(e => e[1]);
  return (e, n = 0) => {
    let r = [],
      i = e.split("\n");
    for (let e = n; e < i.length; e++) {
      let n = i[e];
      if (n.length > 1024) continue;
      let o = tm.test(n) ? n.replace(tm, "$1") : n;
      if (!o.match(/\S*Error: /)) {
        for (let e of t) {
          let t = e(o);
          if (t) {
            r.push(t);
            break;
          }
        }
        if (r.length >= 50) break;
      }
    }
    var o = r;
    if (!o.length) return [];
    let a = Array.from(o);
    return /sentryWrapped/.test(a[a.length - 1].function || "") && a.pop(), a.reverse(), tv.test(a[a.length - 1].function || "") && (a.pop(), tv.test(a[a.length - 1].function || "") && a.pop()), a.slice(0, 50).map(e => ({
      ...e,
      filename: e.filename || a[a.length - 1].filename,
      function: e.function || "?"
    }));
  };
}
let tb = "<anonymous>";
function tw(e) {
  try {
    if (!e || "function" != typeof e) return tb;
    return e.name || tb;
  } catch (e) {
    return tb;
  }
}
function t_(e, t = 100, n = Infinity) {
  try {
    return function e(t, n, r = Infinity, i = Infinity, o = function () {
      let e = "function" == typeof WeakSet,
        t = e ? new WeakSet() : [];
      return [function (n) {
        if (e) return !!t.has(n) || (t.add(n), !1);
        for (let e = 0; e < t.length; e++) if (t[e] === n) return !0;
        return t.push(n), !1;
      }, function (n) {
        if (e) t.delete(n);else for (let e = 0; e < t.length; e++) if (t[e] === n) {
          t.splice(e, 1);
          break;
        }
      }];
    }()) {
      let [a, u] = o;
      if (null == n || ["number", "boolean", "string"].includes(typeof n) && !el(n)) return n;
      let l = function (e, t) {
        try {
          var n;
          let r;
          if ("domain" === e && t && "object" == typeof t && t._events) return "[Domain]";
          if ("domainEmitter" === e) return "[DomainEmitter]";
          if (void 0 !== loadModule.g && t === loadModule.g) return "[Global]";
          if ("u" > typeof window && t === window) return "[Window]";
          if ("u" > typeof document && t === document) return "[Document]";
          if (ef(t)) return "[VueViewModel]";
          if (ea(t) && "nativeEvent" in t && "preventDefault" in t && "stopPropagation" in t) return "[SyntheticEvent]";
          if ("number" == typeof t && t != t) return "[NaN]";
          if ("function" == typeof t) return `[Function: ${tw(t)}]`;
          if ("symbol" == typeof t) return `[${String(t)}]`;
          if ("bigint" == typeof t) return `[BigInt: ${String(t)}]`;
          let i = (n = t, (r = Object.getPrototypeOf(n)) ? r.constructor.name : "null prototype");
          if (/^HTML(\w*)Element$/.test(i)) return `[HTMLElement: ${i}]`;
          return `[object ${i}]`;
        } catch (e) {
          return `**non-serializable** (${e})`;
        }
      }(t, n);
      if (!l.startsWith("[object ")) return l;
      if (n.__sentry_skip_normalization__) return n;
      let c = "number" == typeof n.__sentry_override_normalization_depth__ ? n.__sentry_override_normalization_depth__ : r;
      if (0 === c) return l.replace("object ", "");
      if (a(n)) return "[Circular ~]";
      if (n && "function" == typeof n.toJSON) try {
        let t = n.toJSON();
        return e("", t, c - 1, i, o);
      } catch (e) {}
      let f = Array.isArray(n) ? [] : {},
        d = 0,
        h = eP(n);
      for (let t in h) {
        if (!Object.prototype.hasOwnProperty.call(h, t)) continue;
        if (d >= i) {
          f[t] = "[MaxProperties ~]";
          break;
        }
        let n = h[t];
        f[t] = e(t, n, c - 1, i, o), d++;
      }
      return u(n), f;
    }("", e, t, n);
  } catch (e) {
    return {
      ERROR: `**non-serializable** (${e})`
    };
  }
}
let tE = new WeakMap(),
  tS = ["user", "level", "extra", "contexts", "tags", "fingerprint", "requestSession", "propagationContext"];
function captureException(e, t) {
  return td().captureException(e, function (e) {
    if (e) {
      var t;
      return (t = e) instanceof to || "function" == typeof t || Object.keys(e).some(e => tS.includes(e)) ? {
        captureContext: e
      } : e;
    }
  }(t));
}
function tO(e, t) {
  return td().captureEvent(e, t);
}
function tP(e, t) {
  td().addBreadcrumb(e, t);
}
function withScope(...e) {
  let t = td();
  if (2 === e.length) {
    let [n, r] = e;
    return n ? t.withScope(() => (t.getStackTop().scope = n, r(n))) : t.withScope(r);
  }
  return t.withScope(e[0]);
}
function getClient() {
  return td().getClient();
}
function tj() {
  return td().getScope();
}
function tC(e) {
  let t = getClient(),
    n = th(),
    r = tj(),
    {
      release: i,
      environment: o = X
    } = t && t.getOptions() || {},
    {
      userAgent: a
    } = Y.navigator || {},
    s = eG({
      release: i,
      environment: o,
      user: r.getUser() || n.getUser(),
      ...(a && {
        userAgent: a
      }),
      ...e
    }),
    u = n.getSession();
  return u && "ok" === u.status && eK(u, {
    status: "exited"
  }), tT(), n.setSession(s), r.setSession(s), s;
}
function tT() {
  let e = th(),
    t = tj(),
    n = t.getSession() || e.getSession();
  n && eY(n), tR(), e.setSession(), t.setSession();
}
function tR() {
  let e = th(),
    t = tj(),
    n = getClient(),
    r = t.getSession() || e.getSession();
  r && n && n.captureSession && n.captureSession(r);
}
function tM(e = !1) {
  e ? tT() : tR();
}
let tW = [];
function tH(e, t) {
  for (let n of t) n && n.afterAllSetup && n.afterAllSetup(e);
}
function tV(e, t, n) {
  if (n[t.name]) {
    eU && diagnosticsLogger.log(`Integration skipped because it was already installed: ${t.name}`);
    return;
  }
  if (n[t.name] = t, -1 === tW.indexOf(t.name) && (t.setupOnce(ez, td), tW.push(t.name)), t.setup && "function" == typeof t.setup && t.setup(e), e.on && "function" == typeof t.preprocessEvent) {
    let n = t.preprocessEvent.bind(t);
    e.on("preprocessEvent", (t, r) => n(t, r, e));
  }
  if (e.addEventProcessor && "function" == typeof t.processEvent) {
    let n = t.processEvent.bind(t),
      r = (t, r) => n(t, r, e);
    r.id = t.name, e.addEventProcessor(r);
  }
  eU && diagnosticsLogger.log(`Integration installed: ${t.name}`);
}
function tz(e, t) {
  let n = function (...e) {
    return t(...e);
  };
  return n.id = e, n;
}
let t$ = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/],
  tG = [/^.*\/healthcheck$/, /^.*\/healthy$/, /^.*\/live$/, /^.*\/ready$/, /^.*\/heartbeat$/, /^.*\/health$/, /^.*\/healthz$/],
  tK = "InboundFilters",
  tY = (e = {}) => ({
    name: tK,
    setupOnce() {},
    processEvent: (t, n, r) => {
      var i, o, a, s;
      return (i = t, (o = function (e = {}, t = {}) {
        return {
          allowUrls: [...(e.allowUrls || []), ...(t.allowUrls || [])],
          denyUrls: [...(e.denyUrls || []), ...(t.denyUrls || [])],
          ignoreErrors: [...(e.ignoreErrors || []), ...(t.ignoreErrors || []), ...(e.disableErrorDefaults ? [] : t$)],
          ignoreTransactions: [...(e.ignoreTransactions || []), ...(t.ignoreTransactions || []), ...(e.disableTransactionDefaults ? [] : tG)],
          ignoreInternal: void 0 === e.ignoreInternal || e.ignoreInternal
        };
      }(e, r.getOptions())).ignoreInternal && function (e) {
        try {
          return "SentryError" === e.exception.values[0].type;
        } catch (e) {}
        return !1;
      }(i) ? (eU && diagnosticsLogger.warn(`Event dropped due to being internal Sentry Error.
Event: ${eR(i)}`), 0) : (a = i, s = o.ignoreErrors, !a.type && s && s.length && function (e) {
        let t,
          n = [];
        e.message && n.push(e.message);
        try {
          t = e.exception.values[e.exception.values.length - 1];
        } catch (e) {}
        return t && t.value && (n.push(t.value), t.type && n.push(`${t.type}: ${t.value}`)), eU && 0 === n.length && diagnosticsLogger.error(`Could not extract message for event ${eR(e)}`), n;
      }(a).some(e => e_(e, s))) ? (eU && diagnosticsLogger.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${eR(i)}`), 0) : !function (e, t) {
        if ("transaction" !== e.type || !t || !t.length) return !1;
        let n = e.transaction;
        return !!n && e_(n, t);
      }(i, o.ignoreTransactions) ? !function (e, t) {
        if (!t || !t.length) return !1;
        let n = tQ(e);
        return !!n && e_(n, t);
      }(i, o.denyUrls) ? function (e, t) {
        if (!t || !t.length) return !0;
        let n = tQ(e);
        return !n || e_(n, t);
      }(i, o.allowUrls) || (eU && diagnosticsLogger.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${eR(i)}.
Url: ${tQ(i)}`), 0) : (eU && diagnosticsLogger.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${eR(i)}.
Url: ${tQ(i)}`), 0) : (eU && diagnosticsLogger.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${eR(i)}`), 0)) ? t : null;
    }
  });
function tQ(e) {
  try {
    let t;
    try {
      t = e.exception.values[0].stacktrace.frames;
    } catch (e) {}
    return t ? function (e = []) {
      for (let t = e.length - 1; t >= 0; t--) {
        let n = e[t];
        if (n && "<anonymous>" !== n.filename && "[native code]" !== n.filename) return n.filename || null;
      }
      return null;
    }(t) : null;
  } catch (t) {
    return eU && diagnosticsLogger.error(`Cannot extract url for event ${eR(e)}`), null;
  }
}
tz(tK, tY);
let tX = "FunctionToString",
  tJ = new WeakMap(),
  tZ = () => ({
    name: tX,
    setupOnce() {
      t = Function.prototype.toString;
      try {
        Function.prototype.toString = function (...e) {
          let n = eO(this),
            r = tJ.has(getClient()) && void 0 !== n ? n : this;
          return t.apply(r, e);
        };
      } catch (e) {}
    },
    setup(e) {
      tJ.set(e, !0);
    }
  });
tz(tX, tZ);
let t0 = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;
function t1(e, t = !1) {
  let {
    host: n,
    path: r,
    pass: i,
    port: o,
    projectId: a,
    protocol: s,
    publicKey: u
  } = e;
  return `${s}://${u}${t && i ? `:${i}` : ""}@${n}${o ? `:${o}` : ""}/${r ? `${r}/` : r}${a}`;
}
function t2(e) {
  return {
    protocol: e.protocol,
    publicKey: e.publicKey || "",
    pass: e.pass || "",
    host: e.host,
    port: e.port || "",
    path: e.path || "",
    projectId: e.projectId
  };
}
function t5(e) {
  let t = "string" == typeof e ? function (e) {
    let t = t0.exec(e);
    if (!t) return void ev(() => {
      console.error(`Invalid Sentry Dsn: ${e}`);
    });
    let [n, r, i = "", o, a = "", s] = t.slice(1),
      u = "",
      l = s,
      c = l.split("/");
    if (c.length > 1 && (u = c.slice(0, -1).join("/"), l = c.pop()), l) {
      let e = l.match(/^\d+/);
      e && (l = e[0]);
    }
    return t2({
      host: o,
      pass: i,
      path: u,
      projectId: l,
      port: a,
      protocol: n,
      publicKey: r
    });
  }(e) : t2(e);
  if (t && function (e) {
    if (!ep) return !0;
    let {
      port: t,
      projectId: n,
      protocol: r
    } = e;
    return !["protocol", "publicKey", "host", "projectId"].find(t => !e[t] && (diagnosticsLogger.error(`Invalid Sentry Dsn: ${t} missing`), !0)) && (n.match(/^\d+$/) ? "http" !== r && "https" !== r ? (diagnosticsLogger.error(`Invalid Sentry Dsn: Invalid protocol ${r}`), !1) : !(t && isNaN(parseInt(t, 10))) || (diagnosticsLogger.error(`Invalid Sentry Dsn: Invalid port ${t}`), !1) : (diagnosticsLogger.error(`Invalid Sentry Dsn: Invalid projectId ${n}`), !1));
  }(t)) return t;
}
function t3(e) {
  let t = e.protocol ? `${e.protocol}:` : "",
    n = e.port ? `:${e.port}` : "";
  return `${t}//${e.host}${n}${e.path ? `/${e.path}` : ""}/api/`;
}
function t4() {
  if (!("fetch" in Y)) return !1;
  try {
    return new Headers(), new Request("http://www.example.com"), new Response(), !0;
  } catch (e) {
    return !1;
  }
}
function t6(e) {
  return e && /^function fetch\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString());
}
let t8 = {},
  t9 = {};
function t7(e, t) {
  t8[e] = t8[e] || [], t8[e].push(t);
}
function ne(e, t) {
  t9[e] || (t(), t9[e] = !0);
}
function nt(e, t) {
  let n = e && t8[e];
  if (n) for (let r of n) try {
    r(t);
  } catch (t) {
    ep && diagnosticsLogger.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${tw(r)}
Error:`, t);
  }
}
function nn(e) {
  let t = "history";
  t7(t, e), ne(t, nr);
}
function nr() {
  let e, t, r;
  if (t = (e = Y.chrome) && e.app && e.app.runtime, r = "history" in Y && !!Y.history.pushState && !!Y.history.replaceState, t || !r) return;
  let i = Y.onpopstate;
  function o(e) {
    return function (...t) {
      let r = t.length > 2 ? t[2] : void 0;
      if (r) {
        let e = n,
          t = String(r);
        n = t, nt("history", {
          from: e,
          to: t
        });
      }
      return e.apply(this, t);
    };
  }
  Y.onpopstate = function (...e) {
    let t = Y.location.href,
      r = n;
    if (n = t, nt("history", {
      from: r,
      to: t
    }), i) try {
      return i.apply(this, e);
    } catch (e) {}
  }, eE(Y.history, "pushState", o), eE(Y.history, "replaceState", o);
}
function ni(e, t = []) {
  return [e, t];
}
function no(e, t) {
  for (let n of e[1]) {
    let e = n[0].type;
    if (t(n, e)) return !0;
  }
  return !1;
}
function na(e, t) {
  return (t || new TextEncoder()).encode(e);
}
let ns = {
  session: "session",
  sessions: "session",
  attachment: "attachment",
  transaction: "transaction",
  event: "error",
  client_report: "internal",
  user_report: "default",
  profile: "profile",
  replay_event: "replay",
  replay_recording: "replay",
  check_in: "monitor",
  feedback: "feedback",
  span: "span",
  statsd: "metric_bucket"
};
function nu(e) {
  if (!e || !e.sdk) return;
  let {
    name: t,
    version: n
  } = e.sdk;
  return {
    name: t,
    version: n
  };
}
class nl extends Error {
  constructor(e, t = "warn") {
    super(e), this.message = e, this.name = new.target.prototype.constructor.name, Object.setPrototypeOf(this, new.target.prototype), this.logLevel = t;
  }
}
let nc = "Not capturing exception because it's already been captured.";
class nf {
  constructor(e) {
    if (this._options = e, this._integrations = {}, this._integrationsInitialized = !1, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], e.dsn ? this._dsn = t5(e.dsn) : eU && diagnosticsLogger.warn("No DSN provided, client will not send events."), this._dsn) {
      const t = function (e, t = {}) {
        var n;
        let r = "string" == typeof t ? t : t.tunnel,
          i = "string" != typeof t && t._metadata ? t._metadata.sdk : void 0;
        return r || `${t3(e)}${e.projectId}/envelope/?${Object.keys(n = {
          sentry_key: e.publicKey,
          sentry_version: "7",
          ...(i && {
            sentry_client: `${i.name}/${i.version}`
          })
        }).map(e => `${encodeURIComponent(e)}=${encodeURIComponent(n[e])}`).join("&")}`;
      }(this._dsn, e);
      this._transport = e.transport({
        tunnel: this._options.tunnel,
        recordDroppedEvent: this.recordDroppedEvent.bind(this),
        ...e.transportOptions,
        url: t
      });
    }
  }
  captureException(e, t, n) {
    if (eN(e)) {
      eU && diagnosticsLogger.log(nc);
      return;
    }
    let r = t && t.event_id;
    return this._process(this.eventFromException(e, t).then(e => this._captureEvent(e, t, n)).then(e => {
      r = e;
    })), r;
  }
  captureMessage(e, t, n, r) {
    let i = n && n.event_id,
      o = ei(e) ? e : String(e),
      a = eo(e) ? this.eventFromMessage(o, t, n) : this.eventFromException(e, n);
    return this._process(a.then(e => this._captureEvent(e, n, r)).then(e => {
      i = e;
    })), i;
  }
  captureEvent(e, t, n) {
    if (t && t.originalException && eN(t.originalException)) {
      eU && diagnosticsLogger.log(nc);
      return;
    }
    let r = t && t.event_id,
      i = (e.sdkProcessingMetadata || {}).capturedSpanScope;
    return this._process(this._captureEvent(e, t, i || n).then(e => {
      r = e;
    })), r;
  }
  captureSession(e) {
    "string" != typeof e.release ? eU && diagnosticsLogger.warn("Discarded session because of missing or non-string release") : (this.sendSession(e), eK(e, {
      init: !1
    }));
  }
  getDsn() {
    return this._dsn;
  }
  getOptions() {
    return this._options;
  }
  getSdkMetadata() {
    return this._options._metadata;
  }
  getTransport() {
    return this._transport;
  }
  flush(e) {
    let t = this._transport;
    return t ? (this.metricsAggregator && this.metricsAggregator.flush(), this._isClientDoneProcessing(e).then(n => t.flush(e).then(e => n && e))) : eq(!0);
  }
  close(e) {
    return this.flush(e).then(e => (this.getOptions().enabled = !1, this.metricsAggregator && this.metricsAggregator.close(), e));
  }
  getEventProcessors() {
    return this._eventProcessors;
  }
  addEventProcessor(e) {
    this._eventProcessors.push(e);
  }
  setupIntegrations(e) {
    (e && !this._integrationsInitialized || this._isEnabled() && !this._integrationsInitialized) && this._setupIntegrations();
  }
  init() {
    this._isEnabled() && this._setupIntegrations();
  }
  getIntegrationById(e) {
    return this.getIntegrationByName(e);
  }
  getIntegrationByName(e) {
    return this._integrations[e];
  }
  getIntegration(e) {
    try {
      return this._integrations[e.id] || null;
    } catch (t) {
      return eU && diagnosticsLogger.warn(`Cannot retrieve integration ${e.id} from the current Client`), null;
    }
  }
  addIntegration(e) {
    let t = this._integrations[e.name];
    tV(this, e, this._integrations), t || tH(this, [e]);
  }
  sendEvent(e, t = {}) {
    var n, r, i, o;
    let a, s, u, l;
    this.emit("beforeSendEvent", e, t);
    let c = (n = this._dsn, r = this._options._metadata, i = this._options.tunnel, a = nu(r), s = e.type && "replay_event" !== e.type ? e.type : "event", (o = r && r.sdk) && (e.sdk = e.sdk || {}, e.sdk.name = e.sdk.name || o.name, e.sdk.version = e.sdk.version || o.version, e.sdk.integrations = [...(e.sdk.integrations || []), ...(o.integrations || [])], e.sdk.packages = [...(e.sdk.packages || []), ...(o.packages || [])]), u = e.sdkProcessingMetadata && e.sdkProcessingMetadata.dynamicSamplingContext, l = {
      event_id: e.event_id,
      sent_at: new Date().toISOString(),
      ...(a && {
        sdk: a
      }),
      ...(!!i && n && {
        dsn: t1(n)
      }),
      ...(u && {
        trace: ej({
          ...u
        })
      })
    }, delete e.sdkProcessingMetadata, ni(l, [[{
      type: s
    }, e]]));
    for (let e of t.attachments || []) c = function (e, t) {
      let [n, r] = e;
      return [n, [...r, t]];
    }(c, function (e, t) {
      let n = "string" == typeof e.data ? na(e.data, t) : e.data;
      return [ej({
        type: "attachment",
        length: n.length,
        filename: e.filename,
        content_type: e.contentType,
        attachment_type: e.attachmentType
      }), n];
    }(e, this._options.transportOptions && this._options.transportOptions.textEncoder));
    let f = this._sendEnvelope(c);
    f && f.then(t => this.emit("afterSendEvent", e, t), null);
  }
  sendSession(e) {
    var t, n, r;
    let i,
      o = (t = this._dsn, n = this._options._metadata, r = this._options.tunnel, i = nu(n), ni({
        sent_at: new Date().toISOString(),
        ...(i && {
          sdk: i
        }),
        ...(!!r && t && {
          dsn: t1(t)
        })
      }, ["aggregates" in e ? [{
        type: "sessions"
      }, e] : [{
        type: "session"
      }, e.toJSON()]]));
    this._sendEnvelope(o);
  }
  recordDroppedEvent(e, t, n) {
    if (this._options.sendClientReports) {
      let r = "number" == typeof n ? n : 1,
        i = `${e}:${t}`;
      eU && diagnosticsLogger.log(`Recording outcome: "${i}"${r > 1 ? ` (${r} times)` : ""}`), this._outcomes[i] = (this._outcomes[i] || 0) + r;
    }
  }
  captureAggregateMetrics(e) {
    var t, n, r;
    let i, o;
    eU && diagnosticsLogger.log(`Flushing aggregated metrics, number of metrics: ${e.length}`);
    let a = (t = this._dsn, n = this._options._metadata, r = this._options.tunnel, i = {
      sent_at: new Date().toISOString()
    }, n && n.sdk && (i.sdk = {
      name: n.sdk.name,
      version: n.sdk.version
    }), r && t && (i.dsn = t1(t)), ni(i, [[{
      type: "statsd",
      length: (o = function (e) {
        let t = "";
        for (let n of e) {
          let e = Object.entries(n.tags),
            r = e.length > 0 ? `|#${e.map(([e, t]) => `${e}:${t}`).join(",")}` : "";
          t += `${n.name}@${n.unit}:${n.metric}|${n.metricType}${r}|T${n.timestamp}
`;
        }
        return t;
      }(e)).length
    }, o]]));
    this._sendEnvelope(a);
  }
  on(e, t) {
    this._hooks[e] || (this._hooks[e] = []), this._hooks[e].push(t);
  }
  emit(e, ...t) {
    this._hooks[e] && this._hooks[e].forEach(e => e(...t));
  }
  _setupIntegrations() {
    var e;
    let t,
      {
        integrations: n
      } = this._options;
    this._integrations = (e = this, t = {}, n.forEach(n => {
      n && tV(e, n, t);
    }), t), tH(this, n), this._integrationsInitialized = !0;
  }
  _updateSessionFromEvent(e, t) {
    let n = !1,
      r = !1,
      i = t.exception && t.exception.values;
    if (i) for (let e of (r = !0, i)) {
      let t = e.mechanism;
      if (t && !1 === t.handled) {
        n = !0;
        break;
      }
    }
    let o = "ok" === e.status;
    (o && 0 === e.errors || o && n) && (eK(e, {
      ...(n && {
        status: "crashed"
      }),
      errors: e.errors || Number(r || n)
    }), this.captureSession(e));
  }
  _isClientDoneProcessing(e) {
    return new eH(t => {
      let n = 0,
        r = setInterval(() => {
          0 == this._numProcessing ? (clearInterval(r), t(!0)) : (n += 1, e && n >= e && (clearInterval(r), t(!1)));
        }, 1);
    });
  }
  _isEnabled() {
    return !1 !== this.getOptions().enabled && void 0 !== this._transport;
  }
  _prepareEvent(t, n, r, i = th()) {
    let o = this.getOptions(),
      a = Object.keys(this._integrations);
    return !n.integrations && a.length > 0 && (n.integrations = a), this.emit("preprocessEvent", t, n), function (t, n, r, i, o, a) {
      var s, u;
      let {
          normalizeDepth: l = 3,
          normalizeMaxBreadth: c = 1e3
        } = t,
        f = {
          ...n,
          event_id: n.event_id || r.event_id || eC(),
          timestamp: n.timestamp || eF()
        },
        d = r.integrations || t.integrations.map(e => e.name);
      (function (e, t) {
        let {
          environment: n,
          release: r,
          dist: i,
          maxValueLength: o = 250
        } = t;
        "environment" in e || (e.environment = "environment" in t ? n : X), void 0 === e.release && void 0 !== r && (e.release = r), void 0 === e.dist && void 0 !== i && (e.dist = i), e.message && (e.message = eb(e.message, o));
        let a = e.exception && e.exception.values && e.exception.values[0];
        a && a.value && (a.value = eb(a.value, o));
        let s = e.request;
        s && s.url && (s.url = eb(s.url, o));
      })(f, t), s = f, (u = d).length > 0 && (s.sdk = s.sdk || {}, s.sdk.integrations = [...(s.sdk.integrations || []), ...u]), void 0 === n.type && function (e, t) {
        let n,
          r = Y._sentryDebugIds;
        if (!r) return;
        let i = tE.get(t);
        i ? n = i : (n = new Map(), tE.set(t, n));
        let o = Object.keys(r).reduce((e, i) => {
          let o,
            a = n.get(i);
          a ? o = a : (o = t(i), n.set(i, o));
          for (let t = o.length - 1; t >= 0; t--) {
            let n = o[t];
            if (n.filename) {
              e[n.filename] = r[i];
              break;
            }
          }
          return e;
        }, {});
        try {
          e.exception.values.forEach(e => {
            e.stacktrace.frames.forEach(e => {
              e.filename && (e.debug_id = o[e.filename]);
            });
          });
        } catch (e) {}
      }(f, t.stackParser);
      let h = function (e, t) {
        if (!t) return e;
        let n = e ? e.clone() : new to();
        return n.update(t), n;
      }(i, r.captureContext);
      r.mechanism && eD(f, r.mechanism);
      let p = o && o.getEventProcessors ? o.getEventProcessors() : [],
        g = (!e && (e = new to()), e).getScopeData();
      a && tr(g, a.getScopeData()), h && tr(g, h.getScopeData());
      let m = [...(r.attachments || []), ...g.attachments];
      return m.length && (r.attachments = m), tn(f, g), e$([...p, ...eV(), ...g.eventProcessors], f, r).then(e => (e && function (e) {
        let t = {};
        try {
          e.exception.values.forEach(e => {
            e.stacktrace.frames.forEach(e => {
              e.debug_id && (e.abs_path ? t[e.abs_path] = e.debug_id : e.filename && (t[e.filename] = e.debug_id), delete e.debug_id);
            });
          });
        } catch (e) {}
        if (0 === Object.keys(t).length) return;
        e.debug_meta = e.debug_meta || {}, e.debug_meta.images = e.debug_meta.images || [];
        let n = e.debug_meta.images;
        Object.keys(t).forEach(e => {
          n.push({
            type: "sourcemap",
            code_file: e,
            debug_id: t[e]
          });
        });
      }(e), "number" == typeof l && l > 0) ? function (e, t, n) {
        if (!e) return null;
        let r = {
          ...e,
          ...(e.breadcrumbs && {
            breadcrumbs: e.breadcrumbs.map(e => ({
              ...e,
              ...(e.data && {
                data: t_(e.data, t, n)
              })
            }))
          }),
          ...(e.user && {
            user: t_(e.user, t, n)
          }),
          ...(e.contexts && {
            contexts: t_(e.contexts, t, n)
          }),
          ...(e.extra && {
            extra: t_(e.extra, t, n)
          })
        };
        return e.contexts && e.contexts.trace && r.contexts && (r.contexts.trace = e.contexts.trace, e.contexts.trace.data && (r.contexts.trace.data = t_(e.contexts.trace.data, t, n))), e.spans && (r.spans = e.spans.map(e => {
          let r = e9(e).data;
          return r && (e.data = t_(r, t, n)), e;
        })), r;
      }(e, l, c) : e);
    }(o, t, n, r, this, i).then(e => {
      if (null === e) return e;
      let t = {
        ...i.getPropagationContext(),
        ...(r ? r.getPropagationContext() : void 0)
      };
      if (!(e.contexts && e.contexts.trace) && t) {
        let {
          traceId: n,
          spanId: i,
          parentSpanId: o,
          dsc: a
        } = t;
        e.contexts = {
          trace: {
            trace_id: n,
            span_id: i,
            parent_span_id: o
          },
          ...e.contexts
        }, e.sdkProcessingMetadata = {
          dynamicSamplingContext: a || te(n, this, r),
          ...e.sdkProcessingMetadata
        };
      }
      return e;
    });
  }
  _captureEvent(e, t = {}, n) {
    return this._processEvent(e, t, n).then(e => e.event_id, e => {
      eU && ("log" === e.logLevel ? diagnosticsLogger.log(e.message) : diagnosticsLogger.warn(e));
    });
  }
  _processEvent(e, t, n) {
    let r = this.getOptions(),
      {
        sampleRate: i
      } = r,
      o = nh(e),
      a = nd(e),
      s = e.type || "error",
      u = `before send for type \`${s}\``;
    if (a && "number" == typeof i && Math.random() > i) return this.recordDroppedEvent("sample_rate", "error", e), eW(new nl(`Discarding event because it's not included in the random sample (sampling rate = ${i})`, "log"));
    let l = "replay_event" === s ? "replay" : s,
      c = (e.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
    return this._prepareEvent(e, t, n, c).then(n => {
      if (null === n) throw this.recordDroppedEvent("event_processor", l, e), new nl("An event processor returned `null`, will not send event.", "log");
      return t.data && !0 === t.data.__sentry__ ? n : function (e, t) {
        let n = `${t} must return \`null\` or a valid event.`;
        if (eu(e)) return e.then(e => {
          if (!ea(e) && null !== e) throw new nl(n);
          return e;
        }, e => {
          throw new nl(`${t} rejected with ${e}`);
        });
        if (!ea(e) && null !== e) throw new nl(n);
        return e;
      }(function (e, t, n) {
        let {
          beforeSend: r,
          beforeSendTransaction: i
        } = e;
        if (nd(t) && r) return r(t, n);
        if (nh(t) && i) {
          if (t.spans) {
            let e = t.spans.length;
            t.sdkProcessingMetadata = {
              ...t.sdkProcessingMetadata,
              spanCountBeforeProcessing: e
            };
          }
          return i(t, n);
        }
        return t;
      }(r, n, t), u);
    }).then(r => {
      if (null === r) {
        if (this.recordDroppedEvent("before_send", l, e), o) {
          let t = 1 + (e.spans || []).length;
          this.recordDroppedEvent("before_send", "span", t);
        }
        throw new nl(`${u} returned \`null\`, will not send event.`, "log");
      }
      let i = n && n.getSession();
      if (!o && i && this._updateSessionFromEvent(i, r), o) {
        let e = (r.sdkProcessingMetadata && r.sdkProcessingMetadata.spanCountBeforeProcessing || 0) - (r.spans ? r.spans.length : 0);
        e > 0 && this.recordDroppedEvent("before_send", "span", e);
      }
      let a = r.transaction_info;
      return o && a && r.transaction !== e.transaction && (r.transaction_info = {
        ...a,
        source: "custom"
      }), this.sendEvent(r, t), r;
    }).then(null, e => {
      if (e instanceof nl) throw e;
      throw this.captureException(e, {
        data: {
          __sentry__: !0
        },
        originalException: e
      }), new nl(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${e}`);
    });
  }
  _process(e) {
    this._numProcessing++, e.then(e => (this._numProcessing--, e), e => (this._numProcessing--, e));
  }
  _sendEnvelope(e) {
    if (this.emit("beforeEnvelope", e), this._isEnabled() && this._transport) return this._transport.send(e).then(null, e => {
      eU && diagnosticsLogger.error("Error while sending event:", e);
    });
    eU && diagnosticsLogger.error("Transport disabled");
  }
  _clearOutcomes() {
    let e = this._outcomes;
    return this._outcomes = {}, Object.keys(e).map(t => {
      let [n, r] = t.split(":");
      return {
        reason: n,
        category: r,
        quantity: e[t]
      };
    });
  }
}
function nd(e) {
  return void 0 === e.type;
}
function nh(e) {
  return "transaction" === e.type;
}
function np(e, t, n = [t], r = "npm") {
  let i = e._metadata || {};
  i.sdk || (i.sdk = {
    name: `sentry.javascript.${t}`,
    packages: n.map(e => ({
      name: `${r}:@sentry/${e}`,
      version: ts
    })),
    version: ts
  }), e._metadata = i;
}
let ng = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__;
function nm(e, t) {
  var n;
  let r,
    i = ny(e, t),
    o = {
      type: t && t.name,
      value: (r = (n = t) && n.message) ? r.error && "string" == typeof r.error.message ? r.error.message : r : "No error message"
    };
  return i.length && (o.stacktrace = {
    frames: i
  }), void 0 === o.type && "" === o.value && (o.value = "Unrecoverable error caught"), o;
}
function nv(e, t) {
  return {
    exception: {
      values: [nm(e, t)]
    }
  };
}
function ny(e, t) {
  let n = t.stacktrace || t.stack || "",
    r = function (e) {
      if (e) {
        if ("number" == typeof e.framesToPop) return e.framesToPop;
        if (nb.test(e.message)) return 1;
      }
      return 0;
    }(t);
  try {
    return e(n, r);
  } catch (e) {}
  return [];
}
let nb = /Minified React error #\d+;/i;
function nw(e, t, n, r, i) {
  let o;
  if (et(t) && t.error) return nv(e, t.error);
  if (en(t) || ee(t, "DOMException")) {
    if ("stack" in t) o = nv(e, t);else {
      let i = t.name || (en(t) ? "DOMError" : "DOMException"),
        a = t.message ? `${i}: ${t.message}` : i;
      eM(o = n_(e, a, n, r), a);
    }
    return "code" in t && (o.tags = {
      ...o.tags,
      "DOMException.code": `${t.code}`
    }), o;
  }
  return isErrorLike(t) ? nv(e, t) : (ea(t) || es(t) ? eD(o = function (e, t, n, r) {
    let i = getClient(),
      o = i && i.getOptions().normalizeDepth,
      a = {
        exception: {
          values: [{
            type: es(t) ? t.constructor.name : r ? "UnhandledRejection" : "Error",
            value: function (e, {
              isUnhandledRejection: t
            }) {
              let n = function (e, t = 40) {
                  let n = Object.keys(eP(e));
                  if (n.sort(), !n.length) return "[object has no keys]";
                  if (n[0].length >= t) return eb(n[0], t);
                  for (let e = n.length; e > 0; e--) {
                    let r = n.slice(0, e).join(", ");
                    if (!(r.length > t)) {
                      if (e === n.length) return r;
                      return eb(r, t);
                    }
                  }
                  return "";
                }(e),
                r = t ? "promise rejection" : "exception";
              if (et(e)) return `Event \`ErrorEvent\` captured as ${r} with message \`${e.message}\``;
              if (es(e)) {
                let t = function (e) {
                  try {
                    let t = Object.getPrototypeOf(e);
                    return t ? t.constructor.name : void 0;
                  } catch (e) {}
                }(e);
                return `Event \`${t}\` (type=${e.type}) captured as ${r}`;
              }
              return `Object captured as ${r} with keys: ${n}`;
            }(t, {
              isUnhandledRejection: r
            })
          }]
        },
        extra: {
          __serialized__: function e(t, n = 3, r = 102400) {
            let i = t_(t, n);
            return ~-encodeURI(JSON.stringify(i)).split(/%..|./).length > r ? e(t, n - 1, r) : i;
          }(t, o)
        }
      };
    if (n) {
      let t = ny(e, n);
      t.length && (a.exception.values[0].stacktrace = {
        frames: t
      });
    }
    return a;
  }(e, t, n, i), {
    synthetic: !0
  }) : (eM(o = n_(e, t, n, r), `${t}`, void 0), eD(o, {
    synthetic: !0
  })), o);
}
function n_(e, t, n, r) {
  let i = {};
  if (r && n) {
    let r = ny(e, n);
    r.length && (i.exception = {
      values: [{
        value: t,
        stacktrace: {
          frames: r
        }
      }]
    });
  }
  if (ei(t)) {
    let {
      __sentry_template_string__: e,
      __sentry_template_values__: n
    } = t;
    return i.logentry = {
      message: e,
      params: n
    }, i;
  }
  return i.message = t, i;
}
let nE = 0;
function nS(e, t = {}, n) {
  if ("function" != typeof e) return e;
  try {
    let t = e.__sentry_wrapped__;
    if (t) if ("function" == typeof t) return t;else return e;
    if (eO(e)) return e;
  } catch (t) {
    return e;
  }
  let r = function () {
    let r = Array.prototype.slice.call(arguments);
    try {
      n && "function" == typeof n && n.apply(this, arguments);
      let i = r.map(e => nS(e, t));
      return e.apply(this, i);
    } catch (e) {
      throw nE++, setTimeout(() => {
        nE--;
      }), withScope(n => {
        n.addEventProcessor(e => (t.mechanism && (eM(e, void 0, void 0), eD(e, t.mechanism)), e.extra = {
          ...e.extra,
          arguments: r
        }, e)), captureException(e);
      }), e;
    }
  };
  try {
    for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (r[t] = e[t]);
  } catch (e) {}
  ex(r, e), eS(e, "__sentry_wrapped__", r);
  try {
    Object.getOwnPropertyDescriptor(r, "name").configurable && Object.defineProperty(r, "name", {
      get: () => e.name
    });
  } catch (e) {}
  return r;
}
class nx extends nf {
  constructor(e) {
    np(e, "browser", ["browser"], Y.SENTRY_SDK_SOURCE || "npm"), super(e), e.sendClientReports && Y.document && Y.document.addEventListener("visibilitychange", () => {
      "hidden" === Y.document.visibilityState && this._flushOutcomes();
    });
  }
  eventFromException(e, t) {
    var n, r;
    let i;
    return n = this._options.stackParser, r = this._options.attachStacktrace, eD(i = nw(n, e, t && t.syntheticException || void 0, r)), i.level = "error", t && t.event_id && (i.event_id = t.event_id), eq(i);
  }
  eventFromMessage(e, t = "info", n) {
    return function (e, t, n = "info", r, i) {
      let o = n_(e, t, r && r.syntheticException || void 0, i);
      return o.level = n, r && r.event_id && (o.event_id = r.event_id), eq(o);
    }(this._options.stackParser, e, t, n, this._options.attachStacktrace);
  }
  captureUserFeedback(e) {
    if (!this._isEnabled()) {
      ng && diagnosticsLogger.warn("SDK not enabled, will not capture user feedback.");
      return;
    }
    let t = function (e, {
      metadata: t,
      tunnel: n,
      dsn: r
    }) {
      return ni({
        event_id: e.event_id,
        sent_at: new Date().toISOString(),
        ...(t && t.sdk && {
          sdk: {
            name: t.sdk.name,
            version: t.sdk.version
          }
        }),
        ...(!!n && !!r && {
          dsn: t1(r)
        })
      }, [[{
        type: "user_report"
      }, e]]);
    }(e, {
      metadata: this.getSdkMetadata(),
      dsn: this.getDsn(),
      tunnel: this.getOptions().tunnel
    });
    this._sendEnvelope(t);
  }
  _prepareEvent(e, t, n) {
    return e.platform = e.platform || "javascript", super._prepareEvent(e, t, n);
  }
  _flushOutcomes() {
    var e;
    let t = this._clearOutcomes();
    if (0 === t.length) {
      ng && diagnosticsLogger.log("No outcomes to send");
      return;
    }
    if (!this._dsn) {
      ng && diagnosticsLogger.log("No dsn provided, will not send outcomes");
      return;
    }
    ng && diagnosticsLogger.log("Sending outcomes:", t);
    let n = ni((e = this._options.tunnel && t1(this._dsn)) ? {
      dsn: e
    } : {}, [[{
      type: "client_report"
    }, {
      timestamp: eF(),
      discarded_events: t
    }]]);
    this._sendEnvelope(n);
  }
}
function nO() {
  "console" in Y && eg.forEach(function (e) {
    e in Y.console && eE(Y.console, e, function (t) {
      return em[e] = t, function (...t) {
        nt("console", {
          args: t,
          level: e
        });
        let n = em[e];
        n && n.apply(Y.console, t);
      };
    });
  });
}
function nP() {
  if (!Y.document) return;
  let e = nt.bind(null, "dom"),
    t = nk(e, !0);
  Y.document.addEventListener("click", t, !1), Y.document.addEventListener("keypress", t, !1), ["EventTarget", "Node"].forEach(t => {
    let n = Y[t] && Y[t].prototype;
    n && n.hasOwnProperty && n.hasOwnProperty("addEventListener") && (eE(n, "addEventListener", function (t) {
      return function (n, r, i) {
        if ("click" === n || "keypress" == n) try {
          let r = this.__sentry_instrumentation_handlers__ = this.__sentry_instrumentation_handlers__ || {},
            o = r[n] = r[n] || {
              refCount: 0
            };
          if (!o.handler) {
            let r = nk(e);
            o.handler = r, t.call(this, n, r, i);
          }
          o.refCount++;
        } catch (e) {}
        return t.call(this, n, r, i);
      };
    }), eE(n, "removeEventListener", function (e) {
      return function (t, n, r) {
        if ("click" === t || "keypress" == t) try {
          let n = this.__sentry_instrumentation_handlers__ || {},
            i = n[t];
          i && (i.refCount--, i.refCount <= 0 && (e.call(this, t, i.handler, r), i.handler = void 0, delete n[t]), 0 === Object.keys(n).length && delete this.__sentry_instrumentation_handlers__);
        } catch (e) {}
        return e.call(this, t, n, r);
      };
    }));
  });
}
function nk(e, t = !1) {
  return n => {
    var a;
    if (!n || n._sentryCaptured) return;
    let s = function (e) {
      try {
        return e.target;
      } catch (e) {
        return null;
      }
    }(n);
    if (a = n.type, "keypress" === a && (!s || !s.tagName || "INPUT" !== s.tagName && "TEXTAREA" !== s.tagName && !s.isContentEditable && 1)) return;
    eS(n, "_sentryCaptured", !0), s && !s._sentryId && eS(s, "_sentryId", eC());
    let u = "keypress" === n.type ? "input" : n.type;
    !function (e) {
      if (e.type !== i) return !1;
      try {
        if (!e.target || e.target._sentryId !== o) return !1;
      } catch (e) {}
      return !0;
    }(n) && (e({
      event: n,
      name: u,
      global: t
    }), i = n.type, o = s ? s._sentryId : void 0), clearTimeout(r), r = Y.setTimeout(() => {
      o = void 0, i = void 0;
    }, 1e3);
  };
}
let nA = "__sentry_xhr_v3__";
function nj(e) {
  t7("xhr", e), ne("xhr", nC);
}
function nC() {
  if (!Y.XMLHttpRequest) return;
  let e = XMLHttpRequest.prototype;
  eE(e, "open", function (e) {
    return function (...t) {
      let n = Date.now(),
        r = er(t[0]) ? t[0].toUpperCase() : void 0,
        i = function (e) {
          if (er(e)) return e;
          try {
            return e.toString();
          } catch (e) {}
        }(t[1]);
      if (!r || !i) return e.apply(this, t);
      this[nA] = {
        method: r,
        url: i,
        request_headers: {}
      }, "POST" === r && i.match(/sentry_key/) && (this.__sentry_own_request__ = !0);
      let o = () => {
        let e = this[nA];
        if (e && 4 === this.readyState) {
          try {
            e.status_code = this.status;
          } catch (e) {}
          nt("xhr", {
            args: [r, i],
            endTimestamp: Date.now(),
            startTimestamp: n,
            xhr: this
          });
        }
      };
      return "onreadystatechange" in this && "function" == typeof this.onreadystatechange ? eE(this, "onreadystatechange", function (e) {
        return function (...t) {
          return o(), e.apply(this, t);
        };
      }) : this.addEventListener("readystatechange", o), eE(this, "setRequestHeader", function (e) {
        return function (...t) {
          let [n, r] = t,
            i = this[nA];
          return i && er(n) && er(r) && (i.request_headers[n.toLowerCase()] = r), e.apply(this, t);
        };
      }), e.apply(this, t);
    };
  }), eE(e, "send", function (e) {
    return function (...t) {
      let n = this[nA];
      return n && (void 0 !== t[0] && (n.body = t[0]), nt("xhr", {
        args: [n.method, n.url],
        startTimestamp: Date.now(),
        xhr: this
      })), e.apply(this, t);
    };
  });
}
function nT(e) {
  let t = "fetch";
  t7(t, e), ne(t, nR);
}
function nR() {
  (function () {
    if ("string" == typeof EdgeRuntime) return !0;
    if (!t4()) return !1;
    if (t6(Y.fetch)) return !0;
    let e = !1,
      t = Y.document;
    if (t && "function" == typeof t.createElement) try {
      let n = t.createElement("iframe");
      n.hidden = !0, t.head.appendChild(n), n.contentWindow && n.contentWindow.fetch && (e = t6(n.contentWindow.fetch)), t.head.removeChild(n);
    } catch (e) {
      ep && diagnosticsLogger.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", e);
    }
    return e;
  })() && eE(Y, "fetch", function (e) {
    return function (...t) {
      let {
          method: n,
          url: r
        } = function (e) {
          if (0 === e.length) return {
            method: "GET",
            url: ""
          };
          if (2 === e.length) {
            let [t, n] = e;
            return {
              url: nD(t),
              method: nM(n, "method") ? String(n.method).toUpperCase() : "GET"
            };
          }
          let t = e[0];
          return {
            url: nD(t),
            method: nM(t, "method") ? String(t.method).toUpperCase() : "GET"
          };
        }(t),
        i = {
          args: t,
          fetchData: {
            method: n,
            url: r
          },
          startTimestamp: Date.now()
        };
      return nt("fetch", {
        ...i
      }), e.apply(Y, t).then(e => (nt("fetch", {
        ...i,
        endTimestamp: Date.now(),
        response: e
      }), e), e => {
        throw nt("fetch", {
          ...i,
          endTimestamp: Date.now(),
          error: e
        }), e;
      });
    };
  });
}
function nM(e, t) {
  return !!e && "object" == typeof e && !!e[t];
}
function nD(e) {
  return "string" == typeof e ? e : e ? nM(e, "url") ? e.url : e.toString ? e.toString() : "" : "";
}
let nN = ["fatal", "error", "warning", "log", "info", "debug"];
function nI(e) {
  if (!e) return {};
  let t = e.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
  if (!t) return {};
  let n = t[6] || "",
    r = t[8] || "";
  return {
    host: t[4],
    path: t[5],
    protocol: t[2],
    search: n,
    hash: r,
    relative: t[5] + n + r
  };
}
let nF = "Breadcrumbs",
  nL = (e = {}) => {
    let t = {
      console: !0,
      dom: !0,
      fetch: !0,
      history: !0,
      sentry: !0,
      xhr: !0,
      ...e
    };
    return {
      name: nF,
      setupOnce() {},
      setup(e) {
        var n, r, i, o, a, s, u;
        let l;
        t.console && (n = e, t7(l = "console", function (e) {
          var t;
          if (getClient() !== n) return;
          let r = {
            category: "console",
            data: {
              arguments: e.args,
              logger: "console"
            },
            level: "warn" === (t = e.level) ? "warning" : nN.includes(t) ? t : "log",
            message: ew(e.args, " ")
          };
          if ("assert" === e.level) if (!1 !== e.args[0]) return;else r.message = `Assertion failed: ${ew(e.args.slice(1), " ") || "console.assert"}`, r.data.arguments = e.args.slice(1);
          tP(r, {
            input: e.args,
            level: e.level
          });
        }), ne(l, nO)), t.dom && (t7("dom", (r = e, i = t.dom, function (e) {
          let t, n;
          if (getClient() !== r) return;
          let o = "object" == typeof i ? i.serializeAttribute : void 0,
            a = "object" == typeof i && "number" == typeof i.maxStringLength ? i.maxStringLength : void 0;
          a && a > 1024 && (ng && diagnosticsLogger.warn(`\`dom.maxStringLength\` cannot exceed 1024, but a value of ${a} was configured. Sentry will use 1024 instead.`), a = 1024), "string" == typeof o && (o = [o]);
          try {
            var s;
            let r = e.event,
              i = (s = r) && s.target ? r.target : r;
            t = ed(i, {
              keyAttrs: o,
              maxStringLength: a
            }), n = eh(i);
          } catch (e) {
            t = "<unknown>";
          }
          if (0 === t.length) return;
          let u = {
            category: `ui.${e.name}`,
            message: t
          };
          n && (u.data = {
            "ui.component_name": n
          }), tP(u, {
            event: e.event,
            name: e.name,
            global: e.global
          });
        })), ne("dom", nP)), t.xhr && nj((o = e, function (e) {
          if (getClient() !== o) return;
          let {
              startTimestamp: t,
              endTimestamp: n
            } = e,
            r = e.xhr[nA];
          if (!t || !n || !r) return;
          let {
            method: i,
            url: a,
            status_code: s,
            body: u
          } = r;
          tP({
            category: "xhr",
            data: {
              method: i,
              url: a,
              status_code: s
            },
            type: "http"
          }, {
            xhr: e.xhr,
            input: u,
            startTimestamp: t,
            endTimestamp: n
          });
        })), t.fetch && nT((a = e, function (e) {
          if (getClient() !== a) return;
          let {
            startTimestamp: t,
            endTimestamp: n
          } = e;
          if (n && (!e.fetchData.url.match(/sentry_key/) || "POST" !== e.fetchData.method)) if (e.error) tP({
            category: "fetch",
            data: e.fetchData,
            level: "error",
            type: "http"
          }, {
            data: e.error,
            input: e.args,
            startTimestamp: t,
            endTimestamp: n
          });else {
            let r = e.response;
            tP({
              category: "fetch",
              data: {
                ...e.fetchData,
                status_code: r && r.status
              },
              type: "http"
            }, {
              input: e.args,
              response: r,
              startTimestamp: t,
              endTimestamp: n
            });
          }
        })), t.history && nn((s = e, function (e) {
          if (getClient() !== s) return;
          let t = e.from,
            n = e.to,
            r = nI(Y.location.href),
            i = t ? nI(t) : void 0,
            o = nI(n);
          i && i.path || (i = r), r.protocol === o.protocol && r.host === o.host && (n = o.relative), r.protocol === i.protocol && r.host === i.host && (t = i.relative), tP({
            category: "navigation",
            data: {
              from: t,
              to: n
            }
          });
        })), t.sentry && e.on && e.on("beforeSendEvent", (u = e, function (e) {
          getClient() === u && tP({
            category: `sentry.${"transaction" === e.type ? "transaction" : "event"}`,
            event_id: e.event_id,
            level: e.level,
            message: eR(e)
          }, {
            event: e
          });
        }));
      }
    };
  };
tz(nF, nL);
let nB = "Dedupe",
  nU = () => {
    let e;
    return {
      name: nB,
      setupOnce() {},
      processEvent(t) {
        if (t.type) return t;
        try {
          var n, r, i, o, a, s;
          let u, l, c, f;
          if (n = t, (r = e) && (i = n, o = r, u = i.message, l = o.message, (u || l) && (!u || l) && (u || !l) && u === l && nW(i, o) && nq(i, o) && 1 || (a = n, s = r, c = nH(s), f = nH(a), c && f && c.type === f.type && c.value === f.value && nW(a, s) && nq(a, s)))) return ng && diagnosticsLogger.warn("Event dropped due to being a duplicate of previously captured event."), null;
        } catch (e) {}
        return e = t;
      }
    };
  };
function nq(e, t) {
  let n = nV(e),
    r = nV(t);
  if (!n && !r) return !0;
  if (n && !r || !n && r || r.length !== n.length) return !1;
  for (let e = 0; e < r.length; e++) {
    let t = r[e],
      i = n[e];
    if (t.filename !== i.filename || t.lineno !== i.lineno || t.colno !== i.colno || t.function !== i.function) return !1;
  }
  return !0;
}
function nW(e, t) {
  let n = e.fingerprint,
    r = t.fingerprint;
  if (!n && !r) return !0;
  if (n && !r || !n && r) return !1;
  try {
    return n.join("") === r.join("");
  } catch (e) {
    return !1;
  }
}
function nH(e) {
  return e.exception && e.exception.values && e.exception.values[0];
}
function nV(e) {
  let t = e.exception;
  if (t) try {
    return t.values[0].stacktrace.frames;
  } catch (e) {}
}
tz(nB, nU);
let nz = null;
function n$(e) {
  let t = "error";
  t7(t, e), ne(t, nG);
}
function nG() {
  nz = Y.onerror, Y.onerror = function (e, t, n, r, i) {
    return nt("error", {
      column: r,
      error: i,
      line: n,
      msg: e,
      url: t
    }), !!nz && !nz.__SENTRY_LOADER__ && nz.apply(this, arguments);
  }, Y.onerror.__SENTRY_INSTRUMENTED__ = !0;
}
let nK = null;
function nY(e) {
  let t = "unhandledrejection";
  t7(t, e), ne(t, nQ);
}
function nQ() {
  nK = Y.onunhandledrejection, Y.onunhandledrejection = function (e) {
    return nt("unhandledrejection", e), !nK || !!nK.__SENTRY_LOADER__ || nK.apply(this, arguments);
  }, Y.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0;
}
let nX = "GlobalHandlers",
  nJ = (e = {}) => {
    let t = {
      onerror: !0,
      onunhandledrejection: !0,
      ...e
    };
    return {
      name: nX,
      setupOnce() {
        Error.stackTraceLimit = 50;
      },
      setup(e) {
        var n, r;
        t.onerror && (n = e, n$(e => {
          var t, r, i, o;
          let a,
            s,
            u,
            {
              stackParser: l,
              attachStacktrace: c
            } = n1();
          if (getClient() !== n || nE > 0) return;
          let {
              msg: f,
              url: d,
              line: h,
              column: p,
              error: g
            } = e,
            m = void 0 === g && er(f) ? (t = f, r = d, i = h, o = p, a = et(t) ? t.message : t, s = "Error", (u = a.match(/^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i)) && (s = u[1], a = u[2]), nZ({
              exception: {
                values: [{
                  type: s,
                  value: a
                }]
              }
            }, r, i, o)) : nZ(nw(l, g || f, void 0, c, !1), d, h, p);
          m.level = "error", tO(m, {
            originalException: g,
            mechanism: {
              handled: !1,
              type: "onerror"
            }
          });
        }), n0("onerror")), t.onunhandledrejection && (r = e, nY(e => {
          var t;
          let {
            stackParser: n,
            attachStacktrace: i
          } = n1();
          if (getClient() !== r || nE > 0) return;
          let o = function (e) {
              if (eo(e)) return e;
              try {
                if ("reason" in e) return e.reason;
                if ("detail" in e && "reason" in e.detail) return e.detail.reason;
              } catch (e) {}
              return e;
            }(e),
            a = eo(o) ? (t = o, {
              exception: {
                values: [{
                  type: "UnhandledRejection",
                  value: `Non-Error promise rejection captured with value: ${String(t)}`
                }]
              }
            }) : nw(n, o, void 0, i, !0);
          a.level = "error", tO(a, {
            originalException: o,
            mechanism: {
              handled: !1,
              type: "onunhandledrejection"
            }
          });
        }), n0("onunhandledrejection"));
      }
    };
  };
function nZ(e, t, n, r) {
  let i = e.exception = e.exception || {},
    o = i.values = i.values || [],
    a = o[0] = o[0] || {},
    s = a.stacktrace = a.stacktrace || {},
    u = s.frames = s.frames || [],
    l = isNaN(parseInt(r, 10)) ? void 0 : r,
    c = isNaN(parseInt(n, 10)) ? void 0 : n,
    f = er(t) && t.length > 0 ? t : function () {
      try {
        return Y.document.location.href;
      } catch (e) {
        return "";
      }
    }();
  return 0 === u.length && u.push({
    colno: l,
    filename: f,
    function: "?",
    in_app: !0,
    lineno: c
  }), e;
}
function n0(e) {
  ng && diagnosticsLogger.log(`Global Handler attached: ${e}`);
}
function n1() {
  let e = getClient();
  return e && e.getOptions() || {
    stackParser: () => [],
    attachStacktrace: !1
  };
}
tz(nX, nJ);
let n2 = "HttpContext",
  n5 = () => ({
    name: n2,
    setupOnce() {},
    preprocessEvent(e) {
      if (!Y.navigator && !Y.location && !Y.document) return;
      let t = e.request && e.request.url || Y.location && Y.location.href,
        {
          referrer: n
        } = Y.document || {},
        {
          userAgent: r
        } = Y.navigator || {},
        i = {
          ...(e.request && e.request.headers),
          ...(n && {
            Referer: n
          }),
          ...(r && {
            "User-Agent": r
          })
        },
        o = {
          ...e.request,
          ...(t && {
            url: t
          }),
          headers: i
        };
      e.request = o;
    }
  });
function n3(e, t) {
  e.mechanism = e.mechanism || {
    type: "generic",
    handled: !0
  }, e.mechanism = {
    ...e.mechanism,
    ...("AggregateError" === e.type && {
      is_exception_group: !0
    }),
    exception_id: t
  };
}
function n4(e, t, n, r) {
  e.mechanism = e.mechanism || {
    type: "generic",
    handled: !0
  }, e.mechanism = {
    ...e.mechanism,
    type: "chained",
    source: t,
    exception_id: n,
    parent_id: r
  };
}
tz(n2, n5);
let n6 = "LinkedErrors",
  n8 = (e = {}) => {
    let t = e.limit || 5,
      n = e.key || "cause";
    return {
      name: n6,
      setupOnce() {},
      preprocessEvent(e, r, i) {
        let o = i.getOptions();
        !function (e, t, n = 250, r, i, o, a) {
          var s, u;
          if (!o.exception || !o.exception.values || !a || !ec(a.originalException, Error)) return;
          let l = o.exception.values.length > 0 ? o.exception.values[o.exception.values.length - 1] : void 0;
          l && (o.exception.values = (s = function e(t, n, r, i, o, a, s, u) {
            if (a.length >= r + 1) return a;
            let l = [...a];
            if (ec(i[o], Error)) {
              n3(s, u);
              let a = t(n, i[o]),
                c = l.length;
              n4(a, o, c, u), l = e(t, n, r, i[o], o, [a, ...l], a, c);
            }
            return Array.isArray(i.errors) && i.errors.forEach((i, a) => {
              if (ec(i, Error)) {
                n3(s, u);
                let c = t(n, i),
                  f = l.length;
                n4(c, `errors[${a}]`, f, u), l = e(t, n, r, i, o, [c, ...l], c, f);
              }
            }), l;
          }(e, t, i, a.originalException, r, o.exception.values, l, 0), u = n, s.map(e => (e.value && (e.value = eb(e.value, u)), e))));
        }(nm, o.stackParser, o.maxValueLength, n, t, e, r);
      }
    };
  };
tz(n6, n8);
let n9 = ["EventTarget", "Window", "Node", "ApplicationCache", "AudioTrackList", "BroadcastChannel", "ChannelMergerNode", "CryptoOperation", "EventSource", "FileReader", "HTMLUnknownElement", "IDBDatabase", "IDBRequest", "IDBTransaction", "KeyOperation", "MediaController", "MessagePort", "ModalWindow", "Notification", "SVGElementInstance", "Screen", "SharedWorker", "TextTrack", "TextTrackCue", "TextTrackList", "WebSocket", "WebSocketWorker", "Worker", "XMLHttpRequest", "XMLHttpRequestEventTarget", "XMLHttpRequestUpload"],
  n7 = "TryCatch",
  re = (e = {}) => {
    let t = {
      XMLHttpRequest: !0,
      eventTarget: !0,
      requestAnimationFrame: !0,
      setInterval: !0,
      setTimeout: !0,
      ...e
    };
    return {
      name: n7,
      setupOnce() {
        t.setTimeout && eE(Y, "setTimeout", rt), t.setInterval && eE(Y, "setInterval", rt), t.requestAnimationFrame && eE(Y, "requestAnimationFrame", rn), t.XMLHttpRequest && "XMLHttpRequest" in Y && eE(XMLHttpRequest.prototype, "send", rr);
        let e = t.eventTarget;
        e && (Array.isArray(e) ? e : n9).forEach(ri);
      }
    };
  };
function rt(e) {
  return function (...t) {
    let n = t[0];
    return t[0] = nS(n, {
      mechanism: {
        data: {
          function: tw(e)
        },
        handled: !1,
        type: "instrument"
      }
    }), e.apply(this, t);
  };
}
function rn(e) {
  return function (t) {
    return e.apply(this, [nS(t, {
      mechanism: {
        data: {
          function: "requestAnimationFrame",
          handler: tw(e)
        },
        handled: !1,
        type: "instrument"
      }
    })]);
  };
}
function rr(e) {
  return function (...t) {
    let n = this;
    return ["onload", "onerror", "onprogress", "onreadystatechange"].forEach(e => {
      e in n && "function" == typeof n[e] && eE(n, e, function (t) {
        let n = {
            mechanism: {
              data: {
                function: e,
                handler: tw(t)
              },
              handled: !1,
              type: "instrument"
            }
          },
          r = eO(t);
        return r && (n.mechanism.data.handler = tw(r)), nS(t, n);
      });
    }), e.apply(this, t);
  };
}
function ri(e) {
  let t = Y[e] && Y[e].prototype;
  t && t.hasOwnProperty && t.hasOwnProperty("addEventListener") && (eE(t, "addEventListener", function (t) {
    return function (n, r, i) {
      try {
        "function" == typeof r.handleEvent && (r.handleEvent = nS(r.handleEvent, {
          mechanism: {
            data: {
              function: "handleEvent",
              handler: tw(r),
              target: e
            },
            handled: !1,
            type: "instrument"
          }
        }));
      } catch (e) {}
      return t.apply(this, [n, nS(r, {
        mechanism: {
          data: {
            function: "addEventListener",
            handler: tw(r),
            target: e
          },
          handled: !1,
          type: "instrument"
        }
      }), i]);
    };
  }), eE(t, "removeEventListener", function (e) {
    return function (t, n, r) {
      try {
        let i = n && n.__sentry_wrapped__;
        i && e.call(this, t, i, r);
      } catch (e) {}
      return e.call(this, t, n, r);
    };
  }));
}
function ro(e, t, n, r) {
  let i = {
    filename: e,
    function: t,
    in_app: !0
  };
  return void 0 !== n && (i.lineno = n), void 0 !== r && (i.colno = r), i;
}
tz(n7, re);
let ra = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
  rs = /\((\S*)(?::(\d+))(?::(\d+))\)/,
  ru = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
  rl = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
  rc = /^\s*at (?:((?:\[object object\])?.+) )?\(?((?:[-a-z]+):.*?):(\d+)(?::(\d+))?\)?\s*$/i,
  rf = ty([30, e => {
    let t = ra.exec(e);
    if (t) {
      if (t[2] && 0 === t[2].indexOf("eval")) {
        let e = rs.exec(t[2]);
        e && (t[2] = e[1], t[3] = e[2], t[4] = e[3]);
      }
      let [e, n] = rd(t[1] || "?", t[2]);
      return ro(n, e, t[3] ? +t[3] : void 0, t[4] ? +t[4] : void 0);
    }
  }], [50, e => {
    let t = ru.exec(e);
    if (t) {
      if (t[3] && t[3].indexOf(" > eval") > -1) {
        let e = rl.exec(t[3]);
        e && (t[1] = t[1] || "eval", t[3] = e[1], t[4] = e[2], t[5] = "");
      }
      let e = t[3],
        n = t[1] || "?";
      return [n, e] = rd(n, e), ro(e, n, t[4] ? +t[4] : void 0, t[5] ? +t[5] : void 0);
    }
  }], [40, e => {
    let t = rc.exec(e);
    return t ? ro(t[2], t[1] || "?", +t[3], t[4] ? +t[4] : void 0) : void 0;
  }]),
  rd = (e, t) => {
    let n = -1 !== e.indexOf("safari-extension"),
      r = -1 !== e.indexOf("safari-web-extension");
    return n || r ? [-1 !== e.indexOf("@") ? e.split("@")[0] : "?", n ? `safari-extension:${t}` : `safari-web-extension:${t}`] : [e, t];
  };
function rh(e, t, n = function (e) {
  let t = [];
  function n(e) {
    return t.splice(t.indexOf(e), 1)[0];
  }
  return {
    $: t,
    add: function (r) {
      if (!(void 0 === e || t.length < e)) return eW(new nl("Not adding Promise because buffer limit was reached."));
      let i = r();
      return -1 === t.indexOf(i) && t.push(i), i.then(() => n(i)).then(null, () => n(i).then(null, () => {})), i;
    },
    drain: function (e) {
      return new eH((n, r) => {
        let i = t.length;
        if (!i) return n(!0);
        let o = setTimeout(() => {
          e && e > 0 && n(!1);
        }, e);
        t.forEach(e => {
          eq(e).then(() => {
            --i || (clearTimeout(o), n(!0));
          }, r);
        });
      });
    }
  };
}(e.bufferSize || 30)) {
  let r = {};
  function i(i) {
    let o = [];
    if (no(i, (t, n) => {
      let i = ns[n];
      if (function (e, t, n = Date.now()) {
        return (e[t] || e.all || 0) > n;
      }(r, i)) {
        let r = rp(t, n);
        e.recordDroppedEvent("ratelimit_backoff", i, r);
      } else o.push(t);
    }), 0 === o.length) return eq();
    let a = ni(i[0], o),
      s = t => {
        no(a, (n, r) => {
          let i = rp(n, r);
          e.recordDroppedEvent(t, ns[r], i);
        });
      };
    return n.add(() => t({
      body: function (e, t) {
        let [n, r] = e,
          i = JSON.stringify(n);
        function o(e) {
          "string" == typeof i ? i = "string" == typeof e ? i + e : [na(i, t), e] : i.push("string" == typeof e ? na(e, t) : e);
        }
        for (let e of r) {
          let [t, n] = e;
          if (o(`
${JSON.stringify(t)}
`), "string" == typeof n || n instanceof Uint8Array) o(n);else {
            let e;
            try {
              e = JSON.stringify(n);
            } catch (t) {
              e = JSON.stringify(t_(n));
            }
            o(e);
          }
        }
        return "string" == typeof i ? i : function (e) {
          let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)),
            n = 0;
          for (let r of e) t.set(r, n), n += r.length;
          return t;
        }(i);
      }(a, e.textEncoder)
    }).then(e => (void 0 !== e.statusCode && (e.statusCode < 200 || e.statusCode >= 300) && eU && diagnosticsLogger.warn(`Sentry responded with status code ${e.statusCode} to sent event.`), r = function (e, {
      statusCode: t,
      headers: n
    }, r = Date.now()) {
      let i = {
          ...e
        },
        o = n && n["x-sentry-rate-limits"],
        a = n && n["retry-after"];
      if (o) for (let e of o.trim().split(",")) {
        let [t, n,,, o] = e.split(":", 5),
          a = parseInt(t, 10),
          s = (isNaN(a) ? 60 : a) * 1e3;
        if (n) for (let e of n.split(";")) "metric_bucket" === e ? (!o || o.split(";").includes("custom")) && (i[e] = r + s) : i[e] = r + s;else i.all = r + s;
      } else a ? i.all = r + function (e, t = Date.now()) {
        let n = parseInt(`${e}`, 10);
        if (!isNaN(n)) return 1e3 * n;
        let r = Date.parse(`${e}`);
        return isNaN(r) ? 6e4 : r - t;
      }(a, r) : 429 === t && (i.all = r + 6e4);
      return i;
    }(r, e), e), e => {
      throw s("network_error"), e;
    })).then(e => e, e => {
      if (e instanceof nl) return eU && diagnosticsLogger.error("Skipped sending event because buffer is full."), s("queue_overflow"), eq();
      throw e;
    });
  }
  return i.__sentry__baseTransport__ = !0, {
    send: i,
    flush: e => n.drain(e)
  };
}
function rp(e, t) {
  if ("event" === t || "transaction" === t) return Array.isArray(e) ? e[1] : void 0;
}
function rg(e, t = function () {
  if (y) return y;
  if (t6(Y.fetch)) return y = Y.fetch.bind(Y);
  let e = Y.document,
    t = Y.fetch;
  if (e && "function" == typeof e.createElement) try {
    let n = e.createElement("iframe");
    n.hidden = !0, e.head.appendChild(n);
    let r = n.contentWindow;
    r && r.fetch && (t = r.fetch), e.head.removeChild(n);
  } catch (e) {
    ng && diagnosticsLogger.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", e);
  }
  return y = t.bind(Y);
}()) {
  let n = 0,
    r = 0;
  return rh(e, function (i) {
    let o = i.body.length;
    n += o, r++;
    let a = {
      body: i.body,
      method: "POST",
      referrerPolicy: "origin",
      headers: e.headers,
      keepalive: n <= 6e4 && r < 15,
      ...e.fetchOptions
    };
    try {
      return t(e.url, a).then(e => (n -= o, r--, {
        statusCode: e.status,
        headers: {
          "x-sentry-rate-limits": e.headers.get("X-Sentry-Rate-Limits"),
          "retry-after": e.headers.get("Retry-After")
        }
      }));
    } catch (e) {
      return y = void 0, n -= o, r--, eW(e);
    }
  });
}
function rm(e) {
  return rh(e, function (t) {
    return new eH((n, r) => {
      let i = new XMLHttpRequest();
      for (let t in i.onerror = r, i.onreadystatechange = () => {
        4 === i.readyState && n({
          statusCode: i.status,
          headers: {
            "x-sentry-rate-limits": i.getResponseHeader("X-Sentry-Rate-Limits"),
            "retry-after": i.getResponseHeader("Retry-After")
          }
        });
      }, i.open("POST", e.url), e.headers) Object.prototype.hasOwnProperty.call(e.headers, t) && i.setRequestHeader(t, e.headers[t]);
      i.send(t.body);
    });
  });
}
let rv = [tY(), tZ(), re(), nL(), nJ(), n8(), nU(), n5()],
  showReportDialog = (e = {}, t = td()) => {
    if (!Y.document) {
      ng && diagnosticsLogger.error("Global document not defined in showReportDialog call");
      return;
    }
    let {
        client: n,
        scope: r
      } = t.getStackTop(),
      i = e.dsn || n && n.getDsn();
    if (!i) {
      ng && diagnosticsLogger.error("DSN not configured for showReportDialog call");
      return;
    }
    r && (e.user = {
      ...r.getUser(),
      ...e.user
    }), e.eventId || (e.eventId = t.lastEventId());
    let o = Y.document.createElement("script");
    o.async = !0, o.crossOrigin = "anonymous", o.src = function (e, t) {
      let n = t5(e);
      if (!n) return "";
      let r = `${t3(n)}embed/error-page/`,
        i = `dsn=${t1(n)}`;
      for (let e in t) if ("dsn" !== e && "onClose" !== e) if ("user" === e) {
        let e = t.user;
        if (!e) continue;
        e.name && (i += `&name=${encodeURIComponent(e.name)}`), e.email && (i += `&email=${encodeURIComponent(e.email)}`);
      } else i += `&${encodeURIComponent(e)}=${encodeURIComponent(t[e])}`;
      return `${r}?${i}`;
    }(i, e), e.onLoad && (o.onload = e.onLoad);
    let {
      onClose: a
    } = e;
    if (a) {
      let e = t => {
        if ("__sentry_reportdialog_closed__" === t.data) try {
          a();
        } finally {
          Y.removeEventListener("message", e);
        }
      };
      Y.addEventListener("message", e);
    }
    let s = Y.document.head || Y.document.body;
    s ? s.appendChild(o) : ng && diagnosticsLogger.error("Not injecting report dialog. No injection point found in HTML");
  };
function rb(e) {
  let t = a ? a.get(e) : void 0;
  if (!t) return;
  let n = {};
  for (let [, [e, r]] of t) n[e] || (n[e] = []), n[e].push(ej(r));
  return n;
}
let rw = "sentry.source",
  r_ = "sentry.sample_rate",
  rE = "sentry.op",
  rS = "sentry.origin";
function rx(e, t) {
  e.setTag("http.status_code", String(t)), e.setData("http.response.status_code", t);
  let n = function (e) {
    if (e < 400 && e >= 100) return "ok";
    if (e >= 400 && e < 500) switch (e) {
      case 401:
        return "unauthenticated";
      case 403:
        return "permission_denied";
      case 404:
        return "not_found";
      case 409:
        return "already_exists";
      case 413:
        return "failed_precondition";
      case 429:
        return "resource_exhausted";
      default:
        return "invalid_argument";
    }
    if (e >= 500 && e < 600) switch (e) {
      case 501:
        return "unimplemented";
      case 503:
        return "unavailable";
      case 504:
        return "deadline_exceeded";
      default:
        return "internal_error";
    }
    return "unknown_error";
  }(t);
  "unknown_error" !== n && e.setStatus(n);
}
(oT = oD || (oD = {})).Ok = "ok", oT.DeadlineExceeded = "deadline_exceeded", oT.Unauthenticated = "unauthenticated", oT.PermissionDenied = "permission_denied", oT.NotFound = "not_found", oT.ResourceExhausted = "resource_exhausted", oT.InvalidArgument = "invalid_argument", oT.Unimplemented = "unimplemented", oT.Unavailable = "unavailable", oT.InternalError = "internal_error", oT.UnknownError = "unknown_error", oT.Cancelled = "cancelled", oT.AlreadyExists = "already_exists", oT.FailedPrecondition = "failed_precondition", oT.Aborted = "aborted", oT.OutOfRange = "out_of_range", oT.DataLoss = "data_loss";
class rO {
  constructor(e = 1e3) {
    this._maxlen = e, this.spans = [];
  }
  add(e) {
    this.spans.length > this._maxlen ? e.spanRecorder = void 0 : this.spans.push(e);
  }
}
class rP {
  constructor(e = {}) {
    this._traceId = e.traceId || eC(), this._spanId = e.spanId || eC().substring(16), this._startTime = e.startTimestamp || eL(), this.tags = e.tags ? {
      ...e.tags
    } : {}, this.data = e.data ? {
      ...e.data
    } : {}, this.instrumenter = e.instrumenter || "sentry", this._attributes = {}, this.setAttributes({
      [rS]: e.origin || "manual",
      [rE]: e.op,
      ...e.attributes
    }), this._name = e.name || e.description, e.parentSpanId && (this._parentSpanId = e.parentSpanId), "sampled" in e && (this._sampled = e.sampled), e.status && (this._status = e.status), e.endTimestamp && (this._endTime = e.endTimestamp), void 0 !== e.exclusiveTime && (this._exclusiveTime = e.exclusiveTime), this._measurements = e.measurements ? {
      ...e.measurements
    } : {};
  }
  get name() {
    return this._name || "";
  }
  set name(e) {
    this.updateName(e);
  }
  get description() {
    return this._name;
  }
  set description(e) {
    this._name = e;
  }
  get traceId() {
    return this._traceId;
  }
  set traceId(e) {
    this._traceId = e;
  }
  get spanId() {
    return this._spanId;
  }
  set spanId(e) {
    this._spanId = e;
  }
  set parentSpanId(e) {
    this._parentSpanId = e;
  }
  get parentSpanId() {
    return this._parentSpanId;
  }
  get sampled() {
    return this._sampled;
  }
  set sampled(e) {
    this._sampled = e;
  }
  get attributes() {
    return this._attributes;
  }
  set attributes(e) {
    this._attributes = e;
  }
  get startTimestamp() {
    return this._startTime;
  }
  set startTimestamp(e) {
    this._startTime = e;
  }
  get endTimestamp() {
    return this._endTime;
  }
  set endTimestamp(e) {
    this._endTime = e;
  }
  get status() {
    return this._status;
  }
  set status(e) {
    this._status = e;
  }
  get op() {
    return this._attributes[rE];
  }
  set op(e) {
    this.setAttribute(rE, e);
  }
  get origin() {
    return this._attributes[rS];
  }
  set origin(e) {
    this.setAttribute(rS, e);
  }
  spanContext() {
    let {
      _spanId: e,
      _traceId: t,
      _sampled: n
    } = this;
    return {
      spanId: e,
      traceId: t,
      traceFlags: +!!n
    };
  }
  startChild(e) {
    let t = new rP({
      ...e,
      parentSpanId: this._spanId,
      sampled: this._sampled,
      traceId: this._traceId
    });
    t.spanRecorder = this.spanRecorder, t.spanRecorder && t.spanRecorder.add(t);
    let n = eQ(this);
    if (t.transaction = n, eU && n) {
      let r = e && e.op || "< unknown op >",
        i = e9(t).description || "< unknown name >",
        o = n.spanContext().spanId,
        a = `[Tracing] Starting '${r}' span on transaction '${i}' (${o}).`;
      diagnosticsLogger.log(a), this._logMessage = a;
    }
    return t;
  }
  setTag(e, t) {
    return this.tags = {
      ...this.tags,
      [e]: t
    }, this;
  }
  setData(e, t) {
    return this.data = {
      ...this.data,
      [e]: t
    }, this;
  }
  setAttribute(e, t) {
    void 0 === t ? delete this._attributes[e] : this._attributes[e] = t;
  }
  setAttributes(e) {
    Object.keys(e).forEach(t => this.setAttribute(t, e[t]));
  }
  setStatus(e) {
    return this._status = e, this;
  }
  setHttpStatus(e) {
    return rx(this, e), this;
  }
  setName(e) {
    this.updateName(e);
  }
  updateName(e) {
    return this._name = e, this;
  }
  isSuccess() {
    return "ok" === this._status;
  }
  finish(e) {
    return this.end(e);
  }
  end(e) {
    if (this._endTime) return;
    let t = eQ(this);
    if (eU && t && t.spanContext().spanId !== this._spanId) {
      let e = this._logMessage;
      e && diagnosticsLogger.log(e.replace("Starting", "Finishing"));
    }
    this._endTime = e6(e);
  }
  toTraceparent() {
    return e4(this);
  }
  toContext() {
    return ej({
      data: this._getData(),
      description: this._name,
      endTimestamp: this._endTime,
      op: this.op,
      parentSpanId: this._parentSpanId,
      sampled: this._sampled,
      spanId: this._spanId,
      startTimestamp: this._startTime,
      status: this._status,
      tags: this.tags,
      traceId: this._traceId
    });
  }
  updateWithContext(e) {
    return this.data = e.data || {}, this._name = e.name || e.description, this._endTime = e.endTimestamp, this.op = e.op, this._parentSpanId = e.parentSpanId, this._sampled = e.sampled, this._spanId = e.spanId || this._spanId, this._startTime = e.startTimestamp || this._startTime, this._status = e.status, this.tags = e.tags || {}, this._traceId = e.traceId || this._traceId, this;
  }
  getTraceContext() {
    return e3(this);
  }
  getSpanJSON() {
    return ej({
      data: this._getData(),
      description: this._name,
      op: this._attributes[rE],
      parent_span_id: this._parentSpanId,
      span_id: this._spanId,
      start_timestamp: this._startTime,
      status: this._status,
      tags: Object.keys(this.tags).length > 0 ? this.tags : void 0,
      timestamp: this._endTime,
      trace_id: this._traceId,
      origin: this._attributes[rS],
      _metrics_summary: rb(this),
      profile_id: this._attributes.profile_id,
      exclusive_time: this._exclusiveTime,
      measurements: Object.keys(this._measurements).length > 0 ? this._measurements : void 0
    });
  }
  isRecording() {
    return !this._endTime && !!this._sampled;
  }
  toJSON() {
    return this.getSpanJSON();
  }
  _getData() {
    let {
        data: e,
        _attributes: t
      } = this,
      n = Object.keys(e).length > 0,
      r = Object.keys(t).length > 0;
    if (n || r) return n && r ? {
      ...e,
      ...t
    } : n ? e : t;
  }
}
function rk(e) {
  if ("boolean" == typeof __SENTRY_TRACING__ && !__SENTRY_TRACING__) return !1;
  let t = getClient(),
    n = e || t && t.getOptions();
  return !!n && (n.enableTracing || "tracesSampleRate" in n || "tracesSampler" in n);
}
function rA(e) {
  if (!rk()) return;
  let t = function (e) {
      if (e.startTime) {
        let t = {
          ...e
        };
        return t.startTimestamp = e6(e.startTime), delete t.startTime, t;
      }
      return e;
    }(e),
    n = td(),
    r = e.scope ? e.scope.getSpan() : rj();
  if (e.onlyIfParent && !r) return;
  let i = (e.scope || tj()).clone();
  return function (e, {
    parentSpan: t,
    spanContext: n,
    forceTransaction: r,
    scope: i
  }) {
    var o, a, s;
    let u;
    if (!rk()) return;
    let l = th();
    if (t && !r) u = t.startChild(n);else if (t) {
      let r = tt(t),
        {
          traceId: i,
          spanId: o
        } = t.spanContext(),
        a = e7(t);
      u = e.startTransaction({
        traceId: i,
        parentSpanId: o,
        parentSampled: a,
        ...n,
        metadata: {
          dynamicSamplingContext: r,
          ...n.metadata
        }
      });
    } else {
      let {
        traceId: t,
        dsc: r,
        parentSpanId: o,
        sampled: a
      } = {
        ...l.getPropagationContext(),
        ...i.getPropagationContext()
      };
      u = e.startTransaction({
        traceId: t,
        parentSpanId: o,
        parentSampled: a,
        ...n,
        metadata: {
          dynamicSamplingContext: r,
          ...n.metadata
        }
      });
    }
    return i.setSpan(u), o = u, a = i, s = l, o && (eS(o, rT, s), eS(o, rC, a)), u;
  }(n, {
    parentSpan: r,
    spanContext: t,
    forceTransaction: e.forceTransaction,
    scope: i
  });
}
function rj() {
  return tj().getSpan();
}
let rC = "_sentryScope",
  rT = "_sentryIsolationScope";
class rR extends rP {
  constructor(e, t) {
    super(e), this._contexts = {}, this._hub = t || td(), this._name = e.name || "", this._metadata = {
      ...e.metadata
    }, this._trimEnd = e.trimEnd, this.transaction = this;
    const n = this._metadata.dynamicSamplingContext;
    n && (this._frozenDynamicSamplingContext = {
      ...n
    });
  }
  get name() {
    return this._name;
  }
  set name(e) {
    this.setName(e);
  }
  get metadata() {
    return {
      source: "custom",
      spanMetadata: {},
      ...this._metadata,
      ...(this._attributes[rw] && {
        source: this._attributes[rw]
      }),
      ...(this._attributes[r_] && {
        sampleRate: this._attributes[r_]
      })
    };
  }
  set metadata(e) {
    this._metadata = e;
  }
  setName(e, t = "custom") {
    this._name = e, this.setAttribute(rw, t);
  }
  updateName(e) {
    return this._name = e, this;
  }
  initSpanRecorder(e = 1e3) {
    this.spanRecorder || (this.spanRecorder = new rO(e)), this.spanRecorder.add(this);
  }
  setContext(e, t) {
    null === t ? delete this._contexts[e] : this._contexts[e] = t;
  }
  setMeasurement(e, t, n = "") {
    this._measurements[e] = {
      value: t,
      unit: n
    };
  }
  setMetadata(e) {
    this._metadata = {
      ...this._metadata,
      ...e
    };
  }
  end(e) {
    let t = e6(e),
      n = this._finishTransaction(t);
    if (n) return this._hub.captureEvent(n);
  }
  toContext() {
    return ej({
      ...super.toContext(),
      name: this._name,
      trimEnd: this._trimEnd
    });
  }
  updateWithContext(e) {
    return super.updateWithContext(e), this._name = e.name || "", this._trimEnd = e.trimEnd, this;
  }
  getDynamicSamplingContext() {
    return tt(this);
  }
  setHub(e) {
    this._hub = e;
  }
  getProfileId() {
    if (void 0 !== this._contexts && void 0 !== this._contexts.profile) return this._contexts.profile.profile_id;
  }
  _finishTransaction(e) {
    if (void 0 !== this._endTime) return;
    this._name || (eU && diagnosticsLogger.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>"), super.end(e);
    let t = this._hub.getClient();
    if (t && t.emit && t.emit("finishTransaction", this), !0 !== this._sampled) {
      eU && diagnosticsLogger.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled."), t && t.recordDroppedEvent("sample_rate", "transaction");
      return;
    }
    let n = this.spanRecorder ? this.spanRecorder.spans.filter(e => e !== this && e9(e).timestamp) : [];
    if (this._trimEnd && n.length > 0) {
      let e = n.map(e => e9(e).timestamp).filter(Boolean);
      this._endTime = e.reduce((e, t) => e > t ? e : t);
    }
    let {
        scope: r,
        isolationScope: i
      } = {
        scope: this[rC],
        isolationScope: this[rT]
      },
      {
        metadata: o
      } = this,
      {
        source: a
      } = o,
      s = {
        contexts: {
          ...this._contexts,
          trace: e3(this)
        },
        spans: n,
        start_timestamp: this._startTime,
        tags: this.tags,
        timestamp: this._endTime,
        transaction: this._name,
        type: "transaction",
        sdkProcessingMetadata: {
          ...o,
          capturedSpanScope: r,
          capturedSpanIsolationScope: i,
          ...ej({
            dynamicSamplingContext: tt(this)
          })
        },
        _metrics_summary: rb(this),
        ...(a && {
          transaction_info: {
            source: a
          }
        })
      };
    return Object.keys(this._measurements).length > 0 && (eU && diagnosticsLogger.log("[Measurements] Adding measurements to transaction", JSON.stringify(this._measurements, void 0, 2)), s.measurements = this._measurements), eU && diagnosticsLogger.log(`[Tracing] Finishing ${this.op} transaction: ${this._name}.`), s;
  }
}
let rM = {
  idleTimeout: 1e3,
  finalTimeout: 3e4,
  heartbeatInterval: 5e3
};
class rD extends rO {
  constructor(e, t, n, r) {
    super(r), this._pushActivity = e, this._popActivity = t, this.transactionSpanId = n;
  }
  add(e) {
    if (e.spanContext().spanId !== this.transactionSpanId) {
      let t = e.end;
      e.end = (...n) => (this._popActivity(e.spanContext().spanId), t.apply(e, n)), void 0 === e9(e).timestamp && this._pushActivity(e.spanContext().spanId);
    }
    super.add(e);
  }
}
class rN extends rR {
  constructor(e, t, n = rM.idleTimeout, r = rM.finalTimeout, i = rM.heartbeatInterval, o = !1, a = !1) {
    super(e, t), this._idleHub = t, this._idleTimeout = n, this._finalTimeout = r, this._heartbeatInterval = i, this._onScope = o, this.activities = {}, this._heartbeatCounter = 0, this._finished = !1, this._idleTimeoutCanceledPermanently = !1, this._beforeFinishCallbacks = [], this._finishReason = "externalFinish", this._autoFinishAllowed = !a, o && (eU && diagnosticsLogger.log(`Setting idle transaction on scope. Span ID: ${this.spanContext().spanId}`), t.getScope().setSpan(this)), a || this._restartIdleTimeout(), setTimeout(() => {
      this._finished || (this.setStatus("deadline_exceeded"), this._finishReason = "finalTimeout", this.end());
    }, this._finalTimeout);
  }
  end(e) {
    let t = e6(e);
    if (this._finished = !0, this.activities = {}, "ui.action.click" === this.op && this.setAttribute("finishReason", this._finishReason), this.spanRecorder) {
      for (let e of (eU && diagnosticsLogger.log("[Tracing] finishing IdleTransaction", new Date(1e3 * t).toISOString(), this.op), this._beforeFinishCallbacks)) e(this, t);
      this.spanRecorder.spans = this.spanRecorder.spans.filter(e => {
        if (e.spanContext().spanId === this.spanContext().spanId) return !0;
        !e9(e).timestamp && (e.setStatus("cancelled"), e.end(t), eU && diagnosticsLogger.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(e, void 0, 2)));
        let {
            start_timestamp: n,
            timestamp: r
          } = e9(e),
          i = n && n < t,
          o = (this._finalTimeout + this._idleTimeout) / 1e3,
          a = r && n && r - n < o;
        if (eU) {
          let t = JSON.stringify(e, void 0, 2);
          i ? a || diagnosticsLogger.log("[Tracing] discarding Span since it finished after Transaction final timeout", t) : diagnosticsLogger.log("[Tracing] discarding Span since it happened after Transaction was finished", t);
        }
        return i && a;
      }), eU && diagnosticsLogger.log("[Tracing] flushing IdleTransaction");
    } else eU && diagnosticsLogger.log("[Tracing] No active IdleTransaction");
    if (this._onScope) {
      let e = this._idleHub.getScope();
      e.getTransaction() === this && e.setSpan(void 0);
    }
    return super.end(e);
  }
  registerBeforeFinishCallback(e) {
    this._beforeFinishCallbacks.push(e);
  }
  initSpanRecorder(e) {
    if (!this.spanRecorder) {
      let t = e => {
          this._finished || this._pushActivity(e);
        },
        n = e => {
          this._finished || this._popActivity(e);
        };
      this.spanRecorder = new rD(t, n, this.spanContext().spanId, e), eU && diagnosticsLogger.log("Starting heartbeat"), this._pingHeartbeat();
    }
    this.spanRecorder.add(this);
  }
  cancelIdleTimeout(e, {
    restartOnChildSpanChange: t
  } = {
    restartOnChildSpanChange: !0
  }) {
    this._idleTimeoutCanceledPermanently = !1 === t, this._idleTimeoutID && (clearTimeout(this._idleTimeoutID), this._idleTimeoutID = void 0, 0 === Object.keys(this.activities).length && this._idleTimeoutCanceledPermanently && (this._finishReason = "cancelled", this.end(e)));
  }
  setFinishReason(e) {
    this._finishReason = e;
  }
  sendAutoFinishSignal() {
    this._autoFinishAllowed || (eU && diagnosticsLogger.log("[Tracing] Received finish signal for idle transaction."), this._restartIdleTimeout(), this._autoFinishAllowed = !0);
  }
  _restartIdleTimeout(e) {
    this.cancelIdleTimeout(), this._idleTimeoutID = setTimeout(() => {
      this._finished || 0 !== Object.keys(this.activities).length || (this._finishReason = "idleTimeout", this.end(e));
    }, this._idleTimeout);
  }
  _pushActivity(e) {
    this.cancelIdleTimeout(void 0, {
      restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently
    }), eU && diagnosticsLogger.log(`[Tracing] pushActivity: ${e}`), this.activities[e] = !0, eU && diagnosticsLogger.log("[Tracing] new activities count", Object.keys(this.activities).length);
  }
  _popActivity(e) {
    if (this.activities[e] && (eU && diagnosticsLogger.log(`[Tracing] popActivity ${e}`), delete this.activities[e], eU && diagnosticsLogger.log("[Tracing] new activities count", Object.keys(this.activities).length)), 0 === Object.keys(this.activities).length) {
      let e = eL();
      this._idleTimeoutCanceledPermanently ? this._autoFinishAllowed && (this._finishReason = "cancelled", this.end(e)) : this._restartIdleTimeout(e + this._idleTimeout / 1e3);
    }
  }
  _beat() {
    if (this._finished) return;
    let e = Object.keys(this.activities).join("");
    e === this._prevHeartbeatString ? this._heartbeatCounter++ : this._heartbeatCounter = 1, this._prevHeartbeatString = e, this._heartbeatCounter >= 3 ? this._autoFinishAllowed && (eU && diagnosticsLogger.log("[Tracing] Transaction finished because of no change for 3 heart beats"), this.setStatus("deadline_exceeded"), this._finishReason = "heartbeatFailed", this.end()) : this._pingHeartbeat();
  }
  _pingHeartbeat() {
    eU && diagnosticsLogger.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`), setTimeout(() => {
      this._beat();
    }, this._heartbeatInterval);
  }
}
function rI(e) {
  return (e || td()).getScope().getTransaction();
}
let rF = !1;
function rL() {
  let e = rI();
  if (e) {
    let t = "internal_error";
    eU && diagnosticsLogger.log(`[Tracing] Transaction: ${t} -> Global error occured`), e.setStatus(t);
  }
}
function rB(e, t, n) {
  let r;
  return rk(t) ? void 0 !== e.sampled ? e.setAttribute(r_, Number(e.sampled)) : ("function" == typeof t.tracesSampler ? (r = t.tracesSampler(n), e.setAttribute(r_, Number(r))) : void 0 !== n.parentSampled ? r = n.parentSampled : void 0 !== t.tracesSampleRate ? (r = t.tracesSampleRate, e.setAttribute(r_, Number(r))) : (r = 1, e.setAttribute(r_, r)), rU(r)) ? r ? (e.sampled = Math.random() < r, e.sampled) ? eU && diagnosticsLogger.log(`[Tracing] starting ${e.op} transaction - ${e9(e).description}`) : eU && diagnosticsLogger.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(r)})`) : (eU && diagnosticsLogger.log(`[Tracing] Discarding transaction because ${"function" == typeof t.tracesSampler ? "tracesSampler returned 0 or false" : "a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), e.sampled = !1) : (eU && diagnosticsLogger.warn("[Tracing] Discarding transaction because of invalid sample rate."), e.sampled = !1) : e.sampled = !1, e;
}
function rU(e) {
  return el(e) || "number" != typeof e && "boolean" != typeof e ? (eU && diagnosticsLogger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(e)} of type ${JSON.stringify(typeof e)}.`), !1) : !(e < 0) && !(e > 1) || (eU && diagnosticsLogger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${e}.`), !1);
}
function rq() {
  let e = this.getScope().getSpan();
  return e ? {
    "sentry-trace": e4(e)
  } : {};
}
function rW(e, t) {
  let n = this.getClient(),
    r = n && n.getOptions() || {},
    i = r.instrumenter || "sentry",
    o = e.instrumenter || "sentry";
  i !== o && (eU && diagnosticsLogger.error(`A transaction was started with instrumenter=\`${o}\`, but the SDK is configured with the \`${i}\` instrumenter.
The transaction will not be sampled. Please use the ${i} instrumentation to start transactions.`), e.sampled = !1);
  let a = new rR(e, this);
  return (a = rB(a, r, {
    name: e.name,
    parentSampled: e.parentSampled,
    transactionContext: e,
    attributes: {
      ...e.data,
      ...e.attributes
    },
    ...t
  })).isRecording() && a.initSpanRecorder(r._experiments && r._experiments.maxSpans), n && n.emit && n.emit("startTransaction", a), a;
}
function rH(e, t, n, r, i, o, a, s = !1) {
  let u = e.getClient(),
    l = u && u.getOptions() || {},
    c = new rN(t, e, n, r, a, i, s);
  return (c = rB(c, l, {
    name: t.name,
    parentSampled: t.parentSampled,
    transactionContext: t,
    attributes: {
      ...t.data,
      ...t.attributes
    },
    ...o
  })).isRecording() && c.initSpanRecorder(l._experiments && l._experiments.maxSpans), u && u.emit && u.emit("startTransaction", c), c;
}
rL.tag = "sentry_tracingErrorCallback";
let rV = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
  rz = (e, t, n) => {
    let r, i;
    return o => {
      t.value >= 0 && (o || n) && ((i = t.value - (r || 0)) || void 0 === r) && (r = t.value, t.delta = i, e(t));
    };
  },
  r$ = () => Y.__WEB_VITALS_POLYFILL__ ? Y.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || (() => {
    let e = Y.performance.timing,
      t = Y.performance.navigation.type,
      n = {
        entryType: "navigation",
        startTime: 0,
        type: 2 == t ? "back_forward" : 1 === t ? "reload" : "navigate"
      };
    for (let t in e) "navigationStart" !== t && "toJSON" !== t && (n[t] = Math.max(e[t] - e.navigationStart, 0));
    return n;
  })()) : Y.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0],
  rG = () => {
    let e = r$();
    return e && e.activationStart || 0;
  },
  rK = (e, t) => {
    let n = r$(),
      r = "navigate";
    return n && (r = Y.document && Y.document.prerendering || rG() > 0 ? "prerender" : n.type.replace(/_/g, "-")), {
      name: e,
      value: void 0 === t ? -1 : t,
      rating: "good",
      delta: 0,
      entries: [],
      id: `v3-${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`,
      navigationType: r
    };
  },
  rY = (e, t, n) => {
    try {
      if (PerformanceObserver.supportedEntryTypes.includes(e)) {
        let r = new PerformanceObserver(e => {
          t(e.getEntries());
        });
        return r.observe({
          type: e,
          buffered: !0,
          ...n
        }), r;
      }
    } catch (e) {}
  },
  rQ = (e, t) => {
    let n = r => {
      ("pagehide" === r.type || "hidden" === Y.document.visibilityState) && (e(r), t && (removeEventListener("visibilitychange", n, !0), removeEventListener("pagehide", n, !0)));
    };
    Y.document && (addEventListener("visibilitychange", n, !0), addEventListener("pagehide", n, !0));
  },
  rX = -1,
  rJ = () => (rX < 0 && (Y.document && Y.document.visibilityState && (rX = "hidden" !== Y.document.visibilityState || Y.document.prerendering ? 1 / 0 : 0), rQ(({
    timeStamp: e
  }) => {
    rX = e;
  }, !0)), {
    get firstHiddenTime() {
      return rX;
    }
  }),
  rZ = 0,
  r0 = 1 / 0,
  r1 = 0,
  r2 = e => {
    e.forEach(e => {
      e.interactionId && (r0 = Math.min(r0, e.interactionId), rZ = (r1 = Math.max(r1, e.interactionId)) ? (r1 - r0) / 7 + 1 : 0);
    });
  },
  r5 = () => u ? rZ : performance.interactionCount || 0,
  r3 = [],
  r4 = {},
  r6 = e => {
    let t = r3[r3.length - 1],
      n = r4[e.interactionId];
    if (n || r3.length < 10 || e.duration > t.latency) {
      if (n) n.entries.push(e), n.latency = Math.max(n.latency, e.duration);else {
        let t = {
          id: e.interactionId,
          latency: e.duration,
          entries: [e]
        };
        r4[t.id] = t, r3.push(t);
      }
      r3.sort((e, t) => t.latency - e.latency), r3.splice(10).forEach(e => {
        delete r4[e.id];
      });
    }
  },
  r8 = {},
  r9 = e => {
    Y.document && (Y.document.prerendering ? addEventListener("prerenderingchange", () => r9(e), !0) : "complete" !== Y.document.readyState ? addEventListener("load", () => r9(e), !0) : setTimeout(e, 0));
  },
  r7 = {},
  ie = {};
function it(e, t) {
  var n;
  let r;
  return ic(e, t), ie[e] || (r = {}, "event" === (n = e) && (r.durationThreshold = 0), rY(n, e => {
    ir(n, {
      entries: e
    });
  }, r), ie[e] = !0), id(e, t);
}
function ir(e, t) {
  let n = r7[e];
  if (n && n.length) for (let r of n) try {
    r(t);
  } catch (t) {
    rV && diagnosticsLogger.error(`Error while triggering instrumentation handler.
Type: ${e}
Name: ${tw(r)}
Error:`, t);
  }
}
function ii() {
  return ((e, t = {}) => {
    let n,
      r = rK("CLS", 0),
      i = 0,
      o = [],
      a = e => {
        e.forEach(e => {
          if (!e.hadRecentInput) {
            let t = o[0],
              a = o[o.length - 1];
            i && 0 !== o.length && e.startTime - a.startTime < 1e3 && e.startTime - t.startTime < 5e3 ? (i += e.value, o.push(e)) : (i = e.value, o = [e]), i > r.value && (r.value = i, r.entries = o, n && n());
          }
        });
      },
      s = rY("layout-shift", a);
    if (s) {
      n = rz(e, r, t.reportAllChanges);
      let i = () => {
        a(s.takeRecords()), n(!0);
      };
      return rQ(i), i;
    }
  })(e => {
    ir("cls", {
      metric: e
    }), l = e;
  }, {
    reportAllChanges: !0
  });
}
function io() {
  var e;
  let t, n, r, i, o, a;
  return e = e => {
    ir("fid", {
      metric: e
    }), c = e;
  }, n = rJ(), r = rK("FID"), i = e => {
    e.startTime < n.firstHiddenTime && (r.value = e.processingStart - e.startTime, r.entries.push(e), t(!0));
  }, a = rY("first-input", o = e => {
    e.forEach(i);
  }), void (t = rz(e, r), a && rQ(() => {
    o(a.takeRecords()), a.disconnect();
  }, !0));
}
function ia() {
  return (e => {
    let t,
      n = rJ(),
      r = rK("LCP"),
      i = e => {
        let i = e[e.length - 1];
        if (i) {
          let e = Math.max(i.startTime - rG(), 0);
          e < n.firstHiddenTime && (r.value = e, r.entries = [i], t());
        }
      },
      o = rY("largest-contentful-paint", i);
    if (o) {
      t = rz(e, r);
      let n = () => {
        r8[r.id] || (i(o.takeRecords()), o.disconnect(), r8[r.id] = !0, t(!0));
      };
      return ["keydown", "click"].forEach(e => {
        Y.document && addEventListener(e, n, {
          once: !0,
          capture: !0
        });
      }), rQ(n, !0), n;
    }
  })(e => {
    ir("lcp", {
      metric: e
    }), f = e;
  });
}
function is() {
  var e;
  let t, n;
  return e = e || {}, n = rz(e => {
    ir("ttfb", {
      metric: e
    }), d = e;
  }, t = rK("TTFB"), e.reportAllChanges), void r9(() => {
    let e = r$();
    if (e) {
      if (t.value = Math.max(e.responseStart - rG(), 0), t.value < 0 || t.value > performance.now()) return;
      t.entries = [e], n(!0);
    }
  });
}
function iu() {
  var e, t;
  let n, r, i, o;
  return e = e => {
    ir("inp", {
      metric: e
    }), h = e;
  }, t = t || {}, "interactionCount" in performance || u || (u = rY("event", r2, {
    type: "event",
    buffered: !0,
    durationThreshold: 0
  })), r = rK("INP"), o = rY("event", i = e => {
    let t;
    e.forEach(e => {
      e.interactionId && r6(e), "first-input" === e.entryType && (r3.some(t => t.entries.some(t => e.duration === t.duration && e.startTime === t.startTime)) || r6(e));
    });
    let i = (t = Math.min(r3.length - 1, Math.floor(r5() / 50)), r3[t]);
    i && i.latency !== r.value && (r.value = i.latency, r.entries = i.entries, n());
  }, {
    durationThreshold: t.durationThreshold || 40
  }), void (n = rz(e, r, t.reportAllChanges), o && (o.observe({
    type: "first-input",
    buffered: !0
  }), rQ(() => {
    i(o.takeRecords()), r.value < 0 && r5() > 0 && (r.value = 0, r.entries = []), n(!0);
  })));
}
function il(e, t, n, r, i = !1) {
  let o;
  return ic(e, t), ie[e] || (o = n(), ie[e] = !0), r && t({
    metric: r
  }), id(e, t, i ? o : void 0);
}
function ic(e, t) {
  r7[e] = r7[e] || [], r7[e].push(t);
}
function id(e, t, n) {
  return () => {
    n && n();
    let r = r7[e];
    if (!r) return;
    let i = r.indexOf(t);
    -1 !== i && r.splice(i, 1);
  };
}
function ih(e) {
  return [{
    type: "span"
  }, e];
}
function ip(e) {
  return "number" == typeof e && isFinite(e);
}
function ig(e, {
  startTimestamp: t,
  ...n
}) {
  return t && e.startTimestamp > t && (e.startTimestamp = t), e.startChild({
    startTimestamp: t,
    ...n
  });
}
function im(e) {
  return e / 1e3;
}
function iv() {
  return Y && Y.addEventListener && Y.performance;
}
let iy = 0,
  ib = {},
  iw = {
    click: "click",
    pointerdown: "click",
    pointerup: "click",
    mousedown: "click",
    mouseup: "click",
    touchstart: "click",
    touchend: "click",
    mouseover: "hover",
    mouseout: "hover",
    mouseenter: "hover",
    mouseleave: "hover",
    pointerover: "hover",
    pointerout: "hover",
    pointerenter: "hover",
    pointerleave: "hover",
    dragstart: "drag",
    dragend: "drag",
    drag: "drag",
    dragenter: "drag",
    dragleave: "drag",
    dragover: "drag",
    drop: "drag",
    keydown: "press",
    keyup: "press",
    keypress: "press",
    input: "press"
  };
function i_(e, t, n, r, i, o) {
  let a = o ? t[o] : t[`${n}End`],
    s = t[`${n}Start`];
  s && a && ig(e, {
    op: "browser",
    origin: "auto.browser.browser.metrics",
    description: i || n,
    startTimestamp: r + im(s),
    endTimestamp: r + im(a)
  });
}
function iE(e, t, n, r) {
  let i = t[n];
  null != i && i < 0x7fffffff && (e[r] = i);
}
let iS = ["localhost", /^\/(?!\/)/],
  ix = {
    traceFetch: !0,
    traceXHR: !0,
    enableHTTPTimings: !0,
    tracingOrigins: iS,
    tracePropagationTargets: iS
  };
function iO(e) {
  let {
    url: t
  } = e9(e).data || {};
  if (!t || "string" != typeof t) return;
  let n = it("resource", ({
    entries: r
  }) => {
    r.forEach(r => {
      "resource" === r.entryType && "initiatorType" in r && "string" == typeof r.nextHopProtocol && ("fetch" === r.initiatorType || "xmlhttprequest" === r.initiatorType) && r.name.endsWith(t) && (function (e) {
        let {
            name: t,
            version: n
          } = function (e) {
            let t = "unknown",
              n = "unknown",
              r = "";
            for (let i of e) {
              if ("/" === i) {
                [t, n] = e.split("/");
                break;
              }
              if (!isNaN(Number(i))) {
                t = "h" === r ? "http" : r, n = e.split(r)[1];
                break;
              }
              r += i;
            }
            return r === e && (t = r), {
              name: t,
              version: n
            };
          }(e.nextHopProtocol),
          r = [];
        return (r.push(["network.protocol.version", n], ["network.protocol.name", t]), eB) ? [...r, ["http.request.redirect_start", iP(e.redirectStart)], ["http.request.fetch_start", iP(e.fetchStart)], ["http.request.domain_lookup_start", iP(e.domainLookupStart)], ["http.request.domain_lookup_end", iP(e.domainLookupEnd)], ["http.request.connect_start", iP(e.connectStart)], ["http.request.secure_connection_start", iP(e.secureConnectionStart)], ["http.request.connection_end", iP(e.connectEnd)], ["http.request.request_start", iP(e.requestStart)], ["http.request.response_start", iP(e.responseStart)], ["http.request.response_end", iP(e.responseEnd)]] : r;
      }(r).forEach(t => e.setAttribute(...t)), setTimeout(n));
    });
  });
}
function iP(e = 0) {
  return ((eB || performance.timeOrigin) + e) / 1e3;
}
function ik(e) {
  try {
    return new URL(e, Y.location.origin).href;
  } catch (e) {
    return;
  }
}
let iA = {
  ...rM,
  instrumentNavigation: !0,
  instrumentPageLoad: !0,
  markBackgroundSpan: !0,
  enableLongTask: !0,
  enableInp: !1,
  interactionsSampleRate: 1,
  _experiments: {},
  ...ix
};
function ij(e) {
  var t;
  let n = (t = `meta[name=${e}]`, Y.document && Y.document.querySelector ? Y.document.querySelector(t) : null);
  return n ? n.getAttribute("content") : void 0;
}
np(b = {
  ...{
    dsn: "",
    integrations: [((e = {}) => {
      let t,
        n = !!rV && !!(e.tracePropagationTargets || e.tracingOrigins);
      (t = tc()).__SENTRY__ && (t.__SENTRY__.extensions = t.__SENTRY__.extensions || {}, t.__SENTRY__.extensions.startTransaction || (t.__SENTRY__.extensions.startTransaction = rW), t.__SENTRY__.extensions.traceHeaders || (t.__SENTRY__.extensions.traceHeaders = rq), rF || (rF = !0, n$(rL), nY(rL))), !e.tracePropagationTargets && e.tracingOrigins && (e.tracePropagationTargets = e.tracingOrigins);
      let r = {
          ...iA,
          ...e
        },
        i = function () {
          let e = iv();
          if (e && eB) {
            e.mark && Y.performance.mark("sentry-tracing-init");
            let t = il("fid", ({
                metric: e
              }) => {
                let t = e.entries[e.entries.length - 1];
                if (!t) return;
                let n = im(eB),
                  r = im(t.startTime);
                rV && diagnosticsLogger.log("[Measurements] Adding FID"), ib.fid = {
                  value: e.value,
                  unit: "millisecond"
                }, ib["mark.fid"] = {
                  value: n + r,
                  unit: "second"
                };
              }, io, c),
              n = function (e, t = !1) {
                return il("cls", e, ii, l, t);
              }(({
                metric: e
              }) => {
                let t = e.entries[e.entries.length - 1];
                t && (rV && diagnosticsLogger.log("[Measurements] Adding CLS"), ib.cls = {
                  value: e.value,
                  unit: ""
                }, g = t);
              }, !0),
              r = function (e, t = !1) {
                return il("lcp", e, ia, f, t);
              }(({
                metric: e
              }) => {
                let t = e.entries[e.entries.length - 1];
                t && (rV && diagnosticsLogger.log("[Measurements] Adding LCP"), ib.lcp = {
                  value: e.value,
                  unit: "millisecond"
                }, p = t);
              }, !0),
              i = il("ttfb", ({
                metric: e
              }) => {
                e.entries[e.entries.length - 1] && (rV && diagnosticsLogger.log("[Measurements] Adding TTFB"), ib.ttfb = {
                  value: e.value,
                  unit: "millisecond"
                });
              }, is, d);
            return () => {
              t(), n(), r(), i();
            };
          }
          return () => void 0;
        }(),
        o = {};
      r.enableInp && function (e, t) {
        if (iv() && eB) {
          var n, r;
          let i = (n = e, r = t, il("inp", ({
            metric: e
          }) => {
            var t, i, o, a, s;
            let u;
            if (void 0 === e.value) return;
            let l = e.entries.find(t => t.duration === e.value && void 0 !== iw[t.name]),
              c = getClient();
            if (!l || !c) return;
            let f = iw[l.name],
              d = c.getOptions(),
              h = im(eB + l.startTime),
              p = im(e.value),
              g = void 0 !== l.interactionId ? n[l.interactionId] : void 0;
            if (void 0 === g) return;
            let {
                routeName: m,
                parentContext: v,
                activeTransaction: y,
                user: b,
                replayId: w
              } = g,
              _ = void 0 !== b ? b.email || b.id || b.ip_address : void 0,
              E = void 0 !== y ? y.getProfileId() : void 0,
              S = new rP({
                startTimestamp: h,
                endTimestamp: h + p,
                op: `ui.interaction.${f}`,
                name: ed(l.target),
                attributes: {
                  release: d.release,
                  environment: d.environment,
                  transaction: m,
                  ...(void 0 !== _ && "" !== _ ? {
                    user: _
                  } : {}),
                  ...(void 0 !== E ? {
                    profile_id: E
                  } : {}),
                  ...(void 0 !== w ? {
                    replay_id: w
                  } : {})
                },
                exclusiveTime: e.value,
                measurements: {
                  inp: {
                    value: e.value,
                    unit: "millisecond"
                  }
                }
              }),
              x = (t = v, i = d, o = r, !!rk(i) && (rU(u = void 0 !== t && "function" == typeof i.tracesSampler ? i.tracesSampler({
                transactionContext: t,
                name: t.name,
                parentSampled: t.parentSampled,
                attributes: {
                  ...t.data,
                  ...t.attributes
                },
                location: Y.location
              }) : void 0 !== t && void 0 !== t.sampled ? t.sampled : void 0 !== i.tracesSampleRate ? i.tracesSampleRate : 1) ? !0 === u ? o : !1 === u ? 0 : u * o : (rV && diagnosticsLogger.warn("[Tracing] Discarding interaction span because of invalid sample rate."), !1)));
            if (x && Math.random() < x) {
              let e,
                t = S ? (a = [S], s = c.getDsn(), e = {
                  sent_at: new Date().toISOString()
                }, s && (e.dsn = t1(s)), ni(e, a.map(ih))) : void 0,
                n = c && c.getTransport();
              n && t && n.send(t).then(null, e => {
                rV && diagnosticsLogger.error("Error while sending interaction:", e);
              });
              return;
            }
          }, iu, h));
          () => {
            i();
          };
        }
      }(o, r.interactionsSampleRate), r.enableLongTask && it("longtask", ({
        entries: e
      }) => {
        for (let t of e) {
          let e = rI();
          if (!e) return;
          let n = im(eB + t.startTime),
            r = im(t.duration);
          e.startChild({
            description: "Main UI thread blocked",
            op: "ui.long-task",
            origin: "auto.ui.browser.metrics",
            startTimestamp: n,
            endTimestamp: n + r
          });
        }
      }), r._experiments.enableInteractions && it("event", ({
        entries: e
      }) => {
        for (let t of e) {
          let e = rI();
          if (!e) return;
          if ("click" === t.name) {
            let n = im(eB + t.startTime),
              r = im(t.duration),
              i = {
                description: ed(t.target),
                op: `ui.interaction.${t.name}`,
                origin: "auto.ui.browser.metrics",
                startTimestamp: n,
                endTimestamp: n + r
              },
              o = eh(t.target);
            o && (i.attributes = {
              "ui.component_name": o
            }), e.startChild(i);
          }
        }
      });
      let a = {
        name: void 0,
        context: void 0
      };
      function s(e) {
        let t,
          n = td(),
          {
            beforeStartSpan: o,
            idleTimeout: s,
            finalTimeout: u,
            heartbeatInterval: l
          } = r,
          c = "pageload" === e.op;
        if (c) {
          let {
            traceId: n,
            dsc: r,
            parentSpanId: i,
            sampled: o
          } = function (e, t) {
            let n = function (e) {
                let t;
                if (!e) return;
                let n = e.match(e2);
                if (n) return "1" === n[3] ? t = !0 : "0" === n[3] && (t = !1), {
                  traceId: n[1],
                  parentSampled: t,
                  parentSpanId: n[2]
                };
              }(e),
              r = function (e) {
                if (!er(e) && !Array.isArray(e)) return;
                let t = {};
                if (Array.isArray(e)) t = e.reduce((e, t) => {
                  let n = e1(t);
                  for (let t of Object.keys(n)) e[t] = n[t];
                  return e;
                }, {});else {
                  if (!e) return;
                  t = e1(e);
                }
                let n = Object.entries(t).reduce((e, [t, n]) => (t.match(eZ) && (e[t.slice(eJ.length)] = n), e), {});
                return Object.keys(n).length > 0 ? n : void 0;
              }(t),
              {
                traceId: i,
                parentSpanId: o,
                parentSampled: a
              } = n || {};
            return n ? {
              traceId: i || eC(),
              parentSpanId: o || eC().substring(16),
              spanId: eC().substring(16),
              sampled: a,
              dsc: r || {}
            } : {
              traceId: i || eC(),
              spanId: eC().substring(16)
            };
          }(c ? ij("sentry-trace") : "", c ? ij("baggage") : void 0);
          t = {
            traceId: n,
            parentSpanId: i,
            parentSampled: o,
            ...e,
            metadata: {
              ...e.metadata,
              dynamicSamplingContext: r
            },
            trimEnd: !0
          };
        } else t = {
          trimEnd: !0,
          ...e
        };
        let f = o ? o(t) : t;
        f.metadata = f.name !== t.name ? {
          ...f.metadata,
          source: "custom"
        } : f.metadata, a.name = f.name, a.context = f, !1 === f.sampled && rV && diagnosticsLogger.log(`[Tracing] Will not send ${f.op} transaction because of beforeNavigate.`), rV && diagnosticsLogger.log(`[Tracing] Starting ${f.op} transaction on scope`);
        let {
            location: d
          } = Y,
          h = rH(n, f, s, u, !0, {
            location: d
          }, l, c);
        return c && Y.document && (Y.document.addEventListener("readystatechange", () => {
          ["interactive", "complete"].includes(Y.document.readyState) && h.sendAutoFinishSignal();
        }), ["interactive", "complete"].includes(Y.document.readyState) && h.sendAutoFinishSignal()), h.registerBeforeFinishCallback(e => {
          i(), function (e) {
            let t = iv();
            if (!t || !Y.performance.getEntries || !eB) return;
            rV && diagnosticsLogger.log("[Tracing] Adding & adjusting spans using Performance API");
            let n = im(eB),
              r = t.getEntries(),
              {
                op: i,
                start_timestamp: o
              } = e9(e);
            if (r.slice(iy).forEach(t => {
              var r, i, a, s, u, l, c, f, d, h;
              let p = im(t.startTime),
                g = im(t.duration);
              if ("navigation" !== e.op || !o || !(n + p < o)) switch (t.entryType) {
                case "navigation":
                  r = e, i = t, a = n, ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach(e => {
                    i_(r, i, e, a);
                  }), i_(r, i, "secureConnection", a, "TLS/SSL", "connectEnd"), i_(r, i, "fetch", a, "cache", "domainLookupStart"), i_(r, i, "domainLookup", a, "DNS"), s = r, u = i, l = a, u.responseEnd && (ig(s, {
                    op: "browser",
                    origin: "auto.browser.browser.metrics",
                    description: "request",
                    startTimestamp: l + im(u.requestStart),
                    endTimestamp: l + im(u.responseEnd)
                  }), ig(s, {
                    op: "browser",
                    origin: "auto.browser.browser.metrics",
                    description: "response",
                    startTimestamp: l + im(u.responseStart),
                    endTimestamp: l + im(u.responseEnd)
                  }));
                  break;
                case "mark":
                case "paint":
                case "measure":
                  {
                    let r;
                    c = e, f = t, d = p, h = g, r = n + d, ig(c, {
                      description: f.name,
                      endTimestamp: r + h,
                      op: f.entryType,
                      origin: "auto.resource.browser.metrics",
                      startTimestamp: r
                    });
                    let i = rJ(),
                      o = t.startTime < i.firstHiddenTime;
                    "first-paint" === t.name && o && (rV && diagnosticsLogger.log("[Measurements] Adding FP"), ib.fp = {
                      value: t.startTime,
                      unit: "millisecond"
                    }), "first-contentful-paint" === t.name && o && (rV && diagnosticsLogger.log("[Measurements] Adding FCP"), ib.fcp = {
                      value: t.startTime,
                      unit: "millisecond"
                    });
                    break;
                  }
                case "resource":
                  !function (e, t, n, r, i, o) {
                    if ("xmlhttprequest" === t.initiatorType || "fetch" === t.initiatorType) return;
                    let a = nI(n),
                      s = {};
                    iE(s, t, "transferSize", "http.response_transfer_size"), iE(s, t, "encodedBodySize", "http.response_content_length"), iE(s, t, "decodedBodySize", "http.decoded_response_content_length"), "renderBlockingStatus" in t && (s["resource.render_blocking_status"] = t.renderBlockingStatus), a.protocol && (s["url.scheme"] = a.protocol.split(":").pop()), a.host && (s["server.address"] = a.host), s["url.same_origin"] = n.includes(Y.location.origin);
                    let u = o + r;
                    ig(e, {
                      description: n.replace(Y.location.origin, ""),
                      endTimestamp: u + i,
                      op: t.initiatorType ? `resource.${t.initiatorType}` : "resource.other",
                      origin: "auto.resource.browser.metrics",
                      startTimestamp: u,
                      data: s
                    });
                  }(e, t, t.name, p, g, n);
              }
            }), iy = Math.max(r.length - 1, 0), function (e) {
              let t = Y.navigator;
              if (!t) return;
              let n = t.connection;
              n && (n.effectiveType && e.setTag("effectiveConnectionType", n.effectiveType), n.type && e.setTag("connectionType", n.type), ip(n.rtt) && (ib["connection.rtt"] = {
                value: n.rtt,
                unit: "millisecond"
              })), ip(t.deviceMemory) && e.setTag("deviceMemory", `${t.deviceMemory} GB`), ip(t.hardwareConcurrency) && e.setTag("hardwareConcurrency", String(t.hardwareConcurrency));
            }(e), "pageload" === i) {
              var a;
              (function (e) {
                let t = r$();
                if (!t) return;
                let {
                  responseStart: n,
                  requestStart: r
                } = t;
                r <= n && (rV && diagnosticsLogger.log("[Measurements] Adding TTFB Request Time"), e["ttfb.requestTime"] = {
                  value: n - r,
                  unit: "millisecond"
                });
              })(ib), ["fcp", "fp", "lcp"].forEach(e => {
                if (!ib[e] || !o || n >= o) return;
                let t = ib[e].value,
                  r = Math.abs((n + im(t) - o) * 1e3),
                  i = r - t;
                rV && diagnosticsLogger.log(`[Measurements] Normalized ${e} from ${t} to ${r} (${i})`), ib[e].value = r;
              });
              let t = ib["mark.fid"];
              t && ib.fid && (ig(e, {
                description: "first input delay",
                endTimestamp: t.value + im(ib.fid.value),
                op: "ui.action",
                origin: "auto.ui.browser.metrics",
                startTimestamp: t.value
              }), delete ib["mark.fid"]), "fcp" in ib || delete ib.cls, Object.keys(ib).forEach(e => {
                var t, n;
                let r;
                t = ib[e].value, n = ib[e].unit, (r = rI()) && r.setMeasurement(e, t, n);
              }), a = e, p && (rV && diagnosticsLogger.log("[Measurements] Adding LCP Data"), p.element && a.setTag("lcp.element", ed(p.element)), p.id && a.setTag("lcp.id", p.id), p.url && a.setTag("lcp.url", p.url.trim().slice(0, 200)), a.setTag("lcp.size", p.size)), g && g.sources && (rV && diagnosticsLogger.log("[Measurements] Adding CLS Data"), g.sources.forEach((e, t) => a.setTag(`cls.source.${t + 1}`, ed(e.node))));
            }
            p = void 0, g = void 0, ib = {};
          }(e);
        }), h;
      }
      return {
        name: "BrowserTracing",
        setupOnce: () => {},
        afterAllSetup(e) {
          var t, i, u, l;
          let c,
            f,
            d,
            h,
            p = e.getOptions(),
            {
              markBackgroundSpan: g,
              traceFetch: m,
              traceXHR: v,
              shouldCreateSpanForRequest: y,
              enableHTTPTimings: b,
              _experiments: w
            } = r,
            _ = p && p.tracePropagationTargets,
            E = _ || r.tracePropagationTargets;
          rV && n && _ && diagnosticsLogger.warn("[Tracing] The `tracePropagationTargets` option was set in the BrowserTracing integration and top level `Sentry.init`. The top level `Sentry.init` value is being used.");
          let S = Y.location && Y.location.href;
          e.on && (e.on("startNavigationSpan", e => {
            h && (rV && diagnosticsLogger.log(`[Tracing] Finishing current transaction with op: ${e9(h).op}`), h.end()), h = s({
              op: "navigation",
              ...e
            });
          }), e.on("startPageLoadSpan", e => {
            h && (rV && diagnosticsLogger.log(`[Tracing] Finishing current transaction with op: ${e9(h).op}`), h.end()), h = s({
              op: "pageload",
              ...e
            });
          })), r.instrumentPageLoad && e.emit && Y.location && function (e, t) {
            if (!e.emit) return;
            e.emit("startPageLoadSpan", t);
            let n = rj();
            n && e9(n).op;
          }(e, {
            name: Y.location.pathname,
            startTimestamp: eB ? eB / 1e3 : void 0,
            origin: "auto.pageload.browser",
            attributes: {
              [rw]: "url"
            }
          }), r.instrumentNavigation && e.emit && Y.location && nn(({
            to: t,
            from: n
          }) => {
            if (void 0 === n && S && -1 !== S.indexOf(t)) {
              S = void 0;
              return;
            }
            n !== t && (S = void 0, function (e, t) {
              if (!e.emit) return;
              e.emit("startNavigationSpan", t);
              let n = rj();
              n && e9(n).op;
            }(e, {
              name: Y.location.pathname,
              origin: "auto.navigation.browser",
              attributes: {
                [rw]: "url"
              }
            }));
          }), g && (Y.document ? Y.document.addEventListener("visibilitychange", () => {
            let e = rI();
            if (Y.document.hidden && e) {
              let t = "cancelled",
                {
                  op: n,
                  status: r
                } = e9(e);
              rV && diagnosticsLogger.log(`[Tracing] Transaction: ${t} -> since tab moved to the background, op: ${n}`), r || e.setStatus(t), e.setTag("visibilitychange", "document.hidden"), e.end();
            }
          }) : rV && diagnosticsLogger.warn("[Tracing] Could not set up background tab detection due to lack of global document")), w.enableInteractions && (t = r, i = a, f = () => {
            var e;
            let n,
              r,
              o,
              {
                idleTimeout: a,
                finalTimeout: s,
                heartbeatInterval: u
              } = t,
              l = "ui.action.click",
              f = rI();
            if (f && f.op && ["navigation", "pageload"].includes(f.op)) {
              rV && diagnosticsLogger.warn(`[Tracing] Did not create ${l} transaction because a pageload or navigation transaction is in progress.`);
              return;
            }
            if (c && (c.setFinishReason("interactionInterrupted"), c.end(), c = void 0), !i.name) {
              rV && diagnosticsLogger.warn(`[Tracing] Did not create ${l} transaction because _latestRouteName is missing.`);
              return;
            }
            let {
                location: d
              } = Y,
              h = {
                name: i.name,
                op: l,
                trimEnd: !0,
                data: {
                  [rw]: i.context ? (n = (e = i.context).attributes && e.attributes[rw], r = e.data && e.data[rw], o = e.metadata && e.metadata.source, n || r || o) : "url"
                }
              };
            c = rH(td(), h, a, s, !0, {
              location: d
            }, u);
          }, ["click"].forEach(e => {
            Y.document && addEventListener(e, f, {
              once: !1,
              capture: !0
            });
          })), r.enableInp && (u = o, l = a, it("event", d = ({
            entries: e
          }) => {
            let t = getClient(),
              n = void 0 !== t && void 0 !== t.getIntegrationByName ? t.getIntegrationByName("Replay") : void 0,
              r = void 0 !== n ? n.getReplayId() : void 0,
              i = rI(),
              o = tj(),
              a = void 0 !== o ? o.getUser() : void 0;
            e.forEach(e => {
              if ("duration" in e) {
                let t = e.interactionId;
                if (void 0 === t) return;
                let n = u[t],
                  o = e.duration,
                  s = e.startTime,
                  c = Object.keys(u),
                  f = c.length > 0 ? c.reduce((e, t) => u[e].duration < u[t].duration ? e : t) : void 0;
                if (!("first-input" === e.entryType && c.map(e => u[e]).some(e => e.duration === o && e.startTime === s)) && t) {
                  if (n) n.duration = Math.max(n.duration, o);else if (c.length < 10 || void 0 === f || o > u[f].duration) {
                    let e = l.name,
                      n = l.context;
                    e && n && (f && Object.keys(u).length >= 10 && delete u[f], u[t] = {
                      routeName: e,
                      duration: o,
                      parentContext: n,
                      user: a,
                      activeTransaction: i,
                      replayId: r,
                      startTime: s
                    });
                  }
                }
              }
            });
          }), it("first-input", d)), function (e) {
            let {
                traceFetch: t,
                traceXHR: n,
                tracePropagationTargets: r,
                tracingOrigins: i,
                shouldCreateSpanForRequest: o,
                enableHTTPTimings: a
              } = {
                traceFetch: ix.traceFetch,
                traceXHR: ix.traceXHR,
                ...e
              },
              s = "function" == typeof o ? o : e => !0,
              u = e => e_(e, r || i || iS),
              l = {};
            t && nT(e => {
              let t = function (e, t, n, r, i = "auto.http.browser") {
                if (!rk() || !e.fetchData) return;
                let o = t(e.fetchData.url);
                if (e.endTimestamp && o) {
                  let t = e.fetchData.__span;
                  if (!t) return;
                  let n = r[t];
                  n && (function (e, t) {
                    if (t.response) {
                      rx(e, t.response.status);
                      let n = t.response && t.response.headers && t.response.headers.get("content-length");
                      if (n) {
                        let t = parseInt(n);
                        t > 0 && e.setAttribute("http.response_content_length", t);
                      }
                    } else t.error && e.setStatus("internal_error");
                    e.end();
                  }(n, e), delete r[t]);
                  return;
                }
                let a = tj(),
                  s = getClient(),
                  {
                    method: u,
                    url: l
                  } = e.fetchData,
                  c = function (e) {
                    try {
                      return new URL(e).href;
                    } catch (e) {
                      return;
                    }
                  }(l),
                  f = c ? nI(c).host : void 0,
                  d = o ? rA({
                    name: `${u} ${l}`,
                    onlyIfParent: !0,
                    attributes: {
                      url: l,
                      type: "fetch",
                      "http.method": u,
                      "http.url": c,
                      "server.address": f,
                      [rS]: i
                    },
                    op: "http.client"
                  }) : void 0;
                if (d && (e.fetchData.__span = d.spanContext().spanId, r[d.spanContext().spanId] = d), n(e.fetchData.url) && s) {
                  let t = e.args[0];
                  e.args[1] = e.args[1] || {};
                  let n = e.args[1];
                  n.headers = function (e, t, n, r, i) {
                    let o = i || n.getSpan(),
                      {
                        traceId: a,
                        spanId: s,
                        sampled: u,
                        dsc: l
                      } = {
                        ...th().getPropagationContext(),
                        ...n.getPropagationContext()
                      },
                      c = o ? e4(o) : e5(a, s, u),
                      f = e0(l || (o ? tt(o) : te(a, t, n))),
                      d = r.headers || ("u" > typeof Request && ec(e, Request) ? e.headers : void 0);
                    if (!d) return {
                      "sentry-trace": c,
                      baggage: f
                    };
                    if ("u" > typeof Headers && ec(d, Headers)) {
                      let e = new Headers(d);
                      return e.append("sentry-trace", c), f && e.append(eX, f), e;
                    }
                    if (Array.isArray(d)) {
                      let e = [...d, ["sentry-trace", c]];
                      return f && e.push([eX, f]), e;
                    }
                    {
                      let e = "baggage" in d ? d.baggage : void 0,
                        t = [];
                      return Array.isArray(e) ? t.push(...e) : e && t.push(e), f && t.push(f), {
                        ...d,
                        "sentry-trace": c,
                        baggage: t.length > 0 ? t.join(",") : void 0
                      };
                    }
                  }(t, s, a, n, d);
                }
                return d;
              }(e, s, u, l);
              if (t) {
                let n = ik(e.fetchData.url),
                  r = n ? nI(n).host : void 0;
                t.setAttributes({
                  "http.url": n,
                  "server.address": r
                });
              }
              a && t && iO(t);
            }), n && nj(e => {
              let t = function (e, t, n, r) {
                let i = e.xhr,
                  o = i && i[nA];
                if (!rk() || !i || i.__sentry_own_request__ || !o) return;
                let a = t(o.url);
                if (e.endTimestamp && a) {
                  let e = i.__sentry_xhr_span_id__;
                  if (!e) return;
                  let t = r[e];
                  t && void 0 !== o.status_code && (rx(t, o.status_code), t.end(), delete r[e]);
                  return;
                }
                let s = tj(),
                  u = th(),
                  l = ik(o.url),
                  c = l ? nI(l).host : void 0,
                  f = a ? rA({
                    name: `${o.method} ${o.url}`,
                    onlyIfParent: !0,
                    attributes: {
                      type: "xhr",
                      "http.method": o.method,
                      "http.url": l,
                      url: o.url,
                      "server.address": c,
                      [rS]: "auto.http.browser"
                    },
                    op: "http.client"
                  }) : void 0;
                f && (i.__sentry_xhr_span_id__ = f.spanContext().spanId, r[i.__sentry_xhr_span_id__] = f);
                let d = getClient();
                if (i.setRequestHeader && n(o.url) && d) {
                  let {
                      traceId: e,
                      spanId: t,
                      sampled: n,
                      dsc: r
                    } = {
                      ...u.getPropagationContext(),
                      ...s.getPropagationContext()
                    },
                    o = f ? e4(f) : e5(e, t, n);
                  var h = i,
                    p = o,
                    g = e0(r || (f ? tt(f) : te(e, d, s)));
                  try {
                    h.setRequestHeader("sentry-trace", p), g && h.setRequestHeader(eX, g);
                  } catch (e) {}
                }
                return f;
              }(e, s, u, l);
              a && t && iO(t);
            });
          }({
            traceFetch: m,
            traceXHR: v,
            tracePropagationTargets: E,
            shouldCreateSpanForRequest: y,
            enableHTTPTimings: b
          });
        },
        options: r
      };
    })()],
    tracesSampleRate: .5,
    ignoreErrors: [/@hg\/one-account/, /^undefined is not an object \(evaluating 'this._audioElem.play\(\).catch'\)$/, /^TypeError: Cannot read property 'play' of undefined$/, /^window\.android\.unLoad is not a function$/, /^TypeError: window\.android\.unLoad is not a function$/, /^undefined is not an object \(evaluating 'r\.play\(\).catch'\)$/, /^TypeError: Cannot read property 'play' of undefined$/, /^__TB_API__CB_\d+_\d+ is not defined$/, "SecurityError", "Blocked a frame with origin", "Permission denied", "The operation is insecure", "Script error.", "ResizeObserver loop", "ResizeObserver loop limit exceeded", "Cannot read properties of null", "undefined is not an object", "NetworkError", "Failed to fetch", "Load failed", "AbortError", "The user aborted a request"],
    denyUrls: [/extensions\//i, /^chrome:\/\//i, /crxfs:/i, /moz-extension:/i, /googletagmanager\.com/i, /google-analytics\.com/i, /connect\.facebook\.net/i, /newrelic\.com/i, /doubleclick\.net/i, /adsbygoogle/i, /cloudfront\.net/i]
  }
}, "react"), function (e = {}) {
  var t, n, r;
  let i, o;
  void 0 === e.defaultIntegrations && (e.defaultIntegrations = [...rv]), void 0 === e.release && ("string" == typeof __SENTRY_RELEASE__ && (e.release = __SENTRY_RELEASE__), Y.SENTRY_RELEASE && Y.SENTRY_RELEASE.id && (e.release = Y.SENTRY_RELEASE.id)), void 0 === e.autoSessionTracking && (e.autoSessionTracking = !0), void 0 === e.sendClientReports && (e.sendClientReports = !0);
  let a = {
    ...e,
    stackParser: Array.isArray(t = e.stackParser || rf) ? ty(...t) : t,
    integrations: function (e) {
      let t,
        n = e.defaultIntegrations || [],
        r = e.integrations;
      n.forEach(e => {
        e.isDefaultInstance = !0;
      });
      let i = (t = {}, (Array.isArray(r) ? [...n, ...r] : "function" == typeof r ? eI(r(n)) : n).forEach(e => {
          let {
              name: n
            } = e,
            r = t[n];
          r && !r.isDefaultInstance && e.isDefaultInstance || (t[n] = e);
        }), Object.keys(t).map(e => t[e])),
        o = function (e, t) {
          for (let n = 0; n < e.length; n++) if (!0 === t(e[n])) return n;
          return -1;
        }(i, e => "Debug" === e.name);
      if (-1 !== o) {
        let [e] = i.splice(o, 1);
        i.push(e);
      }
      return i;
    }(e),
    transport: e.transport || (t4() ? rg : rm)
  };
  !0 === a.debug && (eU ? diagnosticsLogger.enable() : ev(() => {
    console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.");
  })), tj().update(a.initialScope), n = i = new nx(a), (o = td().getStackTop()).client = n, o.scope.setClient(n), (r = i).init ? r.init() : r.setupIntegrations && r.setupIntegrations(), e.autoSessionTracking && function () {
    if (void 0 === Y.document) {
      ng && diagnosticsLogger.warn("Session tracking in non-browser environment with @sentry/browser is not supported.");
      return;
    }
    tC({
      ignoreDuration: !0
    }), tM(), nn(({
      from: e,
      to: t
    }) => {
      void 0 !== e && e !== t && (tC({
        ignoreDuration: !0
      }), tM());
    });
  }();
}(b), loadModule(9528);

export { captureException, diagnosticsLogger, getClient, isErrorLike, showReportDialog, withScope };
