let queryClient = new (class {
    constructor(e = {}) {
      ((this.queryCache = e.queryCache || new g$()),
        (this.mutationCache = e.mutationCache || new gG()),
        (this.logger = e.logger || cD),
        (this.defaultOptions = e.defaultOptions || {}),
        (this.queryDefaults = []),
        (this.mutationDefaults = []),
        (this.mountCount = 0));
    }
    mount() {
      (this.mountCount++,
        1 === this.mountCount &&
          ((this.unsubscribeFocus = cf.subscribe(() => {
            cf.isFocused() && (this.resumePausedMutations(), this.queryCache.onFocus());
          })),
          (this.unsubscribeOnline = ch.subscribe(() => {
            ch.isOnline() && (this.resumePausedMutations(), this.queryCache.onOnline());
          }))));
    }
    unmount() {
      var e, t;
      (this.mountCount--,
        0 === this.mountCount &&
          (null == (e = this.unsubscribeFocus) || e.call(this),
          (this.unsubscribeFocus = void 0),
          null == (t = this.unsubscribeOnline) || t.call(this),
          (this.unsubscribeOnline = void 0)));
    }
    isFetching(e, t) {
      let [n] = l4(e, t);
      return ((n.fetchStatus = "fetching"), this.queryCache.findAll(n).length);
    }
    isMutating(e) {
      return this.mutationCache.findAll({
        ...e,
        fetching: !0,
      }).length;
    }
    getQueryData(e, t) {
      var n;
      return null == (n = this.queryCache.find(e, t)) ? void 0 : n.state.data;
    }
    ensureQueryData(e, t, n) {
      let r = l3(e, t, n),
        i = this.getQueryData(r.queryKey);
      return i ? Promise.resolve(i) : this.fetchQuery(r);
    }
    getQueriesData(e) {
      return this.getQueryCache()
        .findAll(e)
        .map(({ queryKey: e, state: t }) => [e, t.data]);
    }
    setQueryData(e, t, n) {
      let r = this.queryCache.find(e),
        i = null == r ? void 0 : r.state.data,
        o = "function" == typeof t ? t(i) : t;
      if (void 0 === o) return;
      let a = l3(e),
        s = this.defaultQueryOptions(a);
      return this.queryCache.build(this, s).setData(o, {
        ...n,
        manual: !0,
      });
    }
    setQueriesData(e, t, n) {
      return cl.batch(() =>
        this.getQueryCache()
          .findAll(e)
          .map(({ queryKey: e }) => [e, this.setQueryData(e, t, n)]),
      );
    }
    getQueryState(e, t) {
      var n;
      return null == (n = this.queryCache.find(e, t)) ? void 0 : n.state;
    }
    removeQueries(e, t) {
      let [n] = l4(e, t),
        r = this.queryCache;
      cl.batch(() => {
        r.findAll(n).forEach((e) => {
          r.remove(e);
        });
      });
    }
    resetQueries(e, t, n) {
      let [r, i] = l4(e, t, n),
        o = this.queryCache,
        a = {
          type: "active",
          ...r,
        };
      return cl.batch(
        () => (
          o.findAll(r).forEach((e) => {
            e.reset();
          }),
          this.refetchQueries(a, i)
        ),
      );
    }
    cancelQueries(e, t, n) {
      let [r, i = {}] = l4(e, t, n);
      return (
        void 0 === i.revert && (i.revert = !0),
        Promise.all(cl.batch(() => this.queryCache.findAll(r).map((e) => e.cancel(i))))
          .then(l1)
          .catch(l1)
      );
    }
    invalidateQueries(e, t, n) {
      let [r, i] = l4(e, t, n);
      return cl.batch(() => {
        var e, t;
        if (
          (this.queryCache.findAll(r).forEach((e) => {
            e.invalidate();
          }),
          "none" === r.refetchType)
        )
          return Promise.resolve();
        let n = {
          ...r,
          type: null != (e = null != (t = r.refetchType) ? t : r.type) ? e : "active",
        };
        return this.refetchQueries(n, i);
      });
    }
    refetchQueries(e, t, n) {
      let [r, i] = l4(e, t, n),
        o = Promise.all(
          cl.batch(() =>
            this.queryCache
              .findAll(r)
              .filter((e) => !e.isDisabled())
              .map((e) => {
                var t;
                return e.fetch(void 0, {
                  ...i,
                  cancelRefetch: null == (t = null == i ? void 0 : i.cancelRefetch) || t,
                  meta: {
                    refetchPage: r.refetchPage,
                  },
                });
              }),
          ),
        ).then(l1);
      return ((null != i && i.throwOnError) || (o = o.catch(l1)), o);
    }
    fetchQuery(e, t, n) {
      let r = l3(e, t, n),
        i = this.defaultQueryOptions(r);
      void 0 === i.retry && (i.retry = !1);
      let o = this.queryCache.build(this, i);
      return o.isStaleByTime(i.staleTime) ? o.fetch(i) : Promise.resolve(o.state.data);
    }
    prefetchQuery(e, t, n) {
      return this.fetchQuery(e, t, n).then(l1).catch(l1);
    }
    fetchInfiniteQuery(e, t, n) {
      let r = l3(e, t, n);
      return ((r.behavior = cx()), this.fetchQuery(r));
    }
    prefetchInfiniteQuery(e, t, n) {
      return this.fetchInfiniteQuery(e, t, n).then(l1).catch(l1);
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
      let n = this.queryDefaults.find((t) => l7(e) === l7(t.queryKey));
      n
        ? (n.defaultOptions = t)
        : this.queryDefaults.push({
            queryKey: e,
            defaultOptions: t,
          });
    }
    getQueryDefaults(e) {
      if (!e) return;
      let t = this.queryDefaults.find((t) => ce(e, t.queryKey));
      return null == t ? void 0 : t.defaultOptions;
    }
    setMutationDefaults(e, t) {
      let n = this.mutationDefaults.find((t) => l7(e) === l7(t.mutationKey));
      n
        ? (n.defaultOptions = t)
        : this.mutationDefaults.push({
            mutationKey: e,
            defaultOptions: t,
          });
    }
    getMutationDefaults(e) {
      if (!e) return;
      let t = this.mutationDefaults.find((t) => ce(e, t.mutationKey));
      return null == t ? void 0 : t.defaultOptions;
    }
    defaultQueryOptions(e) {
      if (null != e && e._defaulted) return e;
      let t = {
        ...this.defaultOptions.queries,
        ...this.getQueryDefaults(null == e ? void 0 : e.queryKey),
        ...e,
        _defaulted: !0,
      };
      return (
        !t.queryHash && t.queryKey && (t.queryHash = l9(t.queryKey, t)),
        void 0 === t.refetchOnReconnect && (t.refetchOnReconnect = "always" !== t.networkMode),
        void 0 === t.useErrorBoundary && (t.useErrorBoundary = !!t.suspense),
        t
      );
    }
    defaultMutationOptions(e) {
      return null != e && e._defaulted
        ? e
        : {
            ...this.defaultOptions.mutations,
            ...this.getMutationDefaults(null == e ? void 0 : e.mutationKey),
            ...e,
            _defaulted: !0,
          };
    }
    clear() {
      (this.queryCache.clear(), this.mutationCache.clear());
    }
  })({
    queryCache: new g$({
      onError: (e, t) => {
        let n;
        n = t.queryKey[0];
      },
    }),
    defaultOptions: {
      queries: {
        networkMode: "always",
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        staleTime: 3e4,
        cacheTime: 3e5,
      },
      mutations: {
        retry: !1,
      },
    },
  }),
  { language: languageCode, fonts: fontNames } = {
    language: (N =
      "zh-tw" === (D = new URLSearchParams(window.location.search).get("lang")) ||
      "ja-jp" === D ||
      "ko-kr" === D ||
      "en-us" === D
        ? D
        : "zh-cn"),
    fonts: {
      "zh-cn": ["SourceHanSansCN-Medium", "SourceHanSansCN-Bold"],
      "zh-tw": ["SourceHanSansTC-Medium", "SourceHanSansTC-Bold"],
      "ja-jp": ["SourceHanSansJP-Medium", "SourceHanSansJP-Bold"],
      "ko-kr": ["NotoSansCJKkr-Medium", "NotoSansCJKkr-Bold"],
      "en-us": ["SourceCodePro-Medium"],
    }[N],
  };
