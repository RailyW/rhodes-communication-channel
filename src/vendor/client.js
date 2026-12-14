import { MutationCache, QueryCache } from "./cache";
import { deepEqual, defaultLogger, focusManager, hashQueryKey, infiniteBehavior, noop, notifyManager, onlineManager, parseFilterArgs, parseQueryOptions, stableHash } from "./query";

// 创建原版查询客户端并保留其默认重试和过期设置。
let queryClient = new class {
  constructor(e = {}) {
    this.queryCache = e.queryCache || new QueryCache(), this.mutationCache = e.mutationCache || new MutationCache(), this.logger = e.logger || defaultLogger, this.defaultOptions = e.defaultOptions || {}, this.queryDefaults = [], this.mutationDefaults = [], this.mountCount = 0;
  }
  mount() {
    this.mountCount++, 1 === this.mountCount && (this.unsubscribeFocus = focusManager.subscribe(() => {
      focusManager.isFocused() && (this.resumePausedMutations(), this.queryCache.onFocus());
    }), this.unsubscribeOnline = onlineManager.subscribe(() => {
      onlineManager.isOnline() && (this.resumePausedMutations(), this.queryCache.onOnline());
    }));
  }
  unmount() {
    var e, t;
    this.mountCount--, 0 === this.mountCount && (null == (e = this.unsubscribeFocus) || e.call(this), this.unsubscribeFocus = void 0, null == (t = this.unsubscribeOnline) || t.call(this), this.unsubscribeOnline = void 0);
  }
  isFetching(e, t) {
    let [n] = parseFilterArgs(e, t);
    return n.fetchStatus = "fetching", this.queryCache.findAll(n).length;
  }
  isMutating(e) {
    return this.mutationCache.findAll({
      ...e,
      fetching: !0
    }).length;
  }
  getQueryData(e, t) {
    var n;
    return null == (n = this.queryCache.find(e, t)) ? void 0 : n.state.data;
  }
  ensureQueryData(e, t, n) {
    let r = parseQueryOptions(e, t, n),
      i = this.getQueryData(r.queryKey);
    return i ? Promise.resolve(i) : this.fetchQuery(r);
  }
  getQueriesData(e) {
    return this.getQueryCache().findAll(e).map(({
      queryKey: e,
      state: t
    }) => [e, t.data]);
  }
  setQueryData(e, t, n) {
    let r = this.queryCache.find(e),
      i = null == r ? void 0 : r.state.data,
      o = "function" == typeof t ? t(i) : t;
    if (void 0 === o) return;
    let a = parseQueryOptions(e),
      s = this.defaultQueryOptions(a);
    return this.queryCache.build(this, s).setData(o, {
      ...n,
      manual: !0
    });
  }
  setQueriesData(e, t, n) {
    return notifyManager.batch(() => this.getQueryCache().findAll(e).map(({
      queryKey: e
    }) => [e, this.setQueryData(e, t, n)]));
  }
  getQueryState(e, t) {
    var n;
    return null == (n = this.queryCache.find(e, t)) ? void 0 : n.state;
  }
  removeQueries(e, t) {
    let [n] = parseFilterArgs(e, t),
      r = this.queryCache;
    notifyManager.batch(() => {
      r.findAll(n).forEach(e => {
        r.remove(e);
      });
    });
  }
  resetQueries(e, t, n) {
    let [r, i] = parseFilterArgs(e, t, n),
      o = this.queryCache,
      a = {
        type: "active",
        ...r
      };
    return notifyManager.batch(() => (o.findAll(r).forEach(e => {
      e.reset();
    }), this.refetchQueries(a, i)));
  }
  cancelQueries(e, t, n) {
    let [r, i = {}] = parseFilterArgs(e, t, n);
    return void 0 === i.revert && (i.revert = !0), Promise.all(notifyManager.batch(() => this.queryCache.findAll(r).map(e => e.cancel(i)))).then(noop).catch(noop);
  }
  invalidateQueries(e, t, n) {
    let [r, i] = parseFilterArgs(e, t, n);
    return notifyManager.batch(() => {
      var e, t;
      if (this.queryCache.findAll(r).forEach(e => {
        e.invalidate();
      }), "none" === r.refetchType) return Promise.resolve();
      let n = {
        ...r,
        type: null != (e = null != (t = r.refetchType) ? t : r.type) ? e : "active"
      };
      return this.refetchQueries(n, i);
    });
  }
  refetchQueries(e, t, n) {
    let [r, i] = parseFilterArgs(e, t, n),
      o = Promise.all(notifyManager.batch(() => this.queryCache.findAll(r).filter(e => !e.isDisabled()).map(e => {
        var t;
        return e.fetch(void 0, {
          ...i,
          cancelRefetch: null == (t = null == i ? void 0 : i.cancelRefetch) || t,
          meta: {
            refetchPage: r.refetchPage
          }
        });
      }))).then(noop);
    return null != i && i.throwOnError || (o = o.catch(noop)), o;
  }
  fetchQuery(e, t, n) {
    let r = parseQueryOptions(e, t, n),
      i = this.defaultQueryOptions(r);
    void 0 === i.retry && (i.retry = !1);
    let o = this.queryCache.build(this, i);
    return o.isStaleByTime(i.staleTime) ? o.fetch(i) : Promise.resolve(o.state.data);
  }
  prefetchQuery(e, t, n) {
    return this.fetchQuery(e, t, n).then(noop).catch(noop);
  }
  fetchInfiniteQuery(e, t, n) {
    let r = parseQueryOptions(e, t, n);
    return r.behavior = infiniteBehavior(), this.fetchQuery(r);
  }
  prefetchInfiniteQuery(e, t, n) {
    return this.fetchInfiniteQuery(e, t, n).then(noop).catch(noop);
  }
  resumePausedMutations() {
    return this.mutationCache.resumePausedMutations();
  }
  getQueryCache() {
    return this.queryCache;
  }
  getMutationCache() {
    return this.mutationCache;
  }
  getLogger() {
    return this.logger;
  }
  getDefaultOptions() {
    return this.defaultOptions;
  }
  setDefaultOptions(e) {
    this.defaultOptions = e;
  }
  setQueryDefaults(e, t) {
    let n = this.queryDefaults.find(t => stableHash(e) === stableHash(t.queryKey));
    n ? n.defaultOptions = t : this.queryDefaults.push({
      queryKey: e,
      defaultOptions: t
    });
  }
  getQueryDefaults(e) {
    if (!e) return;
    let t = this.queryDefaults.find(t => deepEqual(e, t.queryKey));
    return null == t ? void 0 : t.defaultOptions;
  }
  setMutationDefaults(e, t) {
    let n = this.mutationDefaults.find(t => stableHash(e) === stableHash(t.mutationKey));
    n ? n.defaultOptions = t : this.mutationDefaults.push({
      mutationKey: e,
      defaultOptions: t
    });
  }
  getMutationDefaults(e) {
    if (!e) return;
    let t = this.mutationDefaults.find(t => deepEqual(e, t.mutationKey));
    return null == t ? void 0 : t.defaultOptions;
  }
  defaultQueryOptions(e) {
    if (null != e && e._defaulted) return e;
    let t = {
      ...this.defaultOptions.queries,
      ...this.getQueryDefaults(null == e ? void 0 : e.queryKey),
      ...e,
      _defaulted: !0
    };
    return !t.queryHash && t.queryKey && (t.queryHash = hashQueryKey(t.queryKey, t)), void 0 === t.refetchOnReconnect && (t.refetchOnReconnect = "always" !== t.networkMode), void 0 === t.useErrorBoundary && (t.useErrorBoundary = !!t.suspense), t;
  }
  defaultMutationOptions(e) {
    return null != e && e._defaulted ? e : {
      ...this.defaultOptions.mutations,
      ...this.getMutationDefaults(null == e ? void 0 : e.mutationKey),
      ...e,
      _defaulted: !0
    };
  }
  clear() {
    this.queryCache.clear(), this.mutationCache.clear();
  }
}({
  queryCache: new QueryCache({
    onError: (e, t) => {
      let n;
      n = t.queryKey[0];
    }
  }),
  defaultOptions: {
    queries: {
      networkMode: "always",
      retry: !1,
      refetchOnWindowFocus: !1,
      refetchOnReconnect: !1,
      staleTime: 3e4,
      cacheTime: 3e5
    },
    mutations: {
      retry: !1
    }
  }
});

export { queryClient };
