import { Mutation, Removable, Subscribable, canFetch, createRetryer, defaultLogger, hashQueryKey, isCancelled, matchMutation, matchQuery, noop, notifyManager, parseFilterArgs, replaceData, timeUntilStale } from "./query";

// 查询及变更缓存的生命周期。
class Query extends Removable {
  constructor(e) {
    super(), this.abortSignalConsumed = !1, this.defaultOptions = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.cache = e.cache, this.logger = e.logger || defaultLogger, this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.initialState = e.state || function (e) {
      let t = "function" == typeof e.initialData ? e.initialData() : e.initialData,
        n = void 0 !== t,
        r = n ? "function" == typeof e.initialDataUpdatedAt ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
      return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? null != r ? r : Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "loading",
        fetchStatus: "idle"
      };
    }(this.options), this.state = this.initialState, this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  setOptions(e) {
    this.options = {
      ...this.defaultOptions,
      ...e
    }, this.updateCacheTime(this.options.cacheTime);
  }
  optionalRemove() {
    this.observers.length || "idle" !== this.state.fetchStatus || this.cache.remove(this);
  }
  setData(e, t) {
    let n = replaceData(this.state.data, e, this.options);
    return this.dispatch({
      data: n,
      type: "success",
      dataUpdatedAt: null == t ? void 0 : t.updatedAt,
      manual: null == t ? void 0 : t.manual
    }), n;
  }
  setState(e, t) {
    this.dispatch({
      type: "setState",
      state: e,
      setStateOptions: t
    });
  }
  cancel(e) {
    var t;
    let n = this.promise;
    return null == (t = this.retryer) || t.cancel(e), n ? n.then(noop).catch(noop) : Promise.resolve();
  }
  destroy() {
    super.destroy(), this.cancel({
      silent: !0
    });
  }
  reset() {
    this.destroy(), this.setState(this.initialState);
  }
  isActive() {
    return this.observers.some(e => !1 !== e.options.enabled);
  }
  isDisabled() {
    return this.getObserversCount() > 0 && !this.isActive();
  }
  isStale() {
    return this.state.isInvalidated || !this.state.dataUpdatedAt || this.observers.some(e => e.getCurrentResult().isStale);
  }
  isStaleByTime(e = 0) {
    return this.state.isInvalidated || !this.state.dataUpdatedAt || !timeUntilStale(this.state.dataUpdatedAt, e);
  }
  onFocus() {
    var e;
    let t = this.observers.find(e => e.shouldFetchOnWindowFocus());
    t && t.refetch({
      cancelRefetch: !1
    }), null == (e = this.retryer) || e.continue();
  }
  onOnline() {
    var e;
    let t = this.observers.find(e => e.shouldFetchOnReconnect());
    t && t.refetch({
      cancelRefetch: !1
    }), null == (e = this.retryer) || e.continue();
  }
  addObserver(e) {
    this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.cache.notify({
      type: "observerAdded",
      query: this,
      observer: e
    }));
  }
  removeObserver(e) {
    this.observers.includes(e) && (this.observers = this.observers.filter(t => t !== e), this.observers.length || (this.retryer && (this.abortSignalConsumed ? this.retryer.cancel({
      revert: !0
    }) : this.retryer.cancelRetry()), this.scheduleGc()), this.cache.notify({
      type: "observerRemoved",
      query: this,
      observer: e
    }));
  }
  getObserversCount() {
    return this.observers.length;
  }
  invalidate() {
    this.state.isInvalidated || this.dispatch({
      type: "invalidate"
    });
  }
  fetch(e, t) {
    var n, r, i, o;
    if ("idle" !== this.state.fetchStatus) {
      if (this.state.dataUpdatedAt && null != t && t.cancelRefetch) this.cancel({
        silent: !0
      });else if (this.promise) return null == (i = this.retryer) || i.continueRetry(), this.promise;
    }
    if (e && this.setOptions(e), !this.options.queryFn) {
      let e = this.observers.find(e => e.options.queryFn);
      e && this.setOptions(e.options);
    }
    let a = function () {
        if ("function" == typeof AbortController) return new AbortController();
      }(),
      s = {
        queryKey: this.queryKey,
        pageParam: void 0,
        meta: this.meta
      },
      u = e => {
        Object.defineProperty(e, "signal", {
          enumerable: !0,
          get: () => {
            if (a) return this.abortSignalConsumed = !0, a.signal;
          }
        });
      };
    u(s);
    let l = () => this.options.queryFn ? (this.abortSignalConsumed = !1, this.options.queryFn(s)) : Promise.reject("Missing queryFn for queryKey '" + this.options.queryHash + "'"),
      c = {
        fetchOptions: t,
        options: this.options,
        queryKey: this.queryKey,
        state: this.state,
        fetchFn: l
      };
    u(c), null == (n = this.options.behavior) || n.onFetch(c), this.revertState = this.state, ("idle" === this.state.fetchStatus || this.state.fetchMeta !== (null == (r = c.fetchOptions) ? void 0 : r.meta)) && this.dispatch({
      type: "fetch",
      meta: null == (o = c.fetchOptions) ? void 0 : o.meta
    });
    let f = e => {
      if (isCancelled(e) && e.silent || this.dispatch({
        type: "error",
        error: e
      }), !isCancelled(e)) {
        var t, n, r, i;
        null == (t = (n = this.cache.config).onError) || t.call(n, e, this), null == (r = (i = this.cache.config).onSettled) || r.call(i, this.state.data, e, this);
      }
      this.isFetchingOptimistic || this.scheduleGc(), this.isFetchingOptimistic = !1;
    };
    return this.retryer = createRetryer({
      fn: c.fetchFn,
      abort: null == a ? void 0 : a.abort.bind(a),
      onSuccess: e => {
        var t, n, r, i;
        void 0 === e ? f(Error(this.queryHash + " data is undefined")) : (this.setData(e), null == (t = (n = this.cache.config).onSuccess) || t.call(n, e, this), null == (r = (i = this.cache.config).onSettled) || r.call(i, e, this.state.error, this), this.isFetchingOptimistic || this.scheduleGc(), this.isFetchingOptimistic = !1);
      },
      onError: f,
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
      retry: c.options.retry,
      retryDelay: c.options.retryDelay,
      networkMode: c.options.networkMode
    }), this.promise = this.retryer.promise, this.promise;
  }
  dispatch(e) {
    let t = t => {
      var n, r;
      switch (e.type) {
        case "failed":
          return {
            ...t,
            fetchFailureCount: e.failureCount,
            fetchFailureReason: e.error
          };
        case "pause":
          return {
            ...t,
            fetchStatus: "paused"
          };
        case "continue":
          return {
            ...t,
            fetchStatus: "fetching"
          };
        case "fetch":
          return {
            ...t,
            fetchFailureCount: 0,
            fetchFailureReason: null,
            fetchMeta: null != (n = e.meta) ? n : null,
            fetchStatus: canFetch(this.options.networkMode) ? "fetching" : "paused",
            ...(!t.dataUpdatedAt && {
              error: null,
              status: "loading"
            })
          };
        case "success":
          return {
            ...t,
            data: e.data,
            dataUpdateCount: t.dataUpdateCount + 1,
            dataUpdatedAt: null != (r = e.dataUpdatedAt) ? r : Date.now(),
            error: null,
            isInvalidated: !1,
            status: "success",
            ...(!e.manual && {
              fetchStatus: "idle",
              fetchFailureCount: 0,
              fetchFailureReason: null
            })
          };
        case "error":
          let i = e.error;
          if (isCancelled(i) && i.revert && this.revertState) return {
            ...this.revertState,
            fetchStatus: "idle"
          };
          return {
            ...t,
            error: i,
            errorUpdateCount: t.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: t.fetchFailureCount + 1,
            fetchFailureReason: i,
            fetchStatus: "idle",
            status: "error"
          };
        case "invalidate":
          return {
            ...t,
            isInvalidated: !0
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
        t.onQueryUpdate(e);
      }), this.cache.notify({
        query: this,
        type: "updated",
        action: e
      });
    });
  }
}
class QueryCache extends Subscribable {
  constructor(e) {
    super(), this.config = e || {}, this.queries = [], this.queriesMap = {};
  }
  build(e, t, n) {
    var r;
    let i = t.queryKey,
      o = null != (r = t.queryHash) ? r : hashQueryKey(i, t),
      a = this.get(o);
    return a || (a = new Query({
      cache: this,
      logger: e.getLogger(),
      queryKey: i,
      queryHash: o,
      options: e.defaultQueryOptions(t),
      state: n,
      defaultOptions: e.getQueryDefaults(i)
    }), this.add(a)), a;
  }
  add(e) {
    this.queriesMap[e.queryHash] || (this.queriesMap[e.queryHash] = e, this.queries.push(e), this.notify({
      type: "added",
      query: e
    }));
  }
  remove(e) {
    let t = this.queriesMap[e.queryHash];
    t && (e.destroy(), this.queries = this.queries.filter(t => t !== e), t === e && delete this.queriesMap[e.queryHash], this.notify({
      type: "removed",
      query: e
    }));
  }
  clear() {
    notifyManager.batch(() => {
      this.queries.forEach(e => {
        this.remove(e);
      });
    });
  }
  get(e) {
    return this.queriesMap[e];
  }
  getAll() {
    return this.queries;
  }
  find(e, t) {
    let [n] = parseFilterArgs(e, t);
    return void 0 === n.exact && (n.exact = !0), this.queries.find(e => matchQuery(n, e));
  }
  findAll(e, t) {
    let [n] = parseFilterArgs(e, t);
    return Object.keys(n).length > 0 ? this.queries.filter(e => matchQuery(n, e)) : this.queries;
  }
  notify(e) {
    notifyManager.batch(() => {
      this.listeners.forEach(({
        listener: t
      }) => {
        t(e);
      });
    });
  }
  onFocus() {
    notifyManager.batch(() => {
      this.queries.forEach(e => {
        e.onFocus();
      });
    });
  }
  onOnline() {
    notifyManager.batch(() => {
      this.queries.forEach(e => {
        e.onOnline();
      });
    });
  }
}
class MutationCache extends Subscribable {
  constructor(e) {
    super(), this.config = e || {}, this.mutations = [], this.mutationId = 0;
  }
  build(e, t, n) {
    let r = new Mutation({
      mutationCache: this,
      logger: e.getLogger(),
      mutationId: ++this.mutationId,
      options: e.defaultMutationOptions(t),
      state: n,
      defaultOptions: t.mutationKey ? e.getMutationDefaults(t.mutationKey) : void 0
    });
    return this.add(r), r;
  }
  add(e) {
    this.mutations.push(e), this.notify({
      type: "added",
      mutation: e
    });
  }
  remove(e) {
    this.mutations = this.mutations.filter(t => t !== e), this.notify({
      type: "removed",
      mutation: e
    });
  }
  clear() {
    notifyManager.batch(() => {
      this.mutations.forEach(e => {
        this.remove(e);
      });
    });
  }
  getAll() {
    return this.mutations;
  }
  find(e) {
    return void 0 === e.exact && (e.exact = !0), this.mutations.find(t => matchMutation(e, t));
  }
  findAll(e) {
    return this.mutations.filter(t => matchMutation(e, t));
  }
  notify(e) {
    notifyManager.batch(() => {
      this.listeners.forEach(({
        listener: t
      }) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    var e;
    return this.resuming = (null != (e = this.resuming) ? e : Promise.resolve()).then(() => {
      let e = this.mutations.filter(e => e.state.isPaused);
      return notifyManager.batch(() => e.reduce((e, t) => e.then(() => t.continue().catch(noop)), Promise.resolve()));
    }).then(() => {
      this.resuming = void 0;
    }), this.resuming;
  }
}

export { MutationCache, QueryCache };
