import { hostBridge, layoutUnits, notificationApi, sharedImages } from "../bridge/runtime";
import { loadModule } from "../vendor/runtime";
import { OutlinedText } from "../components/OutlinedText";
import { useCapability } from "../startup/capabilities";
import React from "react";
import { useChannelViewport } from "../viewport";
import { captureBackdrop } from "../image/geometry";
import { ChannelBackground, sceneAssets } from "../startup/ChannelBackground";
import { deviceUtils } from "../startup/controller";
import { ErrorBoundary, noticeClass } from "../components/ErrorBoundary";
import { ChannelHeader } from "../components/ChannelHeader";
import { FeedFooter, InitialLoader, LoadingCaption } from "../startup/Loading";
import { Editor } from "../creator/index";
import { CategoryPicker } from "../components/CategoryPicker";
import { ErrorCode, translations } from "../i18n";
import { FeedScroll } from "./FeedScroll";
import { FeedLayout } from "./FeedLayout";
import { PostDetail } from "../detail/PostDetail";
import { StartupCover } from "../startup/ChannelScale";

// 组合频道背景、入口、列表、详情和加载界面。
function isTouchEvent(e) {
  return "touches" in e && "changedTouches" in e;
}
function findTouch(e, t) {
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n];
    if ((null == r ? undefined : r.identifier) === t) return r;
  }
}
function FeedMessage(e) {
  let { message } = e;
  return (
    <div className={"".concat("uXwkqR", " ").concat("GbUDhL")}>
      <sharedImages.p className="GhFpwr" src={loadModule(1883)} />
      <OutlinedText
        className="Pssj5I"
        text={message}
        fontSize={34}
        fontFamily="inherit"
        fillColor={"#fff"}
        borderWidth={1}
        borderColor={"#000"}
        letterSpacing={2}
        lineHeightRatio={1.6}
        padding={2}
      />
    </div>
  );
}
function ChannelScreen(e) {
  let t,
    {
      backgroundMode,
      backgroundSettled,
      backgroundFailed,
      initialPageVisible,
      initialEntryMotionReady,
      showInitialLoader,
      initialLoadProgress,
      initialLoadMessage,
      categoryTransition,
      categories,
      selection,
      notes,
      emojis,
      username,
      tracking,
      previewRequested,
      previewError,
      postUnavailable,
      showCategoryLoading,
      showCategorySpinner,
      categoryTransitioning,
      feedLeaving,
      feedError,
      paginationLoading,
      paginationPreparing,
      onPaginationPreparingChange,
      hasNextPage,
      appRef,
      pullRefreshRef,
      sentinelRef,
      renderItem,
      onToggleBackground,
      onExit,
      onCategoryChange,
      onRefresh,
      onFeedTransitionEnd,
      onFavoriteError,
      onDetailExited,
      onShowUpdated,
      onShowLatest,
      onShowError,
      onInitialLoaderExited,
      onInitialColumnWidthChange,
    } = e,
    { flags, tier } = useCapability(),
    [K, Y] = React.useState(true),
    [Q, X] = React.useState(true),
    [J, Z] = React.useState(false),
    [ee, et] = React.useState(true),
    [en, er] = React.useState(false),
    [ei, eo] = React.useState(null),
    ea = React.useRef(null),
    [es, eu] = React.useState(true);
  !(function (e, t) {
    let n = useChannelViewport(),
      r = React.useRef(n);
    r.current = n;
    let i = n.width > 0 && n.height > 0,
      [o, a] = React.useState(null);
    React.useEffect(() => {
      var n, o;
      let s, u, l, c;
      return e && i
        ? ((n = document),
          (o = () => r.current),
          (u = null),
          (l = false),
          (c = () => {
            let e = n.querySelector("[data-backdrop-scene]"),
              r = o();
            if (
              !(null == e ? undefined : e.hasAttribute("data-backdrop-ready")) ||
              e === u ||
              r.width <= 0 ||
              r.height <= 0
            )
              return;
            u = e;
            null == s || s();
            let i = performance.now();
            a({
              status: "capturing",
            });
            s = captureBackdrop(
              n,
              r,
              t.current,
              (n) => {
                l ||
                  u !== e ||
                  ((t.current = n),
                  a({
                    status: "ready",
                    elapsedMs: performance.now() - i,
                  }));
              },
              (t) => {
                l ||
                  u !== e ||
                  a({
                    status: "failed",
                    error: t.message,
                  });
              },
            );
          }),
          n.addEventListener(sceneAssets.oM, c),
          a({
            status: "waiting",
          }),
          c(),
          () => {
            l = true;
            n.removeEventListener(sceneAssets.oM, c);
            null == s || s();
          })
        : void a(null);
    }, [e, i, t]);
  })(es, ea);
  React.useEffect(() => {
    es || Q || J || ee || en || (ea.current = null);
  }, [es, Q, J, ee, en]);
  let [el, ec] = React.useState(null),
    [ef, ed] = React.useState("hidden");
  React.useEffect(() => {
    if (
      hostBridge.Bridge.getPlatform() === hostBridge.Platform.iOS &&
      "1" !== new URLSearchParams(window.location.search).get("nativeTap")
    ) {
      var e;
      let t, n, r, i, o, a, s, u, l, c, f, d, h;
      t = (e = window).document;
      n = null;
      r = -1 / 0;
      i = null;
      o = (t) => {
        if (((i = null), !isTouchEvent(t) || 1 !== t.touches.length)) {
          n = null;
          return;
        }
        let r = t.changedTouches[0];
        n = r
          ? {
              identifier: r.identifier,
              x: r.clientX,
              y: r.clientY,
              startMs: e.performance.now(),
              prevented: false,
            }
          : null;
      };
      a = (e) => {
        n && e.defaultPrevented && (n.prevented = true);
      };
      s = (e) => {
        if (!n || !isTouchEvent(e)) return;
        let t = findTouch(e.touches, n.identifier);
        (1 !== e.touches.length ||
          !t ||
          Math.hypot(t.clientX - n.x, t.clientY - n.y) > (0, layoutUnits.q5)(28)) &&
          (n = null);
      };
      u = () => {
        n = null;
      };
      l = () => {
        r = e.performance.now();
      };
      c = (o) => {
        var a;
        let s = n;
        if (((n = null), !s || !isTouchEvent(o) || o.touches.length > 0)) return;
        let u = findTouch(o.changedTouches, s.identifier),
          l = e.performance.now();
        if (
          !u ||
          Math.hypot(u.clientX - s.x, u.clientY - s.y) > (0, layoutUnits.q5)(28) ||
          l - s.startMs > 500 ||
          s.prevented ||
          o.defaultPrevented ||
          r >= s.startMs - 120 ||
          !o.cancelable
        )
          return;
        let c =
          ((a = o.target),
          a instanceof Element && a.isConnected ? a : t.elementFromPoint(u.clientX, u.clientY));
        !c ||
          c.closest(
            'input, textarea, select, label, video, audio, [contenteditable=""], [contenteditable="true"], [data-native-tap]',
          ) ||
          c.closest("button:disabled, fieldset:disabled") ||
          (o.preventDefault(),
          (i = {
            atMs: l,
            x: u.clientX,
            y: u.clientY,
          }),
          c.dispatchEvent(
            new MouseEvent("click", {
              bubbles: true,
              cancelable: true,
              view: e,
              detail: 1,
              clientX: u.clientX,
              clientY: u.clientY,
              screenX: u.screenX,
              screenY: u.screenY,
            }),
          ));
      };
      f = (t) => {
        let n = i;
        if (n && t.isTrusted && t instanceof MouseEvent) {
          if (e.performance.now() - n.atMs > 800) {
            i = null;
            return;
          }
          Math.hypot(t.clientX - n.x, t.clientY - n.y) > (0, layoutUnits.q5)(84) ||
            ((i = null), t.preventDefault(), t.stopImmediatePropagation());
        }
      };
      d = {
        capture: true,
      };
      h = {
        capture: true,
        passive: true,
      };
      e.addEventListener("touchstart", o, h);
      e.addEventListener("touchstart", a, {
        passive: true,
      });
      e.addEventListener("touchmove", s, h);
      e.addEventListener("touchcancel", u, h);
      e.addEventListener("touchend", c, {
        passive: false,
      });
      e.addEventListener("click", f, d);
      t.addEventListener("scroll", l, h);
      return () => {
        e.removeEventListener("touchstart", o, d);
        e.removeEventListener("touchstart", a);
        e.removeEventListener("touchmove", s, d);
        e.removeEventListener("touchcancel", u, d);
        e.removeEventListener("touchend", c);
        e.removeEventListener("click", f, d);
        t.removeEventListener("scroll", l, d);
      };
    }
  }, []);
  let eh = null === selection && !categoryTransitioning && !feedLeaving && !showInitialLoader;
  t = (0, notificationApi.v$)();
  React.useEffect(() => {
    let e;
    if (!t) return;
    let n = () => {
      var n, r, i, o, a, s, u, l, c, f, d, h, p;
      let g = (0, deviceUtils.tX)();
      g !== e &&
        ((e = g),
        t.recordSettings({
          atMs: performance.now(),
          tier,
          targetBackgroundFps:
            "off" === flags.background3d
              ? 0
              : 1e3 /
                (null != (n = null == g ? undefined : g.frameIntervalMs)
                  ? n
                  : flags.backgroundFrameIntervalMs),
          status: null != (r = null == g ? undefined : g.status) ? r : "unknown",
          backend: null != (i = null == g ? undefined : g.actualBackend) ? i : null,
          viewportWidth:
            null != (o = null == g || null == (c = g.viewport) ? undefined : c.width)
              ? o
              : window.innerWidth,
          viewportHeight:
            null != (a = null == g || null == (f = g.viewport) ? undefined : f.height)
              ? a
              : window.innerHeight,
          bufferWidth:
            null != (s = null == g || null == (d = g.drawingBufferSize) ? undefined : d.width) ? s : 0,
          bufferHeight:
            null != (u = null == g || null == (h = g.drawingBufferSize) ? undefined : h.height) ? u : 0,
          pixelRatio: null != (l = null == g || null == (p = g.pixelRatio) ? undefined : p.x) ? l : 0,
        }));
    };
    n();
    return (0, deviceUtils.k4)(n);
  }, [flags, tier, t]);
  let ep = [
    flags.background3d,
    flags.backgroundGrid.x,
    flags.backgroundGrid.z,
    flags.backgroundPixelRatioCap,
    flags.backgroundMaxRenderSize.width,
    flags.backgroundMaxRenderSize.height,
    flags.useInstancedLines,
  ].join(":");
  return (
    <ErrorBoundary>
      <ChannelBackground
        onSettled={backgroundSettled}
        onError={backgroundFailed}
        ambientMotionPaused={null !== selection}
        key={ep}
      />
      {false}
      {!backgroundMode && <ChannelHeader onExit={onExit} detailBackdrop={selection ? ef : null} />}
      {!backgroundMode && <LoadingCaption />}
      {!backgroundMode && (
        <div className={"".concat("RNt_xg", " ").concat(initialPageVisible ? "mhYSoZ" : "")}>
          {/* 与分类入口共享可见性和转场锁；本地作品复用频道的查询刷新流程。 */}
          <Editor
            disabled={Boolean(selection) || categoryTransitioning}
            emojis={emojis}
            username={username}
            onCreated={e.onCreated}
          />
          <CategoryPicker
            categories={categories}
            value={categoryTransition.selectedCategory}
            onChange={onCategoryChange}
            disabled={null !== selection}
            selectionLocked={categoryTransitioning}
          />
          {previewRequested && previewError && (
            <div className={noticeClass}>{translations.get("preview.loadFailed")}</div>
          )}
          {postUnavailable && (
            <div className={noticeClass}>{translations.get("noteDetail.unavailable")}</div>
          )}
          <div
            ref={appRef}
            className={"".concat("HNj0nO", " ").concat(K && eh ? "m0GU5s" : "")}
            data-scroll-root={true}
          >
            <FeedScroll
              controlledTouch={K}
              refreshDisabled={categoryTransitioning}
              mouseEnabled={eh}
              ref={pullRefreshRef}
              onRefresh={onRefresh}
              scrollContainerRef={appRef}
              loading={showCategorySpinner}
            >
              <main
                className={"".concat("BD1hi6", " ").concat(feedLeaving ? "QDWgxd" : "")}
                data-category-transition={categoryTransition.phase}
                onTransitionEnd={onFeedTransitionEnd}
              >
                {showCategoryLoading ? null : 0 === notes.length ? (
                  <FeedMessage
                    message={
                      feedError
                        ? translations.get("loading.networkError", {
                            code: ErrorCode.REQUEST_FAILED,
                          })
                        : translations.get("app.empty")
                    }
                  />
                ) : (
                  <FeedLayout
                    items={notes}
                    renderItem={renderItem}
                    onColumnWidthChange={onInitialColumnWidthChange}
                    onPaginationPreparingChange={onPaginationPreparingChange}
                    paginationLoading={paginationLoading}
                    paginationReserved={!!hasNextPage && notes.length > 0}
                    scrollContainerRef={appRef}
                    entryMotionPaused={
                      !initialEntryMotionReady ||
                      "settling" === categoryTransition.phase ||
                      "entering" === categoryTransition.phase
                    }
                    footer={
                      <React.Fragment>
                        <div ref={sentinelRef} className="yfJTwu" />
                        {!hasNextPage && notes.length > 0 && !paginationPreparing && <FeedFooter />}
                      </React.Fragment>
                    }
                    key={""
                      .concat(categoryTransition.queryCategory, ":")
                      .concat(categoryTransition.entryVersion)}
                  />
                )}
              </main>
            </FeedScroll>
            {selection && (
              <PostDetail
                lightboxBackdropPrototype={
                  ee || en
                    ? {
                        backgroundSnapshot: ea,
                        root: appRef,
                        notes,
                        applyToBackdrop: ee,
                        preview: en,
                        onReport: undefined,
                      }
                    : undefined
                }
                backdropPrototype={
                  Q || J
                    ? {
                        backgroundSnapshot: ea,
                        root: appRef,
                        notes,
                        onReport: undefined,
                        applyToBackdrop: Q,
                        preview: J,
                      }
                    : undefined
                }
                selection={selection}
                emojis={emojis}
                username={username}
                tracking={tracking}
                onFavoriteError={onFavoriteError}
                onBackdropChange={ed}
                onExited={onDetailExited}
              />
            )}
          </div>
          {false}
        </div>
      )}
      {showInitialLoader && (
        <InitialLoader
          progress={initialLoadProgress}
          isLeaving={initialPageVisible}
          msg={initialLoadMessage}
          onExited={onInitialLoaderExited}
        />
      )}
      <StartupCover />
    </ErrorBoundary>
  );
}

export { ChannelScreen };
