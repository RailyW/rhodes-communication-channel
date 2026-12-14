import { hostBridge, notificationApi } from "./bridge/runtime";
import { usePlayback } from "./music/PlaybackProvider";
import { useStartupShown } from "./startup/controller";
import React from "react";
import { categoryReducer, initialCategory } from "./feed/history";
import { ChannelTracker, sendChannelEvent } from "./bridge/events";
import { ErrorCode, translations } from "./i18n";
import { postKeys } from "./posts/queries";
import { isListExpired, isPostMissing } from "./posts/model";
import { captureException } from "./vendor/diagnostics";
import { PostCard } from "./feed/PostCard";
import { ChannelScreen } from "./feed/ChannelScreen";
import { queryClient } from "./vendor/client";

import { useChannelData } from "./posts/useChannelData";
import { useInitialLoader, useEntryMotion } from "./startup/useInitialLoader";
import { useCategoryUpdates, useReadPosition, useCategorySpinner } from "./feed/useCategory";
import { usePagination } from "./feed/usePagination";

// 协调频道查询、选择状态、页面生命周期和列表交互。
var ChannelPage = function () {
  var e, t, n, r, i, o;
  let exitingRef,
    notifications = (0, notificationApi.v$)(),
    playback = usePlayback(),
    startupShown = useStartupShown(),
    [selection, setSelection] = React.useState(null),
    [backgroundError, setBackgroundError] = React.useState(false),
    handleBackgroundError = React.useCallback(() => setBackgroundError(true), []),
    [backgroundMode, setBackgroundMode] = React.useState(false),
    [categoryTransition, dispatchCategory] = React.useReducer(categoryReducer, "all", initialCategory),
    [backgroundReady, setBackgroundReady] = React.useState(false),
    [columnWidth, setColumnWidth] = React.useState(0),
    [paginationPreparing, setPaginationPreparing] = React.useState(false),
    [postUnavailable, setPostUnavailable] = React.useState(false),
    [tracking] = React.useState(() => new ChannelTracker(sendChannelEvent)),
    appRef = React.useRef(null),
    pullRefreshRef = React.useRef(null),
    previousNotesRef = React.useRef([]),
    notesRef = React.useRef([]),
    {
      previewQuery,
      currentUser,
      authMessage,
      canRequestContent,
      categoryQuery,
      emojiQuery,
      postQuery,
      refreshPosts,
      liveNotes,
      recoverExpiredPostList,
      isNextPageError,
      favoriteMutation,
      emojis,
      categories,
      notes,
      username,
    } = useChannelData(categoryTransition.selectedCategory),
    visibleNotes = "leaving" === categoryTransition.phase ? previousNotesRef.current : notes;
  React.useEffect(() => {
    "leaving" !== categoryTransition.phase && (previousNotesRef.current = []);
  }, [categoryTransition.phase]);
  React.useEffect(() => {
    null == notifications ||
      notifications.recordEvent(notificationApi.E4.ContentChanged, visibleNotes.length);
  }, [notifications, visibleNotes.length]);
  React.useEffect(() => {
    null == notifications ||
      notifications.recordEvent(notificationApi.E4.BackgroundView, Number(backgroundMode));
  }, [notifications, backgroundMode]);
  let { error, fetchNextPage, hasNextPage, isError, isLoading, isRefetching } = postQuery,
    { isLoading: loadingCategories } = categoryQuery,
    { error: emojiError, isLoading: loadingEmojis } = emojiQuery,
    skipContent = !canRequestContent && (null !== authMessage || null !== previewQuery.request),
    initialLoader = useInitialLoader({
      querySettled: [
        null !== previewQuery.request || undefined !== currentUser || null !== authMessage,
        (canRequestContent && !isLoading) || skipContent,
        (canRequestContent && !loadingCategories) || skipContent,
        (canRequestContent && !loadingEmojis) || skipContent,
        previewQuery.isSettled,
      ],
      notes: visibleNotes,
      emojis,
      columnWidth: columnWidth,
      backgroundSettled: backgroundReady,
      errorMessage:
        null != authMessage
          ? authMessage
          : backgroundError || (isError && 0 === visibleNotes.length)
            ? translations.get("loading.networkError", {
                code: ErrorCode.REQUEST_FAILED,
              })
            : null,
    }),
    { isPageVisible, isEntryMotionReady, showLoader, handleLoaderExited } = useEntryMotion(
      initialLoader.isReady && startupShown,
      initialLoader.message,
    ),
    { prepareCategoryChange } = useCategoryUpdates({
      enabled: canRequestContent,
      phase: categoryTransition.phase,
      visible: isPageVisible,
      successful: postQuery.isSuccess,
      notes: liveNotes,
      feedbackRef: pullRefreshRef,
    }),
    exitChannel =
      ((exitingRef = React.useRef(false)),
      React.useCallback(() => {
        if (exitingRef.current) return;
        exitingRef.current = true;
        let e = 0,
          t = new Promise((t) => {
            e = window.setTimeout(t, 200);
          }),
          n = () => {
            window.clearTimeout(e);
            hostBridge.WebView.close().catch((e) => {
              captureException(e, {
                tags: {
                  webviewAction: "close",
                },
              });
            });
          };
        Promise.race([tracking.leave(), t]).then(n, n);
      }, [tracking]));
  React.useEffect(() => {
    let e = (e) => {
      "Escape" !== e.key ||
        e.repeat ||
        e.isComposing ||
        e.defaultPrevented ||
        // 编辑器打开时由原生对话框处理 Esc，避免触发频道退出动画。
        document.querySelector(".rc-dialog[open]") ||
        selection ||
        (e.preventDefault(), backgroundMode ? setBackgroundMode(false) : exitChannel());
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  }, [backgroundMode, exitChannel, selection]);
  let categoryTransitioning = "idle" !== categoryTransition.phase,
    feedLeaving = "leaving" === categoryTransition.phase || "loading" === categoryTransition.phase,
    showCategoryLoading =
      (canRequestContent && isLoading && "leaving" !== categoryTransition.phase) ||
      "loading" === categoryTransition.phase;
  React.useEffect(() => {
    notesRef.current = visibleNotes;
  }, [visibleNotes]);
  React.useEffect(() => {
    selection || playback.closeDetail();
  }, [playback, selection]);
  let pagination = usePagination({
      canLoad:
        !!hasNextPage && !isLoading && !isRefetching && !paginationPreparing && !categoryTransitioning,
      fetchNextPage: () =>
        fetchNextPage({
          throwOnError: true,
        }),
      isCursorExpired: isListExpired,
      recoverExpiredCursor: () => {
        var e;
        null == (e = appRef.current) || e.scrollTo(0, 0);
        return recoverExpiredPostList();
      },
      onFailure: () => {
        var e;
        return null == (e = pullRefreshRef.current) ? undefined : e.showError();
      },
      onRecovered: () => {
        var e;
        return null == (e = pullRefreshRef.current) ? undefined : e.showUpdated([]);
      },
      scrollContainerRef: appRef,
    }),
    resetPagination = pagination.reset;
  React.useEffect(() => {
    error && !isListExpired(error) && captureException(error);
  }, [error]);
  React.useEffect(() => {
    emojiError && captureException(emojiError);
  }, [emojiError]);
  React.useEffect(() => {
    if (!postUnavailable) return;
    let e = window.setTimeout(() => setPostUnavailable(false), 3e3);
    return () => window.clearTimeout(e);
  }, [postUnavailable]);
  React.useEffect(() => {
    var e;
    !isError ||
      !isPageVisible ||
      isNextPageError() ||
      null == (e = pullRefreshRef.current) ||
      e.showError();
  }, [isError, isPageVisible, isNextPageError]);
  React.useEffect(() => {
    let e = previewQuery.data;
    isPageVisible &&
      e &&
      (playback.openDetail("music" === e.item.type),
      setSelection((t) =>
        null != t
          ? t
          : {
              id: e.item.id,
              type: e.item.type,
              note: e.item,
              origin: null,
              previewDetail: e.detail,
            },
      ));
  }, [playback, isPageVisible, previewQuery.data]);
  useReadPosition({
    uid: null == currentUser ? undefined : currentUser.uid,
    postId:
      null == (n = postQuery.data) || null == (t = n.pages[0]) || null == (e = t.list[0])
        ? undefined
        : e.id,
    category: categoryTransition.queryCategory,
    visible: isPageVisible && "idle" === categoryTransition.phase,
    preview: null !== previewQuery.request,
    successful: postQuery.isSuccess,
    fetching: postQuery.isFetching,
  });
  React.useEffect(() => {
    !isPageVisible ||
      showLoader ||
      showCategoryLoading ||
      tracking.trackPostLoad(
        visibleNotes.filter((e) => {
          var t;
          return e.id !== (null == (t = previewQuery.data) ? undefined : t.item.id);
        }),
        categoryTransition.queryCategory,
      );
  }, [
    categoryTransition.queryCategory,
    isPageVisible,
    visibleNotes,
    null == (r = previewQuery.data) ? undefined : r.item.id,
    showCategoryLoading,
    showLoader,
    tracking,
  ]);
  let showCategorySpinner = useCategorySpinner(
      categoryTransition.phase,
      canRequestContent && (isLoading || postQuery.isFetching),
      dispatchCategory,
    ),
    // 原版 FeedScroll 将空作者列表映射为 latest。保留手势、回弹和提示，不重新请求数据。
    refreshFeed = React.useCallback(
      async () => ({
        authors: [],
      }),
      [],
    ),
    showUpdated = React.useCallback(() => {
      var e;
      null == (e = pullRefreshRef.current) ||
        e.showUpdated(
          (function (e, t) {
            let n = new Set(e.map((e) => e.id)),
              r = new Set(),
              i = [];
            for (let e of t)
              if (
                !n.has(e.id) &&
                !r.has(e.author.id) &&
                (r.add(e.author.id),
                i.push({
                  id: e.author.id,
                  avatar: e.author.avatar,
                }),
                2 === i.length)
              )
                break;
            return i;
          })([], visibleNotes),
        );
    }, [visibleNotes]),
    showLatest = React.useCallback(() => {
      var e;
      null == (e = pullRefreshRef.current) || e.showLatest();
    }, []),
    showError = React.useCallback(() => {
      var e;
      null == (e = pullRefreshRef.current) || e.showError();
    }, []),
    handleFavoriteError = React.useCallback(
      (e) => {
        var t, n;
        if (!isPostMissing(e)) {
          captureException(e);
          null == (n = pullRefreshRef.current) || n.showError();
          return;
        }
        setPostUnavailable(true);
        resetPagination();
        null == (t = appRef.current) || t.scrollTo(0, 0);
        refreshPosts().catch(() => {
          var e;
          null == (e = pullRefreshRef.current) || e.showError();
        });
      },
      [refreshPosts, resetPagination],
    ),
    // 卡片和详情共享收藏队列，连续操作由查询层串行提交。
    handleLike = React.useCallback(
      (id) => {
        if (previewQuery.data?.item.id === id) return;
        const note = notesRef.current.find((item) => item.id === id);
        if (!note) return;
        favoriteMutation.mutate(
          { id, nextFavorited: !note.isLiked },
          {
            onPersisted: (_, liked) => tracking.trackFavorite(note, liked),
            onError: handleFavoriteError,
          },
        );
      },
      [favoriteMutation.mutate, handleFavoriteError, previewQuery.data?.item.id, tracking],
    ),
    // 动画期间保持首次点击的来源，防止快速连点改写返回目标。
    openDetail = React.useCallback(
      (item) => {
        notifications?.recordEvent(
          notificationApi.E4.DetailOpen,
          item.type === "music" ? 1 : item.type === "pic" ? 2 : 0,
        );
        playback.openDetail(item.type === "music");
        const previewDetail =
          previewQuery.data?.item.id === item.id ? previewQuery.data.detail : undefined;
        if (!previewDetail) tracking.trackPostClick(item.note);
        setSelection((current) => current ?? (previewDetail ? { ...item, previewDetail } : item));
      },
      [playback, previewQuery.data, tracking, notifications],
    ),
    handleDetailExited = React.useCallback(() => {
      null == notifications || notifications.recordEvent(notificationApi.E4.DetailClose);
      playback.closeDetail();
      setSelection(null);
    }, [playback, notifications]),
    changeCategory = React.useCallback(
      (e) => {
        "idle" === categoryTransition.phase &&
          e !== categoryTransition.selectedCategory &&
          ((previousNotesRef.current = visibleNotes),
          prepareCategoryChange(e),
          null == notifications ||
            notifications.recordEvent(
              notificationApi.E4.CategoryChange,
              "all" === e ? -1 : "favorites" === e ? -2 : e,
            ),
          tracking.trackFilterChange(categoryTransition.selectedCategory, e),
          resetPagination(),
          dispatchCategory({
            type: "select",
            category: e,
          }));
      },
      [categoryTransition, visibleNotes, prepareCategoryChange, tracking, notifications, resetPagination],
    ),
    finishFeedTransition = React.useCallback(
      (e) => {
        if (
          e.target === e.currentTarget &&
          "opacity" === e.propertyName &&
          "leaving" === categoryTransition.phase
        ) {
          var t;
          null == (t = appRef.current) || t.scrollTo(0, 0);
          dispatchCategory({
            type: "finishContentExit",
          });
        }
      },
      [categoryTransition.phase],
    ),
    renderItem = React.useCallback(
      (e, t) => {
        var n;
        return (
          <PostCard
            item={e}
            emojis={emojis}
            username={username}
            layoutWidth={t.width}
            isPreview={(null == (n = previewQuery.data) ? undefined : n.item.id) === e.id}
            onLike={handleLike}
            onOpen={openDetail}
          />
        );
      },
      [emojis, handleLike, openDetail, null == (o = previewQuery.data) ? undefined : o.item.id, username],
    ),
    toggleBackground = React.useCallback(() => setBackgroundMode((e) => !e), []),
    handleBackgroundReady = React.useCallback(() => setBackgroundReady(true), []);
  return (
    <ChannelScreen
      backgroundMode={backgroundMode}
      backgroundSettled={handleBackgroundReady}
      backgroundFailed={handleBackgroundError}
      initialPageVisible={isPageVisible}
      initialEntryMotionReady={isEntryMotionReady}
      showInitialLoader={showLoader}
      initialLoadProgress={initialLoader.progress}
      initialLoadMessage={initialLoader.message}
      categoryTransition={categoryTransition}
      categories={categories}
      selection={selection}
      notes={visibleNotes}
      emojis={emojis}
      username={username}
      tracking={tracking}
      previewRequested={null !== previewQuery.request}
      previewError={previewQuery.isError}
      postUnavailable={postUnavailable}
      showCategoryLoading={showCategoryLoading}
      showCategorySpinner={showCategorySpinner}
      categoryTransitioning={categoryTransitioning}
      feedLeaving={feedLeaving}
      feedError={isError}
      paginationLoading={pagination.loading}
      paginationPreparing={paginationPreparing}
      onPaginationPreparingChange={setPaginationPreparing}
      hasNextPage={hasNextPage}
      appRef={appRef}
      pullRefreshRef={pullRefreshRef}
      sentinelRef={pagination.sentinelRef}
      renderItem={renderItem}
      onInitialColumnWidthChange={
        initialLoader.isReady || initialLoader.message ? undefined : setColumnWidth
      }
      onToggleBackground={toggleBackground}
      onExit={exitChannel}
      onCreated={async (editing) => {
        await queryClient.invalidateQueries(postKeys.lists());
        if (editing) return;
        if (!["all", "mine"].includes(categoryTransition.selectedCategory)) changeCategory("all");
        appRef.current?.scrollTo(0, 0);
      }}
      onCategoryChange={changeCategory}
      onRefresh={refreshFeed}
      onFeedTransitionEnd={finishFeedTransition}
      onFavoriteError={handleFavoriteError}
      onDetailExited={handleDetailExited}
      onShowUpdated={showUpdated}
      onShowLatest={showLatest}
      onShowError={showError}
      onInitialLoaderExited={handleLoaderExited}
    />
  );
};
export { ChannelPage };
