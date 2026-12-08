let favoriteQueue = new (class {
    toggle(e, t, n) {
      let r = this.entries.get(e);
      if (r) {
        ((r.desiredFavorited = !r.desiredFavorited),
          (r.appliedAt = Date.now()),
          (r.handlers = n),
          n.apply(e, r.desiredFavorited));
        return;
      }
      let i = {
        confirmedFavorited: t,
        desiredFavorited: !t,
        appliedAt: Date.now(),
        handlers: n,
      };
      (n.apply(e, i.desiredFavorited), this.entries.set(e, i), this.synchronize(e, i));
    }
    remainingFailureDelay(e) {
      return e.appliedAt + this.minFailureMs - Date.now();
    }
    async synchronize(e, t) {
      for (; t.desiredFavorited !== t.confirmedFavorited;) {
        let n = t.desiredFavorited;
        try {
          (await t.handlers.persist(e, n), (t.confirmedFavorited = n));
        } catch (r) {
          let n = this.remainingFailureDelay(t);
          for (; n > 0;)
            (await (function (e) {
              return new Promise((t) => {
                setTimeout(t, e);
              });
            })(n),
              (n = this.remainingFailureDelay(t)));
          ((t.desiredFavorited = t.confirmedFavorited), t.handlers.rollback(e, t.confirmedFavorited, r));
          break;
        }
      }
      this.entries.delete(e);
    }
    constructor(e = 0) {
      (hI(this, "entries", new Map()), hI(this, "minFailureMs", void 0), (this.minFailureMs = e));
    }
  })(500),
  postKeys = {
    all: ["posts"],
    lists: () => [...postKeys.all, "list"],
    list: (e) => [...postKeys.lists(), e],
    details: () => [...postKeys.all, "detail"],
    detail: (e) => [...postKeys.details(), e],
  };
function hq(e) {
  return {
    queryKey: postKeys.list(e),
    queryFn: async () => ({
      pages: [
        await hN({
          category: e,
        }),
      ],
      pageParams: [void 0],
    }),
    staleTime: 0,
  };
}
function hW(e, t) {
  var n;
  let r = postKeys.list(t);
  hV(null == (n = e.getQueryState(r)) ? void 0 : n.fetchMeta) &&
    e.cancelQueries({
      queryKey: r,
      exact: !0,
    });
}
function withLikeState(e, t) {
  if (e.isLiked === t) return e;
  let n = +(e.isCollected !== t);
  return hL(hF({}, e), {
    isLiked: t,
    likeCount: Math.max(0, e.likeCount + (t ? 1 : -1)),
    isCollected: t,
    collectCount: Math.max(0, e.collectCount + (t ? n : -n)),
  });
}
function hV(e) {
  if ("object" != typeof e || null === e || !("fetchMore" in e)) return !1;
  let { fetchMore: fetchMore } = e;
  return (
    "object" == typeof fetchMore &&
    null !== fetchMore &&
    "direction" in fetchMore &&
    "forward" === fetchMore.direction
  );
}
function hz() {
  let e = tU(),
    t = (function (e) {
      var t, n, r;
      let i =
          ((n = void 0),
          (r = void 0),
          co((t = e))
            ? "function" == typeof n
              ? {
                  ...r,
                  mutationKey: t,
                  mutationFn: n,
                }
              : {
                  ...n,
                  mutationKey: t,
                }
            : "function" == typeof t
              ? {
                  ...n,
                  mutationFn: t,
                }
              : {
                  ...t,
                }),
        o = tU({
          context: i.context,
        }),
        [a] = React.useState(() => new cL(o, i));
      React.useEffect(() => {
        a.setOptions(i);
      }, [a, i]);
      let s = cA(
          React.useCallback((e) => a.subscribe(cl.batchCalls(e)), [a]),
          () => a.getCurrentResult(),
          () => a.getCurrentResult(),
        ),
        u = React.useCallback(
          (e, t) => {
            a.mutate(e, t).catch(cB);
          },
          [a],
        );
      if (s.error && cT(a.options.useErrorBoundary, [s.error])) throw s.error;
      return {
        ...s,
        mutate: u,
        mutateAsync: s.mutate,
      };
    })({
      networkMode: "always",
      mutationFn: (e) => {
        let { id: t, nextFavorited: nextFavorited } = e;
        return nextFavorited
          ? addFavorite("/api/posts/".concat(encodeURIComponent(t), "/favorite"))
          : removeFavorite("/api/posts/".concat(encodeURIComponent(t), "/favorite"));
      },
    }),
    n = (0, React.useCallback)(
      (t, n) => {
        (e.setQueriesData(postKeys.lists(), (e) =>
          e
            ? hL(hF({}, e), {
                pages: e.pages.map((e) =>
                  hL(hF({}, e), {
                    list: e.list.map((e) => (e.id === t ? withLikeState(e, n) : e)),
                  }),
                ),
              })
            : e,
        ),
          e.setQueryData(postKeys.detail(t), (e) => (e && e.id === t ? withLikeState(e, n) : e)));
      },
      [e],
    ),
    r = (0, React.useCallback)(
      function (r) {
        let i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        (e.cancelQueries(postKeys.all),
          favoriteQueue.toggle(r.id, !r.nextFavorited, {
            apply: n,
            persist: async (n, r) => {
              var o;
              if (
                (
                  await t.mutateAsync({
                    id: n,
                    nextFavorited: r,
                  })
                ).favorited !== r
              )
                throw Error("favorite response does not match request");
              (e.invalidateQueries(postKeys.list("favorites"), {
                refetchType: "none",
              }),
                null == (o = i.onPersisted) || o.call(i, n, r));
            },
            rollback: (t, r, o) => {
              !(function (e, t, n, r, i) {
                var o;
                if (hx(r))
                  return e.invalidateQueries(postKeys.all, {
                    refetchType: "none",
                  });
                (i.apply(t, n), null == (o = i.onError) || o.call(i, r, t));
              })(e, t, r, o, {
                apply: n,
                onError: i.onError,
              });
            },
          }));
      },
      [n, t.mutateAsync, e],
    );
  return hL(hF({}, t), {
    mutate: r,
  });
}

