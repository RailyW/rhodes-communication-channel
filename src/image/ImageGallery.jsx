import { channelStage, useChannelViewport } from "../viewport";
import React from "react";
import { initialImageStatus, lookupImageStatus, updateImageStatus } from "./TransitionCover";
import { slideTransform, useGallerySwipe } from "./swipe";
import { getCornerRadius, isValidRect } from "./transition";
import { logicalRect } from "./geometry";
import { LayoutObserver } from "../vendor/resize";
import {
  GalleryStatus,
  ImageViewer,
  fitImage,
  nearEqual,
  placeholderClass,
  previewClass,
} from "./ImageViewer";
import { portalApi, sharedImages } from "../bridge/runtime";

// 详情图片列表，协调缩略图、原图与全屏查看器。
function ImageGallery(e) {
  var t, n;
  let {
      backdropPrototype,
      images,
      fallbackUrl,
      initialCoverLoadStatus,
      initialCoverUrl,
      coverAspectRatio,
      interactive,
      controlsVisible,
      mediaConcealed,
      targetRef,
      onCurrentImageChange,
      onImageExposed,
      onImageClick,
    } = e,
    m = useChannelViewport(),
    [v, y] = React.useState(0),
    [b, w] = React.useState(controlsVisible);
  controlsVisible && !b && w(true);
  let _ = controlsVisible ? "_phBAt" : b ? "c1X1oK" : "",
    [E, S] = React.useState({}),
    [x, O] = React.useState(null),
    [P, k] = React.useState(() => {
      var e, t;
      e = images[0];
      t = null != initialCoverUrl ? initialCoverUrl : fallbackUrl;
      return e && e === t ? initialImageStatus(e, initialCoverLoadStatus) : {};
    }),
    [A, j] = React.useState(null),
    [C, T] = React.useState(null),
    [R, M] = React.useState(null),
    D = React.useRef(null),
    N = React.useRef(null),
    I = React.useRef(null),
    F = React.useRef(null),
    { imageRefs, getImageRef } = (function () {
      let e = React.useRef([]),
        [t] = React.useState(() => {
          let t;
          t = new Map();
          return (n) => {
            let r = t.get(n);
            r ||
              ((r = (t) => {
                e.current && (e.current[n] = t);
              }),
              t.set(n, r));
            return r;
          };
        });
      return {
        imageRefs: e,
        getImageRef: t,
      };
    })(),
    U = React.useRef(0),
    q = null !== R;
  U.current = v;
  let { dragEnabled, interaction, consumeSuppressedClick, navigatePrevious, navigateNext } =
      useGallerySwipe({
        enabled: interactive && !q && images.length > 1,
        index: v,
        imageCount: images.length,
        layoutViewport: m,
        gestureRef: D,
        trackRef: F,
        wheelNavigation: true,
        onIndexChange: y,
      }),
    K = React.useCallback(
      (e) => {
        I.current = e;
        targetRef(e);
      },
      [targetRef],
    ),
    Y = React.useCallback(() => {
      var e;
      let t = N.current,
        n = null != (e = I.current) ? e : t;
      if (!t || !n) return;
      let { clientWidth, clientHeight } = n;
      if (clientHeight <= 0) return;
      O(clientWidth / clientHeight);
      let o = (function (e, t, n) {
        if (e <= 0 || t <= 0 || !Number.isFinite(n) || n <= 0)
          return {
            width: 0,
            height: 0,
          };
        let r = Math.min(e, t * n);
        return {
          width: r,
          height: r / n,
        };
      })(clientWidth, clientHeight, coverAspectRatio);
      T((e) => ((null == e ? undefined : e.width) === o.width && e.height === o.height ? e : o));
    }, [coverAspectRatio]),
    Q = React.useMemo(
      () =>
        C && {
          "--loading-frame-width": getCornerRadius(C.width),
          "--loading-frame-height": getCornerRadius(C.height),
        },
      [C],
    );
  React.useLayoutEffect(() => {
    if (m.height <= 0) return;
    let e = N.current;
    if (!e) return;
    let t = () => {
      let t = logicalRect(e.getBoundingClientRect(), m);
      j({
        "--controls-left": getCornerRadius(t.left),
        "--controls-top": getCornerRadius(t.top),
        "--controls-width": getCornerRadius(t.width),
        "--controls-height": getCornerRadius(t.height),
      });
    };
    t();
    let n = new LayoutObserver(t);
    n.observe(e);
    window.addEventListener("resize", t);
    return () => {
      n.disconnect();
      window.removeEventListener("resize", t);
    };
  }, [m]);
  React.useLayoutEffect(() => {
    let e = N.current;
    if (!e) return;
    Y();
    let t = new LayoutObserver(Y);
    t.observe(e);
    return () => t.disconnect();
  }, [Y]);
  let X = React.useCallback(
    (e, t) => {
      var n, r;
      let i =
        (r = null != (n = imageRefs.current[t]) ? n : null) &&
        !(r.naturalWidth <= 0) &&
        !(r.naturalHeight <= 0)
          ? r.naturalWidth / r.naturalHeight
          : null;
      S((t) => {
        var n, r, o, a, s;
        n = t;
        r = e;
        return null === (o = i) || n[r] === o
          ? n
          : ((a = (function (e) {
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
            })({}, n)),
            (s = s =
              {
                [r]: o,
              }),
            Object.getOwnPropertyDescriptors
              ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(s))
              : (function (e) {
                  var t = Object.keys(e);
                  if (Object.getOwnPropertySymbols) {
                    var n = Object.getOwnPropertySymbols(e);
                    t.push.apply(t, n);
                  }
                  return t;
                })(Object(s)).forEach(function (e) {
                  Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(s, e));
                }),
            a);
      });
    },
    [imageRefs],
  );
  React.useEffect(() => {
    imageRefs.current.length = images.length;
    y(0);
    M(null);
    let e = images[0];
    e && X(e, 0);
  }, [imageRefs, images, X]);
  React.useEffect(() => {
    interactive || M(null);
  }, [interactive]);
  let J = null != (t = images[v]) ? t : fallbackUrl,
    Z = null != (n = E[J]) ? n : null;
  React.useEffect(() => {
    onCurrentImageChange({
      url: J,
      aspectRatio: Z,
    });
  }, [Z, J, onCurrentImageChange]);
  React.useEffect(() => {
    onImageExposed(v);
  }, [v, onImageExposed]);
  let ee = (e) => {
      if (!interactive || q || "idle" !== interaction) return;
      let t = logicalRect(e.getBoundingClientRect(), m);
      if (!isValidRect(t)) return;
      let n = Number.parseFloat(window.getComputedStyle(e).borderTopLeftRadius);
      M({
        rect: t,
        borderRadius: Number.isFinite(n) ? n : 8,
        sourceElement: e,
      });
      onImageClick(U.current);
    },
    et = (e) => {
      consumeSuppressedClick() || ee(e.currentTarget);
    },
    en = R ? (
      <ImageViewer
        backdropPrototype={backdropPrototype}
        images={images}
        imageIndex={v}
        fallbackUrl={fallbackUrl}
        origin={R.rect}
        originRadius={R.borderRadius}
        sourceElement={R.sourceElement}
        onPrepareReturn={(e) => {
          U.current = e;
          y(e);
        }}
        onActiveIndexChange={onImageExposed}
        getReturnSource={() => {
          var e;
          return null != (e = imageRefs.current[U.current]) ? e : R.sourceElement;
        }}
        onExited={() => M(null)}
      />
    ) : null;
  return (
    <div ref={D} className={"".concat("UKKaWJ", " ").concat(dragEnabled ? "" : "rQzobI")}>
      <div ref={N} className={"".concat("UjNaXq", " ").concat(mediaConcealed ? "j2uAiQ" : "sTARpQ")}>
        <div ref={K} className="f4Q5sA" />
        <div
          ref={F}
          className={""
            .concat("RHd_yL", " ")
            .concat("dragging" === interaction ? "wMAt5_" : "", " ")
            .concat("settling" === interaction ? "Y1ID53" : "", " ")
            .concat(q ? "zb0SvB" : "")}
          style={{
            "--image-offset": slideTransform(v),
            "--drag-x": "0rem",
            "--settle-duration": "260ms",
          }}
        >
          {images.map((e, t) => {
            var n;
            let r = lookupImageStatus(P, e),
              i = "loaded" === r,
              u = nearEqual(t, v),
              c =
                0 === t && "loaded" === initialCoverLoadStatus && initialCoverUrl !== e
                  ? initialCoverUrl
                  : null;
            return (
              <div className="jAROrX" key={e}>
                {Q && (
                  <div
                    className={""
                      .concat("nDKuz9", " ")
                      .concat(i ? "kWjo6e" : "", " ")
                      .concat(c ? "HncVgj" : "")}
                    style={Q}
                  >
                    <GalleryStatus status={r} previewUrl={c} />
                  </div>
                )}
                {u && (
                  <sharedImages.p
                    ref={getImageRef(t)}
                    className={""
                      .concat("vqHP0X", " ")
                      .concat(c ? "RLmEI2" : "", " ")
                      .concat(
                        "height" == ((n = E[e]), !n || !x || n >= x ? "width" : "height")
                          ? "fl1do3"
                          : "jRmdPV",
                        " ",
                      )
                      .concat(i ? "MN_K1l" : "", " ")
                      .concat(interactive && i ? "_BzloG" : "")}
                    src={e}
                    imageVariant="h1440"
                    preferWebp={false}
                    fallbackSrc={fallbackUrl}
                    loading="eager"
                    decoding="async"
                    tabIndex={interactive && i && t === v && !q && "idle" === interaction ? 0 : -1}
                    onClick={et}
                    onKeyDown={(e) => {
                      ("Enter" === e.key || " " === e.key) && (e.preventDefault(), ee(e.currentTarget));
                    }}
                    onStatusChange={(n) => {
                      if ("loading" !== n) {
                        var r, i;
                        "loaded" === n && X(e, t);
                        r = imageRefs.current[t];
                        i = () => k((t) => updateImageStatus(t, e, n));
                        "loaded" === n ? fitImage([r], i) : i();
                      }
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      {R && portalApi.createPortal(en, channelStage)}
      {images.length > 1 &&
        A &&
        !q &&
        portalApi.createPortal(
          <div className="D_xgea" style={A}>
            {v > 0 && (
              <button
                type="button"
                className={"".concat(previewClass, " ").concat("G9h5rz", " ").concat(_)}
                onClick={() => {
                  interactive && !q && navigatePrevious();
                }}
                disabled={!interactive}
              >
                <span className={placeholderClass} />
              </button>
            )}
            {v < images.length - 1 && (
              <button
                type="button"
                className={"".concat(previewClass, " ").concat("lI0JEC", " ").concat(_)}
                onClick={() => {
                  interactive && !q && navigateNext();
                }}
                disabled={!interactive}
              >
                <span className={placeholderClass} />
              </button>
            )}
            <div className={"".concat("S9wjFL", " ").concat(_)}>
              {v + 1}
              {"/"}
              {images.length}
            </div>
          </div>,
          channelStage,
        )}
    </div>
  );
}

export { ImageGallery };