(translations.setLanguage(languageCode),
  (document.documentElement.lang = languageCode),
  ("en-us" === languageCode
    ? null != (V = null == (z = document.fonts) ? void 0 : z.load('normal 1rem "'.concat(fontNames[0], '"')))
      ? V
      : Promise.resolve()
    : hostBridge.Style.loadFont(
        {
          game: hostBridge.EGame.ARKNIGHTS,
          language: languageCode,
          oversea: !1,
        },
        {
          fonts: [...fontNames],
        },
      )
  ).catch((e) => {
    tx(e, {
      tags: {
        webviewAction: "loadFont",
      },
    });
  }));
let rootElement = document.getElementById("root");
if (rootElement) {
  (queryClient.setQueryDefaults(postKeys.details(), {
    cacheTime: 1 / 0,
    staleTime: 1 / 0,
  }),
    queryClient.getQueryCache().subscribe((e) => {
      if ("updated" !== e.type || "success" !== e.action.type || e.action.manual) return;
      let [t, n] = e.query.queryKey;
      if (t !== postKeys.all[0] || n !== postKeys.lists()[1]) return;
      let { data: data } = e.query.state;
      "object" == typeof data &&
        null !== data &&
        "pages" in data &&
        Array.isArray(data.pages) &&
        (function (e, t) {
          for (let n of t.pages)
            for (let t of n.list) {
              let n = postKeys.detail(t.id);
              e.getQueryData(n) !== t && e.setQueryData(n, t);
            }
        })(queryClient, data);
    }));
  let e = ReactDOM.createRoot(rootElement);
  (dU.start(),
    e.render(
      (0, jsxRuntime.jsx)(
        () => (
          (0, React.useEffect)(() => () => void 0, []),
          (0, React.useEffect)(() => {
            startupController.start({
              notifyReady: () => hostBridge.WebView.ready(),
              onReadyError: (e) => {
                tx(e, {
                  tags: {
                    webviewAction: "ready",
                  },
                });
              },
              waitForFrames: gI.N8,
              waitForTimeout: (e) =>
                new Promise((t) => {
                  window.setTimeout(t, e);
                }),
            });
          }, []),
          (0, jsxRuntime.jsx)(QueryProvider, {
            client: queryClient,
            children: (0, jsxRuntime.jsx)(ou, {
              children: (0, jsxRuntime.jsx)(StoreProvider, {
                children: (0, jsxRuntime.jsx)(FluidProvider, {
                  children: (0, jsxRuntime.jsx)(lY, {
                    children: (0, jsxRuntime.jsx)(ChannelPage, {}),
                  }),
                }),
              }),
            }),
          })
        ),
        {},
      ),
    ));
}

