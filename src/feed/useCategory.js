import React from "react";
import { DetailHistory } from "./history";
import { feedQueryOptions, invalidateFeed, postKeys } from "../posts/queries";
import { useQueryClient } from "../vendor/query-context";
import { FeedUpdates, canRefresh } from "./updates";
import { captureException } from "../vendor/diagnostics";
import { addFavorite } from "../posts/requests";
// 切换前记录旧列表，在新内容就绪后显示增量提示。
export function useCategoryUpdates(options) {
  let { enabled, phase, visible, successful, notes: notes, feedbackRef } = options,
    client = useQueryClient(),
    [updates] = React.useState(() => new FeedUpdates()),
    l = React.useRef(false),
    c = React.useRef(null),
    f = React.useCallback((e, t) => updates.collect(e, t), [updates]);
  React.useEffect(() => {
    var e;
    if (!visible || l.current) return;
    l.current = true;
    let t = f(undefined, notes);
    t.length > 0 && (null == (e = feedbackRef.current) || e.showUpdated(t));
  }, [f, feedbackRef, notes, visible]);
  React.useEffect(() => {
    var e;
    if ("entering" !== phase || !c.current) return;
    let { previous, announce } = c.current;
    if (((c.current = null), !successful)) return;
    let { authors } = updates.collectCompared(previous, notes, announce);
    authors.length > 0 && (null == (e = feedbackRef.current) || e.showUpdatedFeedback(authors));
  }, [updates, feedbackRef, notes, phase, successful]);
  return {
    collectAuthors: f,
    prepareCategoryChange: React.useCallback(
      (e) => {
        c.current = {
          previous: (function (e, t) {
            var n;
            let r = !(arguments.length > 2) || undefined === arguments[2] || arguments[2],
              i = e.getQueryData(postKeys.list(t)),
              o = i ? new Set() : undefined;
            for (let e of null != (n = null == i ? undefined : i.pages) ? n : [])
              for (let t of e.list) null == o || o.add(t.id);
            r && (invalidateFeed(e, t), e.prefetchQuery(feedQueryOptions(t)));
            return o;
          })(client, e, enabled),
          announce: canRefresh(e),
        };
      },
      [client, enabled],
    ),
  };
}
// 仅在分类稳定且首条可见时更新已读位置。
export function useReadPosition(options) {
  var t, n;
  let [history] = React.useState(
      () =>
        new DetailHistory(
          (e) =>
            addFavorite("/api/posts/mark-read", {
              lastSeenId: e,
            }),
          (e) => {
            captureException(e);
          },
        ),
    ),
    i =
      options.uid &&
      options.postId &&
      "favorites" !== options.category &&
      options.visible &&
      !options.preview &&
      options.successful &&
      !options.fetching
        ? {
            uid: options.uid,
            postId: options.postId,
          }
        : null,
    o = null != (t = options.uid) ? t : null,
    a = null != (n = null == i ? undefined : i.postId) ? n : null;
  React.useEffect(() => {
    history.update(
      o,
      o && a
        ? {
            uid: o,
            postId: a,
          }
        : null,
    );
  }, [history, o, a]);
  React.useEffect(() => () => history.cancel(), [history]);
}
// 在慢查询时延迟显示分类加载提示，避免快速切换时闪烁。
export function useCategorySpinner(phase, t, n) {
  let pending = "leaving" === phase || "loading" === phase,
    [visible, setVisible] = React.useState(false),
    [startedAt, setStartedAt] = React.useState(null);
  React.useEffect(() => {
    if (!pending) {
      setVisible(false);
      setStartedAt(null);
      return;
    }
    let e = window.setTimeout(() => setVisible(true), 300);
    return () => window.clearTimeout(e);
  }, [pending]);
  React.useEffect(() => {
    "loading" === phase && t && visible && null === startedAt && setStartedAt(performance.now());
  }, [t, phase, visible, startedAt]);
  React.useEffect(() => {
    if ("settling" !== phase) return;
    let t = window.setTimeout(
      () =>
        n({
          type: "finishRefreshSettle",
        }),
      480,
    );
    return () => window.clearTimeout(t);
  }, [n, phase]);
  React.useEffect(() => {
    if ("loading" !== phase || t) return;
    let r = null === startedAt ? 0 : 250 - (performance.now() - startedAt);
    if (r <= 0)
      return void n({
        type: "finishLoading",
      });
    let i = window.setTimeout(
      () =>
        n({
          type: "finishLoading",
        }),
      r,
    );
    return () => window.clearTimeout(i);
  }, [t, n, phase, startedAt]);
  React.useEffect(() => {
    if ("entering" !== phase) return;
    let t = 0,
      r = window.requestAnimationFrame(() => {
        t = window.requestAnimationFrame(() => {
          n({
            type: "finishEntry",
          });
        });
      });
    return () => {
      window.cancelAnimationFrame(r);
      window.cancelAnimationFrame(t);
    };
  }, [n, phase]);
  return "loading" === phase && null !== startedAt;
}
