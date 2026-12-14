import { loadModule } from "./runtime";
import React from "react";
import { useQueryClient } from "./query-context";

// 原版查询观察者、重试、缓存与通知调度。
let E, S, x, O, P, k, A;
let isServer = "u" < typeof window || "Deno" in window;
function noop() {}
function l2(e) {
  return "number" == typeof e && e >= 0 && e !== 1 / 0;
}
function timeUntilStale(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function parseQueryOptions(e, t, n) {
  return isQueryKey(e) ? "function" == typeof t ? {
    ...n,
    queryKey: e,
    queryFn: t
  } : {
    ...t,
    queryKey: e
  } : e;
}
function parseFilterArgs(e, t, n) {
  return isQueryKey(e) ? [{
    ...t,
    queryKey: e
  }, n] : [e || {}, t];
}
function matchQuery(e, t) {
  let {
    type: n = "all",
    exact: exact,
    fetchStatus: fetchStatus,
    predicate: predicate,
    queryKey: queryKey,
    stale: stale
  } = e;
  if (isQueryKey(queryKey)) if (exact) {
    if (t.queryHash !== hashQueryKey(queryKey, t.options)) return !1;
  } else {
    var u;
    if (u = t.queryKey, !deepEqual(u, queryKey)) return !1;
  }
  if ("all" !== n) {
    let e = t.isActive();
    if ("active" === n && !e || "inactive" === n && e) return !1;
  }
  return ("boolean" != typeof stale || t.isStale() === stale) && (void 0 === fetchStatus || fetchStatus === t.state.fetchStatus) && (!predicate || !!predicate(t));
}
function matchMutation(e, t) {
  let {
    exact: exact,
    fetching: fetching,
    predicate: predicate,
    mutationKey: mutationKey
  } = e;
  if (isQueryKey(mutationKey)) {
    if (!t.options.mutationKey) return !1;
    if (exact) {
      if (stableHash(t.options.mutationKey) !== stableHash(mutationKey)) return !1;
    } else {
      var a;
      if (a = t.options.mutationKey, !deepEqual(a, mutationKey)) return !1;
    }
  }
  return ("boolean" != typeof fetching || "loading" === t.state.status === fetching) && (!predicate || !!predicate(t));
}
function hashQueryKey(e, t) {
  return ((null == t ? void 0 : t.queryKeyHashFn) || stableHash)(e);
}
function stableHash(e) {
  return JSON.stringify(e, (e, t) => cr(t) ? Object.keys(t).sort().reduce((e, n) => (e[n] = t[n], e), {}) : t);
}
function deepEqual(e, t) {
  return e === t || typeof e == typeof t && !!e && !!t && "object" == typeof e && "object" == typeof t && !Object.keys(t).some(n => !deepEqual(e[n], t[n]));
}
function ct(e, t) {
  if (e && !t || t && !e) return !1;
  for (let n in e) if (e[n] !== t[n]) return !1;
  return !0;
}
function cn(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function cr(e) {
  if (!ci(e)) return !1;
  let t = e.constructor;
  if (void 0 === t) return !0;
  let n = t.prototype;
  return !!ci(n) && !!n.hasOwnProperty("isPrototypeOf");
}
function ci(e) {
  return "[object Object]" === Object.prototype.toString.call(e);
}
function isQueryKey(e) {
  return Array.isArray(e);
}
function ca(e) {
  return new Promise(t => {
    setTimeout(t, e);
  });
}
function cs(e) {
  ca(0).then(e);
}
function replaceData(e, t, n) {
  return null != n.isDataEqual && n.isDataEqual(e, t) ? e : "function" == typeof n.structuralSharing ? n.structuralSharing(e, t) : !1 !== n.structuralSharing ? function e(t, n, r = 0) {
    if (t === n) return t;
    if (r > 500) return n;
    let i = cn(t) && cn(n);
    if (i || cr(t) && cr(n)) {
      let o = i ? t.length : Object.keys(t).length,
        a = i ? n : Object.keys(n),
        s = a.length,
        u = i ? [] : {},
        l = 0;
      for (let o = 0; o < s; o++) {
        let s = i ? o : a[o];
        u[s] = e(t[s], n[s], r + 1), u[s] === t[s] && l++;
      }
      return o === s && l === o ? t : u;
    }
    return n;
  }(e, t) : t;
}
let notifyManager = (E = [], S = 0, x = e => {
  e();
}, O = e => {
  e();
}, P = e => {
  S ? E.push(e) : cs(() => {
    x(e);
  });
}, k = () => {
  let e = E;
  E = [], e.length && cs(() => {
    O(() => {
      e.forEach(e => {
        x(e);
      });
    });
  });
}, {
  batch: e => {
    let t;
    S++;
    try {
      t = e();
    } finally {
      --S || k();
    }
    return t;
  },
  batchCalls: e => (...t) => {
    P(() => {
      e(...t);
    });
  },
  schedule: P,
  setNotifyFunction: e => {
    x = e;
  },
  setBatchNotifyFunction: e => {
    O = e;
  }
});
class Subscribable {
  constructor() {
    this.listeners = new Set(), this.subscribe = this.subscribe.bind(this);
  }
  subscribe(e) {
    let t = {
      listener: e
    };
    return this.listeners.add(t), this.onSubscribe(), () => {
      this.listeners.delete(t), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {}
  onUnsubscribe() {}
}
let focusManager = new class extends Subscribable {
    constructor() {
      super(), this.setup = e => {
        if (!isServer && window.addEventListener) {
          let t = () => e();
          return window.addEventListener("visibilitychange", t, !1), window.addEventListener("focus", t, !1), () => {
            window.removeEventListener("visibilitychange", t), window.removeEventListener("focus", t);
          };
        }
      };
    }
    onSubscribe() {
      this.cleanup || this.setEventListener(this.setup);
    }
    onUnsubscribe() {
      if (!this.hasListeners()) {
        var e;
        null == (e = this.cleanup) || e.call(this), this.cleanup = void 0;
      }
    }
    setEventListener(e) {
      var t;
      this.setup = e, null == (t = this.cleanup) || t.call(this), this.cleanup = e(e => {
        "boolean" == typeof e ? this.setFocused(e) : this.onFocus();
      });
    }
    setFocused(e) {
      this.focused !== e && (this.focused = e, this.onFocus());
    }
    onFocus() {
      this.listeners.forEach(({
        listener: e
      }) => {
        e();
      });
    }
    isFocused() {
      return "boolean" == typeof this.focused ? this.focused : "u" < typeof document || [void 0, "visible", "prerender"].includes(document.visibilityState);
    }
  }(),
  cd = ["online", "offline"],
  onlineManager = new class extends Subscribable {
    constructor() {
      super(), this.setup = e => {
        if (!isServer && window.addEventListener) {
          let t = () => e();
          return cd.forEach(e => {
            window.addEventListener(e, t, !1);
          }), () => {
            cd.forEach(e => {
              window.removeEventListener(e, t);
            });
          };
        }
      };
    }
    onSubscribe() {
      this.cleanup || this.setEventListener(this.setup);
    }
    onUnsubscribe() {
      if (!this.hasListeners()) {
        var e;
        null == (e = this.cleanup) || e.call(this), this.cleanup = void 0;
      }
    }
    setEventListener(e) {
      var t;
      this.setup = e, null == (t = this.cleanup) || t.call(this), this.cleanup = e(e => {
        "boolean" == typeof e ? this.setOnline(e) : this.onOnline();
      });
    }
    setOnline(e) {
      this.online !== e && (this.online = e, this.onOnline());
    }
    onOnline() {
      this.listeners.forEach(({
        listener: e
      }) => {
        e();
      });
    }
    isOnline() {
      return "boolean" == typeof this.online ? this.online : "u" < typeof navigator || void 0 === navigator.onLine || navigator.onLine;
    }
  }();
function cp(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function canFetch(e) {
  return (null != e ? e : "online") !== "online" || onlineManager.isOnline();
}
class cm {
  constructor(e) {
    this.revert = null == e ? void 0 : e.revert, this.silent = null == e ? void 0 : e.silent;
  }
}
function isCancelled(e) {
  return e instanceof cm;
}
function createRetryer(e) {
  let t,
    n,
    r,
    i = !1,
    o = 0,
    a = !1,
    s = new Promise((e, t) => {
      n = e, r = t;
    }),
    u = () => !focusManager.isFocused() || "always" !== e.networkMode && !onlineManager.isOnline(),
    l = r => {
      a || (a = !0, null == e.onSuccess || e.onSuccess(r), null == t || t(), n(r));
    },
    c = n => {
      a || (a = !0, null == e.onError || e.onError(n), null == t || t(), r(n));
    },
    f = () => new Promise(n => {
      t = e => {
        let t = a || !u();
        return t && n(e), t;
      }, null == e.onPause || e.onPause();
    }).then(() => {
      t = void 0, a || null == e.onContinue || e.onContinue();
    }),
    d = () => {
      let t;
      if (!a) {
        try {
          t = e.fn();
        } catch (e) {
          t = Promise.reject(e);
        }
        Promise.resolve(t).then(l).catch(t => {
          var n, r;
          if (a) return;
          let s = null != (n = e.retry) ? n : 3,
            l = null != (r = e.retryDelay) ? r : cp,
            h = "function" == typeof l ? l(o, t) : l,
            p = !0 === s || "number" == typeof s && o < s || "function" == typeof s && s(o, t);
          i || !p ? c(t) : (o++, null == e.onFail || e.onFail(o, t), ca(h).then(() => {
            if (u()) return f();
          }).then(() => {
            i ? c(t) : d();
          }));
        });
      }
    };
  return canFetch(e.networkMode) ? d() : f().then(d), {
    promise: s,
    cancel: t => {
      a || (c(new cm(t)), null == e.abort || e.abort());
    },
    continue: () => (null == t ? void 0 : t()) ? s : Promise.resolve(),
    cancelRetry: () => {
      i = !0;
    },
    continueRetry: () => {
      i = !1;
    }
  };
}
class cb extends Subscribable {
  constructor(e, t) {
    super(), this.client = e, this.options = t, this.trackedProps = new Set(), this.selectError = null, this.bindMethods(), this.setOptions(t);
  }
  bindMethods() {
    this.remove = this.remove.bind(this), this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    1 === this.listeners.size && (this.currentQuery.addObserver(this), cw(this.currentQuery, this.options) && this.executeFetch(), this.updateTimers());
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return c_(this.currentQuery, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return c_(this.currentQuery, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set(), this.clearStaleTimeout(), this.clearRefetchInterval(), this.currentQuery.removeObserver(this);
  }
  setOptions(e, t) {
    let n = this.options,
      r = this.currentQuery;
    if (this.options = this.client.defaultQueryOptions(e), ct(n, this.options) || this.client.getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: this.currentQuery,
      observer: this
    }), void 0 !== this.options.enabled && "boolean" != typeof this.options.enabled) throw Error("Expected enabled to be a boolean");
    this.options.queryKey || (this.options.queryKey = n.queryKey), this.updateQuery();
    let i = this.hasListeners();
    i && cE(this.currentQuery, r, this.options, n) && this.executeFetch(), this.updateResult(t), i && (this.currentQuery !== r || this.options.enabled !== n.enabled || this.options.staleTime !== n.staleTime) && this.updateStaleTimeout();
    let o = this.computeRefetchInterval();
    i && (this.currentQuery !== r || this.options.enabled !== n.enabled || o !== this.currentRefetchInterval) && this.updateRefetchInterval(o);
  }
  getOptimisticResult(e) {
    var t, n, r;
    let i = this.client.getQueryCache().build(this.client, e),
      o = this.createResult(i, e);
    return t = this, n = o, (r = e).keepPreviousData || (void 0 !== r.placeholderData ? !n.isPlaceholderData : ct(t.getCurrentResult(), n)) || (this.currentResult = o, this.currentResultOptions = this.options, this.currentResultState = this.currentQuery.state), o;
  }
  getCurrentResult() {
    return this.currentResult;
  }
  trackResult(e) {
    let t = {};
    return Object.keys(e).forEach(n => {
      Object.defineProperty(t, n, {
        configurable: !1,
        enumerable: !0,
        get: () => (this.trackedProps.add(n), e[n])
      });
    }), t;
  }
  getCurrentQuery() {
    return this.currentQuery;
  }
  remove() {
    this.client.getQueryCache().remove(this.currentQuery);
  }
  refetch({
    refetchPage: e,
    ...t
  } = {}) {
    return this.fetch({
      ...t,
      meta: {
        refetchPage: e
      }
    });
  }
  fetchOptimistic(e) {
    let t = this.client.defaultQueryOptions(e),
      n = this.client.getQueryCache().build(this.client, t);
    return n.isFetchingOptimistic = !0, n.fetch().then(() => this.createResult(n, t));
  }
  fetch(e) {
    var t;
    return this.executeFetch({
      ...e,
      cancelRefetch: null == (t = e.cancelRefetch) || t
    }).then(() => (this.updateResult(), this.currentResult));
  }
  executeFetch(e) {
    this.updateQuery();
    let t = this.currentQuery.fetch(this.options, e);
    return null != e && e.throwOnError || (t = t.catch(noop)), t;
  }
  updateStaleTimeout() {
    if (this.clearStaleTimeout(), isServer || this.currentResult.isStale || !l2(this.options.staleTime)) return;
    let e = timeUntilStale(this.currentResult.dataUpdatedAt, this.options.staleTime);
    this.staleTimeoutId = setTimeout(() => {
      this.currentResult.isStale || this.updateResult();
    }, e + 1);
  }
  computeRefetchInterval() {
    var e;
    return "function" == typeof this.options.refetchInterval ? this.options.refetchInterval(this.currentResult.data, this.currentQuery) : null != (e = this.options.refetchInterval) && e;
  }
  updateRefetchInterval(e) {
    this.clearRefetchInterval(), this.currentRefetchInterval = e, !isServer && !1 !== this.options.enabled && l2(this.currentRefetchInterval) && 0 !== this.currentRefetchInterval && (this.refetchIntervalId = setInterval(() => {
      (this.options.refetchIntervalInBackground || focusManager.isFocused()) && this.executeFetch();
    }, this.currentRefetchInterval));
  }
  updateTimers() {
    this.updateStaleTimeout(), this.updateRefetchInterval(this.computeRefetchInterval());
  }
  clearStaleTimeout() {
    this.staleTimeoutId && (clearTimeout(this.staleTimeoutId), this.staleTimeoutId = void 0);
  }
  clearRefetchInterval() {
    this.refetchIntervalId && (clearInterval(this.refetchIntervalId), this.refetchIntervalId = void 0);
  }
  createResult(e, t) {
    let n,
      r = this.currentQuery,
      i = this.options,
      o = this.currentResult,
      a = this.currentResultState,
      s = this.currentResultOptions,
      u = e !== r,
      l = u ? e.state : this.currentQueryInitialState,
      c = u ? this.currentResult : this.previousQueryResult,
      {
        state: state
      } = e,
      {
        dataUpdatedAt: dataUpdatedAt,
        error: error,
        errorUpdatedAt: errorUpdatedAt,
        fetchStatus: fetchStatus,
        status: status
      } = state,
      v = !1,
      y = !1;
    if (t._optimisticResults) {
      let n = this.hasListeners(),
        o = !n && cw(e, t),
        a = n && cE(e, r, t, i);
      (o || a) && (fetchStatus = canFetch(e.options.networkMode) ? "fetching" : "paused", dataUpdatedAt || (status = "loading")), "isRestoring" === t._optimisticResults && (fetchStatus = "idle");
    }
    if (t.keepPreviousData && !state.dataUpdatedAt && null != c && c.isSuccess && "error" !== status) n = c.data, dataUpdatedAt = c.dataUpdatedAt, status = c.status, v = !0;else if (t.select && void 0 !== state.data) {
      if (o && state.data === (null == a ? void 0 : a.data) && t.select === this.selectFn) n = this.selectResult;else try {
        this.selectFn = t.select, n = t.select(state.data), n = replaceData(null == o ? void 0 : o.data, n, t), this.selectResult = n, this.selectError = null;
      } catch (e) {
        this.selectError = e;
      }
    } else n = state.data;
    if (void 0 !== t.placeholderData && void 0 === n && "loading" === status) {
      let e;
      if (null != o && o.isPlaceholderData && t.placeholderData === (null == s ? void 0 : s.placeholderData)) e = o.data;else if (e = "function" == typeof t.placeholderData ? t.placeholderData() : t.placeholderData, t.select && void 0 !== e) try {
        e = t.select(e), this.selectError = null;
      } catch (e) {
        this.selectError = e;
      }
      void 0 !== e && (status = "success", n = replaceData(null == o ? void 0 : o.data, e, t), y = !0);
    }
    this.selectError && (error = this.selectError, n = this.selectResult, errorUpdatedAt = Date.now(), status = "error");
    let b = "fetching" === fetchStatus,
      w = "loading" === status,
      _ = "error" === status;
    return {
      status: status,
      fetchStatus: fetchStatus,
      isLoading: w,
      isSuccess: "success" === status,
      isError: _,
      isInitialLoading: w && b,
      data: n,
      dataUpdatedAt: dataUpdatedAt,
      error: error,
      errorUpdatedAt: errorUpdatedAt,
      failureCount: state.fetchFailureCount,
      failureReason: state.fetchFailureReason,
      errorUpdateCount: state.errorUpdateCount,
      isFetched: state.dataUpdateCount > 0 || state.errorUpdateCount > 0,
      isFetchedAfterMount: state.dataUpdateCount > l.dataUpdateCount || state.errorUpdateCount > l.errorUpdateCount,
      isFetching: b,
      isRefetching: b && !w,
      isLoadingError: _ && 0 === state.dataUpdatedAt,
      isPaused: "paused" === fetchStatus,
      isPlaceholderData: y,
      isPreviousData: v,
      isRefetchError: _ && 0 !== state.dataUpdatedAt,
      isStale: cS(e, t),
      refetch: this.refetch,
      remove: this.remove
    };
  }
  updateResult(e) {
    let t = this.currentResult,
      n = this.createResult(this.currentQuery, this.options);
    if (this.currentResultState = this.currentQuery.state, this.currentResultOptions = this.options, ct(n, t)) return;
    this.currentResult = n;
    let r = {
        cache: !0
      },
      i = () => {
        if (!t) return !0;
        let {
            notifyOnChangeProps: notifyOnChangeProps
          } = this.options,
          n = "function" == typeof notifyOnChangeProps ? notifyOnChangeProps() : notifyOnChangeProps;
        if ("all" === n || !n && !this.trackedProps.size) return !0;
        let r = new Set(null != n ? n : this.trackedProps);
        return this.options.useErrorBoundary && r.add("error"), Object.keys(this.currentResult).some(e => this.currentResult[e] !== t[e] && r.has(e));
      };
    (null == e ? void 0 : e.listeners) !== !1 && i() && (r.listeners = !0), this.notify({
      ...r,
      ...e
    });
  }
  updateQuery() {
    let e = this.client.getQueryCache().build(this.client, this.options);
    if (e === this.currentQuery) return;
    let t = this.currentQuery;
    this.currentQuery = e, this.currentQueryInitialState = e.state, this.previousQueryResult = this.currentResult, this.hasListeners() && (null == t || t.removeObserver(this), e.addObserver(this));
  }
  onQueryUpdate(e) {
    let t = {};
    "success" === e.type ? t.onSuccess = !e.manual : "error" !== e.type || isCancelled(e.error) || (t.onError = !0), this.updateResult(t), this.hasListeners() && this.updateTimers();
  }
  notify(e) {
    notifyManager.batch(() => {
      var t, n, r, i, o, a, s, u;
      e.onSuccess ? (null == (t = (n = this.options).onSuccess) || t.call(n, this.currentResult.data), null == (r = (i = this.options).onSettled) || r.call(i, this.currentResult.data, null)) : e.onError && (null == (o = (a = this.options).onError) || o.call(a, this.currentResult.error), null == (s = (u = this.options).onSettled) || s.call(u, void 0, this.currentResult.error)), e.listeners && this.listeners.forEach(({
        listener: e
      }) => {
        e(this.currentResult);
      }), e.cache && this.client.getQueryCache().notify({
        query: this.currentQuery,
        type: "observerResultsUpdated"
      });
    });
  }
}
function cw(e, t) {
  return !1 !== t.enabled && !e.state.dataUpdatedAt && ("error" !== e.state.status || !1 !== t.retryOnMount) || e.state.dataUpdatedAt > 0 && c_(e, t, t.refetchOnMount);
}
function c_(e, t, n) {
  if (!1 !== t.enabled) {
    let r = "function" == typeof n ? n(e) : n;
    return "always" === r || !1 !== r && cS(e, t);
  }
  return !1;
}
function cE(e, t, n, r) {
  return !1 !== n.enabled && (e !== t || !1 === r.enabled) && (!n.suspense || "error" !== e.state.status) && cS(e, n);
}
function cS(e, t) {
  return e.isStaleByTime(t.staleTime);
}
function infiniteBehavior() {
  return {
    onFetch: e => {
      e.fetchFn = () => {
        var t, n, r, i, o, a;
        let s,
          u = null == (t = e.fetchOptions) || null == (n = t.meta) ? void 0 : n.refetchPage,
          l = null == (r = e.fetchOptions) || null == (i = r.meta) ? void 0 : i.fetchMore,
          c = null == l ? void 0 : l.pageParam,
          f = (null == l ? void 0 : l.direction) === "forward",
          d = (null == l ? void 0 : l.direction) === "backward",
          h = (null == (o = e.state.data) ? void 0 : o.pages) || [],
          p = (null == (a = e.state.data) ? void 0 : a.pageParams) || [],
          g = p,
          m = !1,
          v = e.options.queryFn || (() => Promise.reject("Missing queryFn for queryKey '" + e.options.queryHash + "'")),
          y = (e, t, n, r) => (g = r ? [t, ...g] : [...g, t], r ? [n, ...e] : [...e, n]),
          b = (t, n, r, i) => {
            if (m) return Promise.reject("Cancelled");
            if (void 0 === r && !n && t.length) return Promise.resolve(t);
            let o = {
              queryKey: e.queryKey,
              pageParam: r,
              meta: e.options.meta
            };
            return Object.defineProperty(o, "signal", {
              enumerable: !0,
              get: () => {
                var t, n;
                return null != (t = e.signal) && t.aborted ? m = !0 : null == (n = e.signal) || n.addEventListener("abort", () => {
                  m = !0;
                }), e.signal;
              }
            }), Promise.resolve(v(o)).then(e => y(t, r, e, i));
          };
        if (h.length) {
          if (f) {
            let t = void 0 !== c,
              n = t ? c : cO(e.options, h);
            s = b(h, t, n);
          } else if (d) {
            let t = void 0 !== c,
              n = t ? c : cP(e.options, h);
            s = b(h, t, n, !0);
          } else {
            g = [];
            let t = void 0 === e.options.getNextPageParam;
            s = !u || !h[0] || u(h[0], 0, h) ? b([], t, p[0]) : Promise.resolve(y([], p[0], h[0]));
            for (let n = 1; n < h.length; n++) s = s.then(r => {
              if (!u || !h[n] || u(h[n], n, h)) {
                let i = t ? p[n] : cO(e.options, r);
                return b(r, t, i);
              }
              return Promise.resolve(y(r, p[n], h[n]));
            });
          }
        } else s = b([]);
        return s.then(e => ({
          pages: e,
          pageParams: g
        }));
      };
    }
  };
}
function cO(e, t) {
  return null == e.getNextPageParam ? void 0 : e.getNextPageParam(t[t.length - 1], t);
}
function cP(e, t) {
  return null == e.getPreviousPageParam ? void 0 : e.getPreviousPageParam(t[0], t);
}
class InfiniteObserver extends cb {
  constructor(e, t) {
    super(e, t);
  }
  bindMethods() {
    super.bindMethods(), this.fetchNextPage = this.fetchNextPage.bind(this), this.fetchPreviousPage = this.fetchPreviousPage.bind(this);
  }
  setOptions(e, t) {
    super.setOptions({
      ...e,
      behavior: infiniteBehavior()
    }, t);
  }
  getOptimisticResult(e) {
    return e.behavior = infiniteBehavior(), super.getOptimisticResult(e);
  }
  fetchNextPage({
    pageParam: e,
    ...t
  } = {}) {
    return this.fetch({
      ...t,
      meta: {
        fetchMore: {
          direction: "forward",
          pageParam: e
        }
      }
    });
  }
  fetchPreviousPage({
    pageParam: e,
    ...t
  } = {}) {
    return this.fetch({
      ...t,
      meta: {
        fetchMore: {
          direction: "backward",
          pageParam: e
        }
      }
    });
  }
  createResult(e, t) {
    var n, r, i, o, a, s;
    let {
        state: state
      } = e,
      l = super.createResult(e, t),
      {
        isFetching: isFetching,
        isRefetching: isRefetching
      } = l,
      d = isFetching && (null == (n = state.fetchMeta) || null == (r = n.fetchMore) ? void 0 : r.direction) === "forward",
      h = isFetching && (null == (i = state.fetchMeta) || null == (o = i.fetchMore) ? void 0 : o.direction) === "backward";
    return {
      ...l,
      fetchNextPage: this.fetchNextPage,
      fetchPreviousPage: this.fetchPreviousPage,
      hasNextPage: function (e, t) {
        if (e.getNextPageParam && Array.isArray(t)) {
          let n = cO(e, t);
          return null != n && !1 !== n;
        }
      }(t, null == (a = state.data) ? void 0 : a.pages),
      hasPreviousPage: function (e, t) {
        if (e.getPreviousPageParam && Array.isArray(t)) {
          let n = cP(e, t);
          return null != n && !1 !== n;
        }
      }(t, null == (s = state.data) ? void 0 : s.pages),
      isFetchingNextPage: d,
      isFetchingPreviousPage: h,
      isRefetching: isRefetching && !d && !h
    };
  }
}
let useSyncStore = loadModule(3098).useSyncExternalStore,
  cj = React.createContext((A = !1, {
    clearReset: () => {
      A = !1;
    },
    reset: () => {
      A = !0;
    },
    isReset: () => A
  })),
  cC = React.createContext(!1);
function resolveOption(e, t) {
  return "function" == typeof e ? e(...t) : !!e;
}
function useBaseQuery(e, t) {
  let n = useQueryClient({
      context: e.context
    }),
    r = React.useContext(cC),
    i = React.useContext(cj),
    o = n.defaultQueryOptions(e);
  o._optimisticResults = r ? "isRestoring" : "optimistic", o.onError && (o.onError = notifyManager.batchCalls(o.onError)), o.onSuccess && (o.onSuccess = notifyManager.batchCalls(o.onSuccess)), o.onSettled && (o.onSettled = notifyManager.batchCalls(o.onSettled)), o.suspense && ("number" != typeof o.staleTime && (o.staleTime = 1e3), "number" == typeof o.cacheTime && (o.cacheTime = Math.max(o.cacheTime, 1e3))), (o.suspense || o.useErrorBoundary) && !i.isReset() && (o.retryOnMount = !1), React.useEffect(() => {
    i.clearReset();
  }, [i]);
  let [a] = React.useState(() => new t(n, o)),
    s = a.getOptimisticResult(o);
  if (useSyncStore(React.useCallback(e => {
    let t = r ? () => void 0 : a.subscribe(notifyManager.batchCalls(e));
    return a.updateResult(), t;
  }, [a, r]), () => a.getCurrentResult(), () => a.getCurrentResult()), React.useEffect(() => {
    a.setOptions(o, {
      listeners: !1
    });
  }, [o, a]), (null == o ? void 0 : o.suspense) && s.isLoading && s.isFetching && !r) throw a.fetchOptimistic(o).then(({
    data: e
  }) => {
    null == o.onSuccess || o.onSuccess(e), null == o.onSettled || o.onSettled(e, null);
  }).catch(e => {
    i.clearReset(), null == o.onError || o.onError(e), null == o.onSettled || o.onSettled(void 0, e);
  });
  if ((({
    result: e,
    errorResetBoundary: t,
    useErrorBoundary: n,
    query: r
  }) => e.isError && !t.isReset() && !e.isFetching && resolveOption(n, [e.error, r]))({
    result: s,
    errorResetBoundary: i,
    useErrorBoundary: o.useErrorBoundary,
    query: a.getCurrentQuery()
  })) throw s.error;
  return o.notifyOnChangeProps ? s : a.trackResult(s);
}
function useQuery(e, t, n) {
  return useBaseQuery(parseQueryOptions(e, t, n), cb);
}
cC.Provider;
let defaultLogger = console;
class Removable {
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout(), l2(this.cacheTime) && (this.gcTimeout = setTimeout(() => {
      this.optionalRemove();
    }, this.cacheTime));
  }
  updateCacheTime(e) {
    this.cacheTime = Math.max(this.cacheTime || 0, null != e ? e : isServer ? 1 / 0 : 3e5);
  }
  clearGcTimeout() {
    this.gcTimeout && (clearTimeout(this.gcTimeout), this.gcTimeout = void 0);
  }
}
class Mutation extends Removable {
  constructor(e) {
    super(), this.defaultOptions = e.defaultOptions, this.mutationId = e.mutationId, this.mutationCache = e.mutationCache, this.logger = e.logger || defaultLogger, this.observers = [], this.state = e.state || cF(), this.setOptions(e.options), this.scheduleGc();
  }
  setOptions(e) {
    this.options = {
      ...this.defaultOptions,
      ...e
    }, this.updateCacheTime(this.options.cacheTime);
  }
  get meta() {
    return this.options.meta;
  }
  setState(e) {
    this.dispatch({
      type: "setState",
      state: e
    });
  }
  addObserver(e) {
    this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.mutationCache.notify({
      type: "observerAdded",
      mutation: this,
      observer: e
    }));
  }
  removeObserver(e) {
    this.observers = this.observers.filter(t => t !== e), this.scheduleGc(), this.mutationCache.notify({
      type: "observerRemoved",
      mutation: this,
      observer: e
    });
  }
  optionalRemove() {
    this.observers.length || ("loading" === this.state.status ? this.scheduleGc() : this.mutationCache.remove(this));
  }
  continue() {
    var e, t;
    return null != (e = null == (t = this.retryer) ? void 0 : t.continue()) ? e : this.execute();
  }
  async execute() {
    var e, t, n, r, i, o, a, s, u, l, c, f, d, h, p, g, m, v, y, b;
    let w = () => {
        var e;
        return this.retryer = createRetryer({
          fn: () => this.options.mutationFn ? this.options.mutationFn(this.state.variables) : Promise.reject("No mutationFn found"),
          onFail: (e, t) => {
            this.dispatch({
              type: "failed",
              failureCount: e,
              error: t
            });
          },
          onPause: () => {
            this.dispatch({
              type: "pause"
            });
          },
          onContinue: () => {
            this.dispatch({
              type: "continue"
            });
          },
          retry: null != (e = this.options.retry) ? e : 0,
          retryDelay: this.options.retryDelay,
          networkMode: this.options.networkMode
        }), this.retryer.promise;
      },
      _ = "loading" === this.state.status;
    try {
      if (!_) {
        this.dispatch({
          type: "loading",
          variables: this.options.variables
        }), await (null == (u = (l = this.mutationCache.config).onMutate) ? void 0 : u.call(l, this.state.variables, this));
        let e = await (null == (c = (f = this.options).onMutate) ? void 0 : c.call(f, this.state.variables));
        e !== this.state.context && this.dispatch({
          type: "loading",
          context: e,
          variables: this.state.variables
        });
      }
      let d = await w();
      return await (null == (e = (t = this.mutationCache.config).onSuccess) ? void 0 : e.call(t, d, this.state.variables, this.state.context, this)), await (null == (n = (r = this.options).onSuccess) ? void 0 : n.call(r, d, this.state.variables, this.state.context)), await (null == (i = (o = this.mutationCache.config).onSettled) ? void 0 : i.call(o, d, null, this.state.variables, this.state.context, this)), await (null == (a = (s = this.options).onSettled) ? void 0 : a.call(s, d, null, this.state.variables, this.state.context)), this.dispatch({
        type: "success",
        data: d
      }), d;
    } catch (e) {
      try {
        throw await (null == (d = (h = this.mutationCache.config).onError) ? void 0 : d.call(h, e, this.state.variables, this.state.context, this)), await (null == (p = (g = this.options).onError) ? void 0 : p.call(g, e, this.state.variables, this.state.context)), await (null == (m = (v = this.mutationCache.config).onSettled) ? void 0 : m.call(v, void 0, e, this.state.variables, this.state.context, this)), await (null == (y = (b = this.options).onSettled) ? void 0 : y.call(b, void 0, e, this.state.variables, this.state.context)), e;
      } finally {
        this.dispatch({
          type: "error",
          error: e
        });
      }
    }
  }
  dispatch(e) {
    let t = t => {
      switch (e.type) {
        case "failed":
          return {
            ...t,
            failureCount: e.failureCount,
            failureReason: e.error
          };
        case "pause":
          return {
            ...t,
            isPaused: !0
          };
        case "continue":
          return {
            ...t,
            isPaused: !1
          };
        case "loading":
          return {
            ...t,
            context: e.context,
            data: void 0,
            failureCount: 0,
            failureReason: null,
            error: null,
            isPaused: !canFetch(this.options.networkMode),
            status: "loading",
            variables: e.variables
          };
        case "success":
          return {
            ...t,
            data: e.data,
            failureCount: 0,
            failureReason: null,
            error: null,
            status: "success",
            isPaused: !1
          };
        case "error":
          return {
            ...t,
            data: void 0,
            error: e.error,
            failureCount: t.failureCount + 1,
            failureReason: e.error,
            isPaused: !1,
            status: "error"
          };
        case "setState":
          return {
            ...t,
            ...e.state
          };
      }
    };
    this.state = t(this.state), notifyManager.batch(() => {
      this.observers.forEach(t => {
        t.onMutationUpdate(e);
      }), this.mutationCache.notify({
        mutation: this,
        type: "updated",
        action: e
      });
    });
  }
}
function cF() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0
  };
}
class MutationObserverClient extends Subscribable {
  constructor(e, t) {
    super(), this.client = e, this.setOptions(t), this.bindMethods(), this.updateResult();
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
  }
  setOptions(e) {
    var t;
    let n = this.options;
    this.options = this.client.defaultMutationOptions(e), ct(n, this.options) || this.client.getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: this.currentMutation,
      observer: this
    }), null == (t = this.currentMutation) || t.setOptions(this.options);
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      var e;
      null == (e = this.currentMutation) || e.removeObserver(this);
    }
  }
  onMutationUpdate(e) {
    this.updateResult();
    let t = {
      listeners: !0
    };
    "success" === e.type ? t.onSuccess = !0 : "error" === e.type && (t.onError = !0), this.notify(t);
  }
  getCurrentResult() {
    return this.currentResult;
  }
  reset() {
    this.currentMutation = void 0, this.updateResult(), this.notify({
      listeners: !0
    });
  }
  mutate(e, t) {
    return this.mutateOptions = t, this.currentMutation && this.currentMutation.removeObserver(this), this.currentMutation = this.client.getMutationCache().build(this.client, {
      ...this.options,
      variables: void 0 !== e ? e : this.options.variables
    }), this.currentMutation.addObserver(this), this.currentMutation.execute();
  }
  updateResult() {
    let e = this.currentMutation ? this.currentMutation.state : cF(),
      t = "loading" === e.status,
      n = {
        ...e,
        isLoading: t,
        isPending: t,
        isSuccess: "success" === e.status,
        isError: "error" === e.status,
        isIdle: "idle" === e.status,
        mutate: this.mutate,
        reset: this.reset
      };
    this.currentResult = n;
  }
  notify(e) {
    notifyManager.batch(() => {
      if (this.mutateOptions && this.hasListeners()) {
        var t, n, r, i, o, a, s, u;
        e.onSuccess ? (null == (t = (n = this.mutateOptions).onSuccess) || t.call(n, this.currentResult.data, this.currentResult.variables, this.currentResult.context), null == (r = (i = this.mutateOptions).onSettled) || r.call(i, this.currentResult.data, null, this.currentResult.variables, this.currentResult.context)) : e.onError && (null == (o = (a = this.mutateOptions).onError) || o.call(a, this.currentResult.error, this.currentResult.variables, this.currentResult.context), null == (s = (u = this.mutateOptions).onSettled) || s.call(u, void 0, this.currentResult.error, this.currentResult.variables, this.currentResult.context));
      }
      e.listeners && this.listeners.forEach(({
        listener: e
      }) => {
        e(this.currentResult);
      });
    });
  }
}

export { InfiniteObserver, Mutation, MutationObserverClient, Removable, Subscribable, canFetch, createRetryer, deepEqual, defaultLogger, focusManager, hashQueryKey, infiniteBehavior, isCancelled, isQueryKey, matchMutation, matchQuery, noop, notifyManager, onlineManager, parseFilterArgs, parseQueryOptions, replaceData, resolveOption, stableHash, timeUntilStale, useBaseQuery, useQuery, useSyncStore };
