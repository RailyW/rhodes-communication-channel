import { isPostMissing, loadPostPage } from "./model";
import { useQueryClient } from "../vendor/query-context";
import {
  MutationObserverClient,
  isQueryKey,
  notifyManager,
  resolveOption,
  useSyncStore,
} from "../vendor/query";
import React from "react";
import { emptyCallback } from "../vendor/http";
import { addFavorite, removeFavorite } from "./requests";

// 动态查询、缓存失效和点赞串行队列。
function definePostField(e, t, n) {
  t in e
    ? Object.defineProperty(e, t, {
        value: n,
        enumerable: true,
        configurable: true,
        writable: true,
      })
    : (e[t] = n);
  return e;
}
function copyPostFields(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      ));
    r.forEach(function (t) {
      var r;
      r = n[t];
      t in e
        ? Object.defineProperty(e, t, {
            value: r,
            enumerable: true,
            configurable: true,
            writable: true,
          })
        : (e[t] = r);
    });
  }
  return e;
}
function mergePostFields(e, t) {
  t = null != t ? t : {};
  Object.getOwnPropertyDescriptors
    ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
    : (function (e) {
        var t = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t.push.apply(t, n);
        }
        return t;
      })(Object(t)).forEach(function (n) {
        Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
      });
  return e;
}
let favoriteQueue = new (class {
    toggle(e, t, n) {
      let r = this.entries.get(e);
      if (r) {
        r.desiredFavorited = !r.desiredFavorited;
        r.appliedAt = Date.now();
        r.handlers = n;
        n.apply(e, r.desiredFavorited);
        return;
      }
      let i = {
        confirmedFavorited: t,
        desiredFavorited: !t,
        appliedAt: Date.now(),
        handlers: n,
      };
      n.apply(e, i.desiredFavorited);
      this.entries.set(e, i);
      this.synchronize(e, i);
    }
    remainingFailureDelay(e) {
      return e.appliedAt + this.minFailureMs - Date.now();
    }
    async synchronize(e, t) {
      for (; t.desiredFavorited !== t.confirmedFavorited;) {
        let n = t.desiredFavorited;
        try {
          await t.handlers.persist(e, n);
          t.confirmedFavorited = n;
        } catch (r) {
          let n = this.remainingFailureDelay(t);
          for (; n > 0;)
            (await (function (e) {
              return new Promise((t) => {
                setTimeout(t, e);
              });
            })(n),
              (n = this.remainingFailureDelay(t)));
          t.desiredFavorited = t.confirmedFavorited;
          t.handlers.rollback(e, t.confirmedFavorited, r);
          break;
        }
      }
      this.entries.delete(e);
    }
    constructor(e = 0) {
      definePostField(this, "entries", new Map());
      definePostField(this, "minFailureMs", undefined);
      this.minFailureMs = e;
    }
  })(500),
  postKeys = {
    all: ["posts"],
    lists: () => [...postKeys.all, "list"],
    list: (e) => [...postKeys.lists(), e],
    details: () => [...postKeys.all, "detail"],
    detail: (e) => [...postKeys.details(), e],
  };
function feedQueryOptions(e) {
  return {
    queryKey: postKeys.list(e),
    queryFn: async () => ({
      pages: [
        await loadPostPage({
          category: e,
        }),
      ],
      pageParams: [undefined],
    }),
    staleTime: 0,
  };
}
function invalidateFeed(e, t) {
  var n;
  let r = postKeys.list(t);
  cancelFeed(null == (n = e.getQueryState(r)) ? undefined : n.fetchMeta) &&
    e.cancelQueries({
      queryKey: r,
      exact: true,
    });
}
function withLikeState(e, t) {
  if (e.isLiked === t) return e;
  let n = +(e.isCollected !== t);
  return mergePostFields(copyPostFields({}, e), {
    isLiked: t,
    likeCount: Math.max(0, e.likeCount + (t ? 1 : -1)),
    isCollected: t,
    collectCount: Math.max(0, e.collectCount + (t ? n : -n)),
  });
}
function cancelFeed(e) {
  if ("object" != typeof e || null === e || !("fetchMore" in e)) return false;
  let { fetchMore } = e;
  return (
    "object" == typeof fetchMore &&
    null !== fetchMore &&
    "direction" in fetchMore &&
    "forward" === fetchMore.direction
  );
}
function useFavorites() {
  let e = useQueryClient(),
    t = (function (e) {
      var t, n, r;
      let i =
          ((n = undefined),
          (r = undefined),
          isQueryKey((t = e))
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
        o = useQueryClient({
          context: i.context,
        }),
        [a] = React.useState(() => new MutationObserverClient(o, i));
      React.useEffect(() => {
        a.setOptions(i);
      }, [a, i]);
      let s = useSyncStore(
          React.useCallback((e) => a.subscribe(notifyManager.batchCalls(e)), [a]),
          () => a.getCurrentResult(),
          () => a.getCurrentResult(),
        ),
        u = React.useCallback(
          (e, t) => {
            a.mutate(e, t).catch(emptyCallback);
          },
          [a],
        );
      if (s.error && resolveOption(a.options.useErrorBoundary, [s.error])) throw s.error;
      return {
        ...s,
        mutate: u,
        mutateAsync: s.mutate,
      };
    })({
      networkMode: "always",
      mutationFn: (e) => {
        let { id: t, nextFavorited } = e;
        return nextFavorited
          ? addFavorite("/api/posts/".concat(encodeURIComponent(t), "/favorite"))
          : removeFavorite("/api/posts/".concat(encodeURIComponent(t), "/favorite"));
      },
    }),
    n = React.useCallback(
      (t, n) => {
        e.setQueriesData(postKeys.lists(), (e) =>
          e
            ? mergePostFields(copyPostFields({}, e), {
                pages: e.pages.map((e) =>
                  mergePostFields(copyPostFields({}, e), {
                    list: e.list.map((e) => (e.id === t ? withLikeState(e, n) : e)),
                  }),
                ),
              })
            : e,
        );
        e.setQueryData(postKeys.detail(t), (e) => (e && e.id === t ? withLikeState(e, n) : e));
      },
      [e],
    ),
    r = React.useCallback(
      function (r) {
        let i = arguments.length > 1 && undefined !== arguments[1] ? arguments[1] : {};
        e.cancelQueries(postKeys.all);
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
            // 在「我的赞」里取消时，立即从本地快照重新筛选当前列表。
            e.invalidateQueries(postKeys.list("favorites"));
            null == (o = i.onPersisted) || o.call(i, n, r);
          },
          rollback: (t, r, o) => {
            !(function (e, t, n, r, i) {
              var o;
              if (isPostMissing(r))
                return e.invalidateQueries(postKeys.all, {
                  refetchType: "none",
                });
              i.apply(t, n);
              null == (o = i.onError) || o.call(i, r, t);
            })(e, t, r, o, {
              apply: n,
              onError: i.onError,
            });
          },
        });
      },
      [n, t.mutateAsync, e],
    );
  return mergePostFields(copyPostFields({}, t), {
    mutate: r,
  });
}

export { cancelFeed, feedQueryOptions, invalidateFeed, postKeys, useFavorites };
