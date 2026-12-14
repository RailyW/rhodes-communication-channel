import { loadModule } from "../vendor/runtime";
import { Avatar, CardDecoration } from "../components/Avatar";
import { musicVisuals, sharedImages } from "../bridge/runtime";
import React from "react";
import { TextCover } from "../text/RichText";

// 过渡用媒体封面和加载状态，保证小卡、详情与查看器交接时使用同一画面。
var transitionClasses = {
  proxy: "RkOX72",
  proxyVisible: "PHjN6B",
  proxyReturning: "Fmv6xl",
  proxyAtSource: "a7XGQo",
  proxyAtTarget: "D22mCU",
  noClip: "iNFL9l",
  text: "_3b3Ky",
  music: "UvG4lk",
  pic: "eBG7hX",
  pictureClosing: "rAG5UW",
  proxyHandback: "eMjbmh",
  textVisual: "Uf1W7A",
  pictureVisual: "X8cWk_",
  musicVisual: "JybEZR",
  pictureVisualLoaded: "yNBGG7",
  pictureLoadState: "OotYS5",
  pictureDetailFrame: "xJjZsB",
  proxyCoverLook: "m8A6po",
  pictureInPlace: "P1AG_p",
  musicMask: "kZHlsn",
  musicSourceFrame: "Ew7Ud6",
  musicCanvas: "uMQezC",
  noCircle: "hjt3mz",
  musicPlayToggle: "BPNyRE",
  coverDecor: "ZM3Xlv",
  decorGradient: "_InD4M",
  decorAuthorAnchor: "RV5eRy",
  decorBadgeAnchor: "nmPxk2",
  decorAuthor: "zra9LA",
  decorAvatar: "IBXc1J",
  decorName: "IHqekK",
  decorBadge: "igjwkL",
  decorPlayAnchor: "Pbfx6j",
  decorPlayIcon: "j6a166",
};
let musicIcon = loadModule(88);
function MusicTransitionCover(e) {
  var t;
  let { note, playIconHidden: r = false } = e,
    i = {
      "--author-name-color": null != (t = note.authorNameColor) ? t : undefined,
    };
  return (
    <div className={transitionClasses.coverDecor}>
      <span className={transitionClasses.decorGradient} />
      <div className={transitionClasses.decorAuthorAnchor}>
        <div className={transitionClasses.decorAuthor}>
          <Avatar className={transitionClasses.decorAvatar} src={note.author.avatar} />
          <span className={transitionClasses.decorName} style={i}>
            {note.author.name}
          </span>
        </div>
      </div>
      {"music" === note.type && !r && (
        <span className={transitionClasses.decorPlayAnchor}>
          <sharedImages.p className={transitionClasses.decorPlayIcon} src={musicIcon} />
        </span>
      )}
      {"pic" === note.type && note.imageCount > 1 && (
        <div className={transitionClasses.decorBadgeAnchor}>
          <div className={transitionClasses.decorBadge}>
            <CardDecoration />
          </div>
        </div>
      )}
    </div>
  );
}
var mediaClass = "KXc4vK";
let fallbackIcon = loadModule(7095),
  errorIcon = loadModule(5004);
