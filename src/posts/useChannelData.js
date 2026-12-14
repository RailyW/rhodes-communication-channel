import { useStartupShown } from "../startup/controller";
import React from "react";
import { InfiniteObserver, parseQueryOptions, useBaseQuery, useQuery } from "../vendor/query";
import {
  categoryCacheKey,
  categoryQueryKey,
  defaultOptions,
  emojiCacheKey,
  emojiQueryKey,
  isCategoryCache,
  isEmojiCache,
  loadCategories,
  loadEmojis,
  nicknameSuffix,
  userQueryKey,
} from "./metadata";
import { getLocalUser, knownCodes } from "../bridge/container";
import { ErrorCode, translations } from "../i18n";
import { ChannelError } from "../vendor/http";
import { readSetting } from "../startup/settings";
import { cancelFeed, feedQueryOptions, invalidateFeed, postKeys, useFavorites } from "./queries";
import { loadPostPage } from "./model";
import { useQueryClient } from "../vendor/query-context";

// 分类和表情先用本机缓存填充，仍保留原版的后台更新时机。
function useCategories(enabled) {
  const placeholderData = React.useMemo(() => {
    const cache = readSetting(categoryCacheKey, isCategoryCache, undefined);
    return cache ? { categories: cache.categories } : undefined;
  }, []);
  return useQuery({
    queryKey: categoryQueryKey,
    queryFn: loadCategories,
    enabled,
    placeholderData,
    staleTime: 300_000,
  });
}
function useEmojis(enabled) {
  const placeholderData = React.useMemo(
    () => readSetting(emojiCacheKey, isEmojiCache, undefined)?.emojis,
    [],
  );
  return useQuery({ queryKey: emojiQueryKey, queryFn: loadEmojis, enabled, placeholderData });
}

// 游标由快照接口返回。新分类使用单独的查询键，避免切换时串页。
function usePostList(category, enabled) {
  return useBaseQuery(
    parseQueryOptions(
      {
        queryKey: postKeys.list(category),
        queryFn: ({ pageParam }) =>
          loadPostPage({ category, cursor: typeof pageParam === "string" ? pageParam : undefined }),
        enabled,
        getNextPageParam: (page) => (page.hasMore ? (page.nextCursor ?? undefined) : undefined),
      },
      undefined,
      undefined,
    ),
    InfiniteObserver,
  );
}

// 频道不启用上游后台的单篇预览。保留页面的阶段判断，不从网址读取上游凭据。
const previewQuery = { request: null, data: undefined, isError: false, isSettled: true };

/** 汇总当前分类的数据、收藏和刷新操作。错误提示与首屏进度沿用同一套就绪条件。 */
export function useChannelData(category) {
  const startupReady = useStartupShown();
  const { data: currentUser, error } = useQuery({
    queryKey: userQueryKey,
    queryFn: getLocalUser,
    staleTime: Infinity,
  });
  const canRequestContent = currentUser !== undefined && startupReady;
  const authMessage =
    currentUser === undefined && error
      ? translations.get("loading.networkError", {
          code:
            error instanceof ChannelError && knownCodes.has(error.code)
              ? error.code
              : ErrorCode.REQUEST_FAILED,
        })
      : null;
  const categoryQuery = useCategories(canRequestContent);
  const emojiQuery = useEmojis(canRequestContent);
  const postQuery = usePostList(category, canRequestContent);
  const client = useQueryClient();
  const refreshPosts = React.useCallback(() => {
    invalidateFeed(client, category);
    return client.fetchQuery(feedQueryOptions(category));
  }, [client, category]);
  const recoverExpiredPostList = React.useCallback(
    () => client.resetQueries(postKeys.list(category), { exact: true }),
    [category, client],
  );
  const isNextPageError = React.useCallback(() => {
    const state = client.getQueryState(postKeys.list(category));
    return state?.status === "error" && cancelFeed(state.fetchMeta);
  }, [client, category]);
  const favoriteMutation = useFavorites();

  // 同一分类有多条记录时取最后一条。保留原版排序，列表沿用每一页内的顺序。
  const emojis = React.useMemo(() => ({ ...defaultOptions, ...emojiQuery.data }), [emojiQuery.data]);
  const categories = React.useMemo(() => {
    const unique = new Map();
    for (const entry of categoryQuery.data?.categories ?? []) unique.set(entry.id, entry);
    return [...unique.values()].sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);
  }, [categoryQuery.data?.categories]);
  const notes = React.useMemo(
    () => postQuery.data?.pages.flatMap((page) => page.list) ?? [],
    [postQuery.data],
  );
  const username = currentUser
    ? (currentUser.nickname?.trim().replace(nicknameSuffix, "").trim() ?? "")
    : undefined;
  return {
    previewQuery,
    currentUser,
    authMessage,
    canRequestContent,
    categoryQuery,
    emojiQuery,
    postQuery,
    refreshPosts,
    liveNotes: notes,
    recoverExpiredPostList,
    isNextPageError,
    favoriteMutation,
    emojis,
    categories,
    notes,
    username,
  };
}
