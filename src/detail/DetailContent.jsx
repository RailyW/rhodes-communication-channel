import { translations } from "../i18n";
import { ChannelError } from "../vendor/http";
import React from "react";
import { Avatar } from "../components/Avatar";
import { ScrollView } from "../components/ScrollView";
import { RichText } from "../text/RichText";
import { TrackTitle } from "./TrackTitle";
import { FavoriteButton, FavoriteSummary } from "../posts/FavoriteButton";
import { channelStage, useChannelViewport } from "../viewport";
import { layoutUnits, portalApi, postFormat } from "../bridge/runtime";
import {
  captureBackdrop,
  logicalRect,
  measureCategory,
  measureHeader,
  measureMedia,
} from "../image/geometry";
import {
  BackdropReport,
  paintBackdrop,
  prepareImages,
  reportClass,
  selectVisibleLayers,
  tryPaintBackdrop,
} from "../image/ImageBackdrop";

// 详情作者、富文本、曲名、点赞区和独立滚动容器。
function DetailContent(e) {
  var t, n;
  let {
    detail,
    showPlaceholder,
    queryFailed,
    queryError,
    emojis,
    username,
    isPreview,
    isInteractive,
    musicPlaying,
    detailScrollRef,
    onDetailScroll,
    onToggleFavorite,
  } = e;
  return (
    <div className={"".concat("YTzd8Y", " ").concat("siID0e")} data-backdrop-detail-text="">
      {showPlaceholder ? (
        <div className="UyGuxc">
          {queryFailed
            ? translations.get(
                queryError instanceof ChannelError && 404 === queryError.status
                  ? "noteDetail.unavailable"
                  : "noteDetail.loadFailed",
              )
            : translations.get("noteDetail.loading")}
        </div>
      ) : (
        detail && (
          <React.Fragment>
            <div className="wCNwik">
              <Avatar className="YMvxzo" src={detail.author.avatar} />
              <div
                className="uBnqW1"
                style={{
                  "--author-name-color":
                    null != (t = null != (n = detail.detailAuthorNameColor) ? n : detail.authorNameColor)
                      ? t
                      : undefined,
                }}
              >
                {detail.author.name}
              </div>
            </div>
            <ScrollView
              ref={detailScrollRef}
              className="aEuLBc"
              direction="y"
              scrollByDrag={true}
              rotateDetection={true}
              scrollBar={true}
              scrollBarClassName="ebzs_o"
              thumbClassName="freOSf"
              autoHideScrollBar={false}
              onScroll={onDetailScroll}
            >
              <div className={"".concat("Fo9Ndp", " ").concat("music" !== detail.type ? "Z12oOr" : "")}>
                {"music" !== detail.type && (
                  <RichText className="GwPnVt" markup={detail.content} emojis={emojis} />
                )}
                {"music" === detail.type && (
                  <TrackTitle
                    title={detail.title}
                    artist={detail.content}
                    playing={musicPlaying}
                    key={detail.id}
                  />
                )}
                <div className="PYbJAO">
                  <div className="PI3xjt">
                    <FavoriteButton
                      variant="detail"
                      isLiked={detail.isLiked}
                      disabled={isPreview || !isInteractive}
                      onClick={onToggleFavorite}
                    />
                  </div>
                  <FavoriteSummary
                    className="Pxczwk"
                    users={detail.likedByUsers}
                    totalCount={detail.likeCount}
                    isFavorited={detail.isLiked}
                    username={username}
                  />
                </div>
              </div>
            </ScrollView>
          </React.Fragment>
        )
      )}
    </div>
  );
}
function DetailBackdrop(e) {
  let { source, onReady } = e,
    r = React.useRef(source),
    i = React.useRef(null),
    o = React.useRef(null),
    [a, s] = React.useState(null),
    [u, l] = React.useState(false),
    c = React.useRef(false),
    f = React.useRef(0),
    [d, h] = React.useState(false),
    [p, g] = React.useState(null),
    { width, height, inRotate } = useChannelViewport(),
    b = React.useSyncExternalStore(layoutUnits.zq, layoutUnits.ny, layoutUnits.ny),
    { root, notes, onReport, preview, applyToBackdrop, backgroundSnapshot } = r.current;
  React.useLayoutEffect(() => () => (null == onReady ? undefined : onReady(false)), [onReady]);
  React.useLayoutEffect(() => {
    let e = i.current,
      t = null == e ? undefined : e.parentElement,
      r = root.current;
    if (!e || !t || !r || width <= 0 || height <= 0) {
      c.current || (null == onReady || onReady(false), l(false));
      return;
    }
    let a = false,
      u = performance.now(),
      d = null,
      p = e.ownerDocument.createElement("canvas"),
      x = null,
      P = async () => {
        if (!d && !x) return;
        let i = performance.now();
        try {
          var w, O;
          if (x) throw x;
          let P = {
              width,
              height,
              inRotate,
            },
            k = logicalRect(t.getBoundingClientRect(), P),
            A = selectVisibleLayers(r, notes, k, P),
            j = measureCategory(r.ownerDocument, P),
            C = measureHeader(r.ownerDocument, P),
            T = performance.now(),
            R = await prepareImages(r.ownerDocument, A);
          if (a) return;
          let M = performance.now(),
            D = measureMedia(p, R, k, (0, layoutUnits.q5)(18, b), null != d ? d : undefined, j, 0.08, C),
            N = performance.now();
          paintBackdrop(p, e);
          let I = performance.now() - N;
          c.current = true;
          f.current += 1;
          null == onReady || onReady(true);
          l(true);
          let F =
            ((w = (function (e) {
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
            })(
              {
                status: "ready",
                cards: A.length,
              },
              D,
            )),
            (O = {
              drawMs: D.drawMs + I,
              collectMs: T - i,
              totalMs: T - i + performance.now() - M,
              preparationMs: performance.now() - u,
            }),
            (O = null != O ? O : {}),
            Object.getOwnPropertyDescriptors
              ? Object.defineProperties(w, Object.getOwnPropertyDescriptors(O))
              : (function (e) {
                  var t = Object.keys(e);
                  if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t.push.apply(t, n);
                  }
                  return t;
                })(Object(O)).forEach(function (e) {
                  Object.defineProperty(w, e, Object.getOwnPropertyDescriptor(O, e));
                }),
            w);
          if ((g(F), null == onReport || onReport(F), preview && o.current)) {
            let t = tryPaintBackdrop(e, o.current);
            s(t);
            t || h(true);
          }
        } catch (e) {
          if (a) return;
          c.current || (null == onReady || onReady(false), l(false));
          null == onReport ||
            onReport({
              status: "failed",
              retainedFrame: c.current,
              cards: 0,
              images: 0,
              collectMs: 0,
              drawMs: 0,
              blurMs: 0,
              totalMs: performance.now() - i,
              error: e instanceof Error ? e.message : "背景原型生成失败",
            });
        }
      },
      k = captureBackdrop(
        r.ownerDocument,
        {
          width,
          height,
          inRotate,
        },
        backgroundSnapshot.current,
        (e) => {
          d = e;
          backgroundSnapshot.current = e;
          P();
        },
        (e) => {
          x = e;
          P();
        },
      );
    return () => {
      a = true;
      k();
    };
  }, [backgroundSnapshot, height, inRotate, notes, onReady, onReport, preview, root, b, width]);
  return (
    <React.Fragment>
      <canvas
        ref={i}
        className={"".concat("vwPqLt", " ").concat(u && applyToBackdrop ? reportClass : "")}
        width={120}
        height={80}
        aria-hidden="true"
        tabIndex={-1}
        data-detail-backdrop-canvas={true}
        data-backdrop-frame={f.current}
        data-generation-ms={p ? p.collectMs + p.drawMs : undefined}
        data-blur-ms={null == p ? undefined : p.blurMs}
      />
      {preview &&
        portalApi.createPortal(
          <aside
            className="LqyBVv"
            aria-label={"Canvas 背景预览"}
            data-detail-backdrop-preview={true}
            data-preview-region="detail"
          >
            <div className="QmmLOy" title={null != a ? a : undefined}>
              {u && !a ? "Canvas ".concat(120, "\xd7").concat(80, " \xb7 详情") : "Canvas 预览不可用"}
            </div>
            <canvas
              ref={o}
              width={120}
              height={80}
              className={"".concat("Xmv3Cy", " ").concat(d ? reportClass : "")}
              aria-hidden="true"
              tabIndex={-1}
            />
            <BackdropReport report={p} />
          </aside>,
          channelStage,
        )}
    </React.Fragment>
  );
}
let musicRatioStyle = {
  "--ratio-padding": "".concat(100 / postFormat.vp, "%"),
};

export { DetailBackdrop, DetailContent, musicRatioStyle };