function MediaFallback() {
  let [e, t] = React.useState(false);
  React.useEffect(() => {
    let e = setTimeout(() => t(true), 120);
    return () => clearTimeout(e);
  }, []);
  return e ? (
    <sharedImages.p className={"".concat("vnAPr3", " ").concat(mediaClass)} src={fallbackIcon} />
  ) : null;
}
function MediaStatus(e) {
  let { status, className } = e;
  return (
    <div
      className={""
        .concat("iZvgqY", " ")
        .concat("loaded" === status ? "VnoQQ4" : "", " ")
        .concat(null != className ? className : "")}
    >
      {"loading" === status && <MediaFallback />}
      <sharedImages.p
        className={"".concat("nhM0mP", " ").concat("failed" === status ? mediaClass : "")}
        src={errorIcon}
      />
    </div>
  );
}
function PlayIndicator(e) {
  let { isPlaying } = e;
  return <musicVisuals.PV isPlaying={isPlaying} accessibility={false} />;
}
function MusicTransitionMask(e) {
  let t,
    { sourceFrameUrl, failed, params, className } = e;
  return (
    <div
      className={className}
      style={{
        "--music-mask-color":
          ((t = Number.isFinite(params.hue) ? params.hue : 0), "hsl(".concat(t, ", 45%, 94%)")),
      }}
    >
      {failed ? (
        <MediaStatus status="failed" />
      ) : (
        <div className={transitionClasses.musicCanvas}>
          <div className={transitionClasses.musicMask}>
            {sourceFrameUrl && (
              <sharedImages.p
                className={transitionClasses.musicSourceFrame}
                src={sourceFrameUrl}
                imageVariant="w800"
              />
            )}
          </div>
        </div>
      )}
      <span className={transitionClasses.musicPlayToggle}>
        <PlayIndicator isPlaying={false} />
      </span>
    </div>
  );
}
function lookupImageStatus(e, t) {
  var n;
  return null != (n = e[t]) ? n : "loading";
}
function initialImageStatus(e, t) {
  return "loading" === t
    ? {}
    : {
        [e]: t,
      };
}
function updateImageStatus(e, t, n) {
  var r, i;
  return e[t] === n
    ? e
    : ((r = (function (e) {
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
      })({}, e)),
      (i = i =
        {
          [t]: n,
        }),
      Object.getOwnPropertyDescriptors
        ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(i))
        : (function (e) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
              var n = Object.getOwnPropertySymbols(e);
              t.push.apply(t, n);
            }
            return t;
          })(Object(i)).forEach(function (e) {
            Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(i, e));
          }),
      r);
}
function PictureLayer(e) {
  let { url, detailUrl, initialLoadStatus } = e,
    i = React.useRef(null),
    [o, a] = React.useState(() => initialImageStatus(url, initialLoadStatus)),
    s = lookupImageStatus(o, url),
    u = React.useCallback(
      (e) => {
        a((n) => updateImageStatus(n, url, e));
      },
      [url],
    );
  React.useLayoutEffect(() => {
    let e = i.current;
    (null == e ? undefined : e.complete) && u(e.naturalWidth > 0 ? "loaded" : "failed");
  }, [u]);
  return (
    <React.Fragment>
      <MediaStatus className={transitionClasses.pictureLoadState} status={s} />
      <sharedImages.p
        ref={i}
        className={
          "loaded" === s
            ? ""
                .concat(transitionClasses.pictureVisual, " ")
                .concat(transitionClasses.pictureVisualLoaded)
            : transitionClasses.pictureVisual
        }
        src={url}
        imageVariant="h1440"
        preferWebp={false}
        onStatusChange={(e) => {
          "loading" !== e && u(e);
        }}
      />
      {detailUrl && detailUrl !== url && (
        <sharedImages.p
          className={transitionClasses.pictureDetailFrame}
          src={detailUrl}
          imageVariant="h1440"
          preferWebp={false}
        />
      )}
    </React.Fragment>
  );
}
function TransitionCover(e) {
  var t, n, r;
  let { selection, emojis, className } = e,
    s =
      (null == (n = selection.note.coverParams) ? undefined : n.type) === "text"
        ? selection.note.coverParams
        : null;
  return (
    <TextCover
      className={className}
      markup={selection.note.coverMarkup}
      emojis={emojis}
      backgroundUrl={
        null != (t = null == (r = selection.origin) ? undefined : r.textBackgroundUrl)
          ? t
          : selection.note.coverUrl
      }
      gradientColor={null == s ? undefined : s.gradientColor}
      textColor={null == s ? undefined : s.textColor}
      fontSize={null == s ? undefined : s.fontSize}
      maskRange={null == s ? undefined : s.maskRange}
      maskOpacity={null == s ? undefined : s.maskOpacity}
      backgroundBlur={null == s ? undefined : s.backgroundBlur}
      variant="card"
    />
  );
}

export {
  MediaStatus,
  MusicTransitionCover,
  MusicTransitionMask,
  PictureLayer,
  PlayIndicator,
  TransitionCover,
  initialImageStatus,
  lookupImageStatus,
  transitionClasses,
  updateImageStatus,
};
