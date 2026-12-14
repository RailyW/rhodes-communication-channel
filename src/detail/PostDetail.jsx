import { useCapability } from "../startup/capabilities";
import React from "react";
import { useLayoutReady } from "../startup/ChannelScale";
import { layoutUnits, portalApi, postFormat } from "../bridge/runtime";
import { DetailTransition, textureSize } from "./DetailTransition";
import { useQueryClient } from "../vendor/query-context";
import { useQuery } from "../vendor/query";
import { postKeys, useFavorites } from "../posts/queries";
import { MusicProgress } from "../music/MusicProgress";
import { DetailBackdrop, DetailContent, musicRatioStyle } from "./DetailContent";
import { translations } from "../i18n";
import { TextCover } from "../text/RichText";
import { ImageGallery } from "../image/ImageGallery";
import { FluidCanvas, FluidCover } from "../music/FluidCover";
import { isPostMissing } from "../posts/model";
import { channelStage } from "../viewport";

import { useDetailTracking } from "./useDetailTracking";
import { useTrackPlayer } from "./useTrackPlayer";

// 详情弹窗负责装载数据、传递媒体引用及处理关闭请求。
function PostDetail(props) {
  var t, n, r, i, o, a, s, u, l, c, f, d, h, postId, g;
  let client,
    detailKey,
    {
      lightboxBackdropPrototype,
      backdropPrototype,
      selection,
      emojis,
      username,
      tracking,
      onFavoriteError,
      onBackdropChange,
      onExited,
    } = props,
    { flags } = useCapability(),
    [A, j] = React.useState(false),
    C = !!((null == backdropPrototype ? undefined : backdropPrototype.applyToBackdrop) && A),
    hasPreviewDetail = undefined !== selection.previewDetail,
    [detailPhase, setDetailPhase] = React.useState(selection.origin ? "measuring" : "open"),
    [D, N] = React.useState(false),
    [I, F] = React.useState(false),
    textRef = React.useRef(null),
    pictureRef = React.useRef(null),
    musicRef = React.useRef(null),
    q = (function () {
      let e = useLayoutReady(),
        t = React.useSyncExternalStore(layoutUnits.zq, layoutUnits.ny, layoutUnits.ny);
      if (!e) return 1;
      let n = (0, layoutUnits.q5)(Number("981"), t);
      return textureSize(n, n / postFormat.vp);
    })(),
    [W, H] = React.useState(false),
    V = "image" === flags.fluidCover || W,
    z = (function (e) {
      let [t, n] = React.useState(false);
      React.useEffect(() => {
        if (!e || t) return;
        let r = 0,
          i = requestAnimationFrame(() => {
            r = requestAnimationFrame(() => n(true));
          });
        return () => {
          cancelAnimationFrame(i);
          cancelAnimationFrame(r);
        };
      }, [e, t]);
      return t;
    })("music" === selection.type && !V && "open" === detailPhase && !D),
    $ = React.useRef(null),
    K = React.useRef(null),
    Y = React.useRef(null),
    { data, error, isError, isLoading, isPlaceholderData } =
      ((postId = hasPreviewDetail ? null : selection.id),
      (client = useQueryClient()),
      useQuery({
        queryKey: (detailKey = postKeys.detail(null != postId ? postId : "")),
        queryFn: () => {
          let e = client.getQueryData(detailKey);
          if (!e) throw Error("post detail is missing from cache");
          return e;
        },
        enabled: !!postId,
      })),
    favoriteMutation = useFavorites(),
    detail = null != (t = selection.previewDetail) ? t : data,
    loadFailed = !hasPreviewDetail && isError,
    loading = !hasPreviewDetail && isLoading,
    note = selection.note,
    textStyle =
      (null == (o = note.coverParams) ? undefined : o.type) === "text" ? note.coverParams : null,
    fluidParams =
      (null == (a = note.coverParams) ? undefined : a.type) === "music"
        ? note.coverParams.fluid
        : postFormat.C6,
    showPlaceholder = loading || !detail || loadFailed,
    fullyOpen = "open" === detailPhase && !D,
    ec =
      "measuring" !== detailPhase &&
      "unsettling" !== detailPhase &&
      "returning" !== detailPhase &&
      "exited" !== detailPhase &&
      !D,
    ef =
      "measuring" !== detailPhase &&
      "moving" !== detailPhase &&
      "returning" !== detailPhase &&
      "exited" !== detailPhase,
    {
      detailScrollRef,
      finishDetailTracking,
      handleAudioEnd,
      handleAudioStart,
      handleAudioToggle,
      handleDetailScroll,
      handleImageClick,
      handleImageExposed,
      trackingReady,
      trackFavorite,
    } = useDetailTracking({
      selection,
      detail: detail,
      phase: detailPhase,
      isPreview: hasPreviewDetail,
      isPlaceholderData,
      tracking,
    }),
    { progressRef, isPlaying, playRequested, toggle, pause, failureNoticeId } = useTrackPlayer(
      selection.id,
      null != (n = null == detail || null == (s = detail.music) ? undefined : s.url) ? n : null,
      {
        autoPlay:
          (hasPreviewDetail ? "open" === detailPhase : trackingReady) &&
          "music" === selection.type &&
          fullyOpen,
        onStart: handleAudioStart,
        onEnd: handleAudioEnd,
        onUserToggle: handleAudioToggle,
      },
    ),
    coverRef = "text" === selection.type ? textRef : "pic" === selection.type ? pictureRef : musicRef,
    images = React.useMemo(
      () => ((null == detail ? undefined : detail.images.length) ? detail.images : [note.coverUrl]),
      [null == detail ? undefined : detail.images, note.coverUrl],
    );
  React.useEffect(() => {
    let e = Y.current;
    if (e) {
      let t;
      t = (e) => e.preventDefault();
      e.addEventListener("touchmove", t, {
        passive: false,
      });
      return () => e.removeEventListener("touchmove", t);
    }
  }, []);
  React.useEffect(() => {
    var e;
    "open" === detailPhase &&
      (null == (e = K.current) ||
        e.focus({
          preventScroll: true,
        }));
  }, [detailPhase]);
  let eC = React.useCallback(() => {
    var e, t, n, r;
    D ||
      (pause("exit_detail"),
      finishDetailTracking(),
      F(
        "pic" === selection.type &&
          ((n = null != (e = null == (t = $.current) ? undefined : t.aspectRatio) ? e : null),
          (r = note.coverAspectRatio),
          null !== n && n > 0 && r > 0 && Math.abs(n / r - 1) > 0.01),
      ),
      N(true));
  }, [D, finishDetailTracking, note.coverAspectRatio, pause, selection.type]);
  React.useEffect(() => {
    if (selection.origin || !D) return;
    let e = "crossFade" === flags.coverFlip,
      t = window.setTimeout(onExited, e ? 80 : 420);
    return () => window.clearTimeout(t);
  }, [D, flags.coverFlip, onExited, selection.origin]);
  React.useEffect(() => {
    let e = (e) => {
      "Escape" === e.key &&
        !e.isComposing &&
        (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || eC());
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  }, [eC]);
  let eT = React.useCallback(() => H(true), []),
    eR = React.useCallback((e) => {
      pictureRef.current = e;
    }, []),
    eM = React.useCallback((e) => {
      $.current = e;
    }, []),
    eD = React.useCallback(() => {
      var e, t;
      return null != (e = null == (t = $.current) ? undefined : t.url) ? e : null;
    }, []),
    eN = "measuring" !== detailPhase,
    eI = D && (!selection.origin || "returning" === detailPhase || "exited" === detailPhase);
  g = eI ? "closing" : eN ? "visible" : "hidden";
  React.useLayoutEffect(() => {
    onBackdropChange(g);
  }, [g, onBackdropChange]);
  React.useLayoutEffect(() => () => onBackdropChange("hidden"), [onBackdropChange]);
  let eF = (function (e, t) {
      let n = arguments.length > 2 && undefined !== arguments[2] && arguments[2];
      return (
        "measuring" === e ||
        "moving" === e ||
        ("handback" === e && !("music" === t || ("pic" === t && n))) ||
        "returning" === e
      );
    })(detailPhase, selection.type, I),
    eL = "measuring" !== detailPhase;
  return portalApi.createPortal(
    <div
      className={""
        .concat("PV4DGA", " ")
        .concat(eN ? "bouCeh" : "", " ")
        .concat(eI ? "LFzF1o" : "", " ")
        .concat(flags.backdropBlur || C ? "" : "TjikwR", " ")
        .concat(C ? "GrTPnI" : "")}
    >
      <button ref={Y} type="button" className={"".concat("nBs2Yk", " ").concat("hbn8x4")} onClick={eC} />
      <div className={"".concat("upNkSQ", " ").concat("_HCxqy")} data-backdrop-detail-panel="">
        {backdropPrototype && <DetailBackdrop source={backdropPrototype} onReady={j} />}
        <div className={"".concat("SR7U9I", " ").concat("USUI57")} data-backdrop-detail-text="">
          <div className="SxRfxJ">
            <span className="qdtfsu">{note.category}</span>
            {note.categoryLabels && note.categoryLabels.length > 0 && (
              <span className="cbrmVl">{note.categoryLabels.join(" \xb7 ")}</span>
            )}
            {hasPreviewDetail && <span className="FWu9wb">{translations.get("preview.badge")}</span>}
          </div>
          <button ref={K} type="button" className="CJRFU8" onClick={eC} disabled={D}>
            <span className="Zm0vHG" />
          </button>
        </div>
        <div className="S780Vf" data-backdrop-detail-body="">
          <div
            className={""
              .concat("ShnXJJ", " ")
              .concat("ALw27I", " ")
              .concat(eF && "pic" !== selection.type ? "ZcHo4G" : "dbEHws")}
          >
            {"text" === selection.type && (
              <div ref={textRef} className="TnIDCJ">
                <TextCover
                  className="_UKZNL"
                  markup={note.coverMarkup}
                  emojis={emojis}
                  backgroundUrl={note.coverUrl}
                  backgroundPreviewUrl={null == (u = selection.origin) ? undefined : u.textBackgroundUrl}
                  gradientColor={null == textStyle ? undefined : textStyle.gradientColor}
                  textColor={null == textStyle ? undefined : textStyle.textColor}
                  fontSize={null == textStyle ? undefined : textStyle.fontSize}
                  maskRange={null == textStyle ? undefined : textStyle.maskRange}
                  maskOpacity={null == textStyle ? undefined : textStyle.maskOpacity}
                  backgroundBlur={null == textStyle ? undefined : textStyle.backgroundBlur}
                  variant="detail"
                />
              </div>
            )}
            {"pic" === selection.type && (
              <ImageGallery
                backdropPrototype={lightboxBackdropPrototype}
                images={images}
                fallbackUrl={note.coverUrl}
                initialCoverUrl={null == (l = selection.origin) ? undefined : l.pictureFrameUrl}
                initialCoverLoadStatus={
                  null != (r = null == (c = selection.origin) ? undefined : c.pictureLoadStatus)
                    ? r
                    : "loading"
                }
                coverAspectRatio={note.coverAspectRatio}
                interactive={fullyOpen}
                controlsVisible={ec}
                mediaConcealed={eF}
                targetRef={eR}
                onCurrentImageChange={eM}
                onImageExposed={handleImageExposed}
                onImageClick={handleImageClick}
              />
            )}
            {"music" === selection.type && (
              <div className="CiXFJV">
                <div ref={musicRef} className="sl8o5C" style={musicRatioStyle}>
                  {V ? (
                    <FluidCanvas
                      params={fluidParams}
                      size={q}
                      active={!D}
                      previewUrl={
                        (null == (f = selection.origin) ? undefined : f.musicFrameUrl) || note.coverUrl
                      }
                    />
                  ) : (
                    <FluidCover
                      params={fluidParams}
                      size={q}
                      flags={flags}
                      renderLiveCover={z}
                      previewUrl={
                        (null == (d = selection.origin) ? undefined : d.musicFrameUrl) || note.coverUrl
                      }
                      playing={isPlaying}
                      maskEnabled={eL}
                      onRenderError={eT}
                    />
                  )}
                  <MusicProgress
                    progressRef={progressRef}
                    src={
                      null != (i = null == detail || null == (h = detail.music) ? undefined : h.url)
                        ? i
                        : null
                    }
                    hue={fluidParams.hue}
                    playRequested={playRequested}
                    interactive={fullyOpen}
                    visible={ef}
                    closing={D}
                    scaleEnter={!selection.origin}
                    onToggle={() => {
                      toggle();
                    }}
                    failureNoticeId={failureNoticeId}
                  />
                </div>
              </div>
            )}
          </div>
          <DetailContent
            detail={detail}
            showPlaceholder={showPlaceholder}
            queryFailed={loadFailed}
            queryError={error}
            emojis={emojis}
            username={username}
            isPreview={hasPreviewDetail}
            isInteractive={fullyOpen}
            musicPlaying={isPlaying}
            detailScrollRef={detailScrollRef}
            onDetailScroll={handleDetailScroll}
            onToggleFavorite={() => {
              !hasPreviewDetail &&
                detail &&
                fullyOpen &&
                favoriteMutation.mutate(
                  {
                    id: detail.id,
                    nextFavorited: !detail.isLiked,
                  },
                  {
                    onPersisted: (e, t) => {
                      trackFavorite(t);
                    },
                    onError: (e) => {
                      isPostMissing(e) && eC();
                      onFavoriteError(e);
                    },
                  },
                );
            }}
          />
        </div>
      </div>
      {selection.origin && (
        <DetailTransition
          selection={selection}
          emojis={emojis}
          targetRef={coverRef}
          closeRequested={D}
          pictureReturnInPlace={I}
          captureDetailImage={eD}
          onPhaseChange={setDetailPhase}
          onExited={onExited}
        />
      )}
    </div>,
    channelStage,
  );
}
export { PostDetail };
