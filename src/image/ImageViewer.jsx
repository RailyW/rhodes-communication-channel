import { adjustImageRect, getCornerRadius, isValidRect, rectTransform } from "./transition";
import { slideTransform, useGallerySwipe } from "./swipe";
import { sharedImages } from "../bridge/runtime";
import { loadModule } from "../vendor/runtime";
import { useCapability } from "../startup/capabilities";
import { useChannelViewport } from "../viewport";
import React from "react";
import { logicalRect } from "./geometry";
import { ImageBackdrop } from "./ImageBackdrop";
import { MediaStatus } from "./TransitionCover";

// 全屏看图、缩放和原图位置交接。
function getImageTransition(e, t, n, r) {
  var i, o;
  let a = rectTransform(e, t);
  return a
    ? ((i = (function (e) {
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
          origin: e,
          target: t,
        },
        a,
      )),
      (o = o =
        {
          originRadius: n,
          targetRadius: r / a.scale,
        }),
      Object.getOwnPropertyDescriptors
        ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(o))
        : (function (e) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
              var n = Object.getOwnPropertySymbols(e);
              t.push.apply(t, n);
            }
            return t;
          })(Object(o)).forEach(function (e) {
            Object.defineProperty(i, e, Object.getOwnPropertyDescriptor(o, e));
          }),
      i)
    : null;
}
function fitImage(e, t) {
  let n = arguments.length > 2 && undefined !== arguments[2] ? arguments[2] : 200,
    r = false,
    i = () => {
      r || ((r = true), globalThis.clearTimeout(o), t());
    },
    o = globalThis.setTimeout(i, n);
  Promise.all(
    e.map((e) =>
      "function" == typeof (null == e ? undefined : e.decode)
        ? e.decode().catch(() => undefined)
        : undefined,
    ),
  ).then(i);
  return () => {
    r = true;
    globalThis.clearTimeout(o);
  };
}
function nearEqual(e, t) {
  return 1 >= Math.abs(e - t);
}
var galleryClass = "LjvrfM",
  activeClass = "ROc3Ie",
  inactiveClass = "Jj7WV0";
function GallerySlides(e) {
  let { images, activeIndex, fallbackUrl, visible, interaction, trackRef, imageRefs, onActiveImageLoad } =
    e;
  return (
    <div
      ref={trackRef}
      className={""
        .concat("GS6npD", " ")
        .concat(visible ? "eaSPFj" : "", " ")
        .concat("dragging" === interaction ? "OZGpYr" : "", " ")
        .concat("settling" === interaction ? "GKNjV9" : "")}
      style={{
        "--image-offset": slideTransform(activeIndex),
        "--drag-x": "0rem",
        "--settle-duration": "260ms",
      }}
    >
      {images.map((e, t) => (
        <div className="RBWrVw" key={e}>
          {nearEqual(t, activeIndex) && (
            <sharedImages.p
              ref={(e) => {
                let n = imageRefs.current;
                n && (n[t] = e);
              }}
              className="fYQhLs"
              src={e}
              imageVariant="h1440"
              preferWebp={false}
              fallbackSrc={fallbackUrl}
              loading="eager"
              decoding="async"
              onLoad={() => {
                t === activeIndex && onActiveImageLoad(t);
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
let backIcon = loadModule(4463);
function GalleryControls(e) {
  let { activeIndex, imageCount, visible, interactive, onPrevious, onNext } = e;
  return (
    <div
      data-carousel-gesture-ignore="true"
      className={""
        .concat("CuSi9c", " ")
        .concat(visible ? "oq8hpP" : "", " ")
        .concat(interactive ? "ffjvIQ" : "")}
    >
      <button type="button" className={galleryClass} onClick={onPrevious} disabled={activeIndex <= 0}>
        <sharedImages.p className={activeClass} src={backIcon} />
      </button>
      <span className={inactiveClass} />
      <span className="plfnNL">
        {activeIndex + 1}
        {"/"}
        {imageCount}
      </span>
      <span className={inactiveClass} />
      <button
        type="button"
        className={galleryClass}
        onClick={onNext}
        disabled={activeIndex >= imageCount - 1}
      >
        <sharedImages.p className={"".concat(activeClass, " ").concat("DzogDF")} src={backIcon} />
      </button>
    </div>
  );
}
function viewerTransitionReducer(e, t) {
  switch (t.type) {
    case "START_MOVE":
      return "measuring" === e ? "moving" : e;
    case "FINISH_MOVE":
      return "moving" === e ? "open" : e;
    case "REQUEST_CLOSE":
      return "exited" === e || "returning" === e || "handback" === e || "unsettling" === e
        ? e
        : "unsettling";
    case "PREPARE_RETURN":
      return "unsettling" === e ? "handback" : e;
    case "START_RETURN":
      return "handback" === e ? "returning" : e;
    case "FINISH_RETURN":
      return "returning" === e ? "exited" : e;
    case "OPEN_IMMEDIATELY":
      return "unsettling" === e || "handback" === e || "returning" === e || "exited" === e ? e : "open";
    case "EXIT_IMMEDIATELY":
      return "exited";
  }
}
function isViewerClosing(e) {
  return "unsettling" === e || "handback" === e || "returning" === e || "exited" === e;
}
function ImageViewer(e) {
  var t;
  let {
      backdropPrototype,
      images,
      imageIndex,
      fallbackUrl,
      origin,
      originRadius,
      sourceElement,
      onPrepareReturn,
      onActiveIndexChange,
      getReturnSource,
      onExited,
    } = e,
    {
      flags: { coverFlip: h, backdropBlur: p },
    } = useCapability(),
    g = useChannelViewport(),
    [m, v] = React.useState(false),
    y = !!((null == backdropPrototype ? undefined : backdropPrototype.applyToBackdrop) && m),
    [b, w] = React.useReducer(viewerTransitionReducer, "measuring"),
    [_, E] = React.useState(imageIndex),
    [S, x] = React.useState(() => ({
      origin,
      target: origin,
      translateX: 0,
      translateY: 0,
      scale: 1,
      originRadius,
      targetRadius: originRadius,
    })),
    O = React.useRef(null),
    P = React.useRef(null),
    k = React.useRef(null),
    A = React.useRef([]),
    j = React.useRef(null),
    C = React.useRef(null),
    T = React.useRef("crossFade" === h),
    R = React.useRef(false),
    M = React.useRef(_),
    D = React.useRef(b),
    N = React.useRef(sourceElement),
    I = React.useRef(onPrepareReturn),
    F = React.useRef(getReturnSource),
    L = null != (t = images[_]) ? t : fallbackUrl;
  M.current = _;
  D.current = b;
  N.current = sourceElement;
  I.current = onPrepareReturn;
  F.current = getReturnSource;
  T.current = "crossFade" === h;
  let { dragEnabled, interaction, consumeSuppressedClick, navigatePrevious, navigateNext } =
      useGallerySwipe({
        enabled: "open" === b && images.length > 1,
        index: _,
        imageCount: images.length,
        layoutViewport: g,
        gestureRef: O,
        trackRef: k,
        wheelNavigation: true,
        onIndexChange: E,
      }),
    V = React.useCallback(
      (e, t) => {
        var n;
        n = t ? logicalRect(t.getBoundingClientRect(), g) : logicalRect(e.getBoundingClientRect(), g);
        return adjustImageRect(
          n,
          t && t.naturalWidth > 0 && t.naturalHeight > 0
            ? t.naturalWidth / t.naturalHeight
            : isValidRect(origin)
              ? origin.width / origin.height
              : 1,
        );
      },
      [g, origin],
    ),
    z = React.useCallback(
      (e) => {
        if ("open" !== D.current || e !== M.current) return;
        let t = P.current;
        if (!t) return;
        let n = V(t, A.current[e]);
        x((e) => {
          let t = getImageTransition(e.origin, n, e.originRadius, 0);
          return null != t ? t : e;
        });
      },
      [V],
    );
  React.useEffect(() => {
    "exited" !== b || R.current || ((R.current = true), onExited());
  }, [onExited, b]);
  React.useEffect(() => {
    onActiveIndexChange(_);
  }, [_, onActiveIndexChange]);
  React.useEffect(() => {
    if (((T.current = "crossFade" === h), T.current))
      return void w({
        type: "OPEN_IMMEDIATELY",
      });
    let e = 0,
      t = 0,
      n = 0;
    e = requestAnimationFrame(() => {
      t = requestAnimationFrame(() => {
        var e;
        let t = P.current;
        if (!t || !isValidRect(origin))
          return void w({
            type: "OPEN_IMMEDIATELY",
          });
        let r = A.current[M.current],
          i = getImageTransition(origin, V(t, r), originRadius, 0);
        i
          ? (x(i),
            null == r || null == (e = r.decode) || e.call(r).catch(() => undefined),
            (n = requestAnimationFrame(() =>
              w({
                type: "START_MOVE",
              }),
            )))
          : w({
              type: "OPEN_IMMEDIATELY",
            });
      });
    });
    return () => {
      cancelAnimationFrame(e);
      cancelAnimationFrame(t);
      cancelAnimationFrame(n);
    };
  }, [h, V, origin, originRadius]);
  React.useEffect(() => {
    if ("open" !== b || !images[_]) return;
    let e = P.current;
    if (!e) return;
    let t = V(e, A.current[_]);
    x((e) => {
      let n = getImageTransition(e.origin, t, e.originRadius, 0);
      return null != n ? n : e;
    });
  }, [_, images, V, b]);
  let $ = React.useCallback(() => {
    "moving" !== D.current ||
      C.current ||
      (C.current = fitImage([A.current[M.current]], () =>
        w({
          type: "FINISH_MOVE",
        }),
      ));
  }, []);
  React.useEffect(() => {
    if ("moving" !== b) return;
    let e = window.setTimeout($, 500);
    return () => {
      var t;
      window.clearTimeout(e);
      null == (t = C.current) || t.call(C);
      C.current = null;
    };
  }, [$, b]);
  React.useEffect(() => {
    if ("unsettling" !== b) return;
    let e = 0,
      t = 0,
      n = 0,
      r = () => {},
      i = (e) => {
        n = window.setTimeout(
          () =>
            w({
              type: "EXIT_IMMEDIATELY",
            }),
          e,
        );
      };
    if (T.current) return (I.current(M.current), i(0), () => window.clearTimeout(n));
    I.current(M.current);
    let o = () => {
      let e = F.current(),
        t = N.current,
        n = (null == e ? undefined : e.isConnected)
          ? e
          : (null == t ? undefined : t.isConnected)
            ? t
            : null,
        o = A.current[M.current],
        a = P.current;
      n && o && a
        ? (r = fitImage([j.current, n instanceof HTMLImageElement ? n : null], () => {
            let e,
              t = getImageTransition(
                logicalRect(n.getBoundingClientRect(), g),
                V(a, o),
                Number.isFinite((e = Number.parseFloat(window.getComputedStyle(n).borderTopLeftRadius)))
                  ? e
                  : originRadius,
                0,
              );
            t
              ? (x(t),
                w({
                  type: "PREPARE_RETURN",
                }))
              : i(160);
          }))
        : i(160);
    };
    e = requestAnimationFrame(() => {
      t = requestAnimationFrame(o);
    });
    return () => {
      cancelAnimationFrame(e);
      cancelAnimationFrame(t);
      window.clearTimeout(n);
      r();
    };
  }, [g, V, originRadius, b]);
  React.useEffect(() => {
    if ("handback" !== b) return;
    let e = 0,
      t = requestAnimationFrame(() => {
        e = requestAnimationFrame(() => {
          w({
            type: "START_RETURN",
          });
        });
      });
    return () => {
      cancelAnimationFrame(t);
      cancelAnimationFrame(e);
    };
  }, [b]);
  React.useEffect(() => {
    if ("returning" !== b) return;
    let e = window.setTimeout(
      () =>
        w({
          type: "FINISH_RETURN",
        }),
      500,
    );
    return () => window.clearTimeout(e);
  }, [b]);
  React.useEffect(() => {
    let e = (e) => {
      "Escape" !== e.key ||
        e.isComposing ||
        (e.preventDefault(),
        e.stopImmediatePropagation(),
        e.repeat ||
          isViewerClosing(b) ||
          "idle" !== interaction ||
          w({
            type: "REQUEST_CLOSE",
          }));
    };
    window.addEventListener("keydown", e, true);
    return () => window.removeEventListener("keydown", e, true);
  }, [interaction, b]);
  let K = () => {
    "idle" === interaction &&
      w({
        type: "REQUEST_CLOSE",
      });
  };
  if ("exited" === b) return null;
  let Y = "measuring" !== b && "returning" !== b,
    Q = "open" === b || "unsettling" === b,
    X = "measuring" === b || "moving" === b || "handback" === b || "returning" === b,
    J = {
      "--origin-left": getCornerRadius(S.origin.left),
      "--origin-top": getCornerRadius(S.origin.top),
      "--origin-width": getCornerRadius(S.origin.width),
      "--origin-height": getCornerRadius(S.origin.height),
      "--translate-x": getCornerRadius(S.translateX),
      "--translate-y": getCornerRadius(S.translateY),
      "--transition-scale": String(S.scale),
      "--origin-radius": getCornerRadius(S.originRadius),
      "--target-radius": getCornerRadius(S.targetRadius),
      "--target-width": getCornerRadius(S.target.width),
      "--target-height": getCornerRadius(S.target.height),
      "--transition-duration": "".concat(380, "ms"),
      "--chrome-enter-delay": "".concat(220, "ms"),
    },
    Z = "moving" === b || "open" === b,
    ee = "open" === b;
  return (
    <div
      ref={O}
      data-picture-lightbox={undefined}
      className={""
        .concat("s7W5RJ", " ")
        .concat(dragEnabled ? "" : "c7g6Up", " ")
        .concat(p ? "" : "Mh415W", " ")
        .concat("moving" === b ? "NCzsdd" : "", " ")
        .concat("returning" === b ? "DLwJxr" : "", " ")
        .concat(y ? "tw2g1E" : "")}
      style={J}
    >
      <button
        type="button"
        className={""
          .concat("FhUF2k", " ")
          .concat(
            "moving" === b || "open" === b || "unsettling" === b || "handback" === b ? "ESf3Ok" : "",
            " ",
          )
          .concat(isViewerClosing(b) ? "NTgetM" : "")}
        onClick={() => {
          consumeSuppressedClick() || K();
        }}
      >
        {backdropPrototype && (
          <ImageBackdrop source={backdropPrototype} sourceElement={sourceElement} onReady={v} />
        )}
      </button>
      <div ref={P} className="_0AHop">
        <GallerySlides
          images={images}
          activeIndex={_}
          fallbackUrl={fallbackUrl}
          visible={Q}
          interaction={interaction}
          trackRef={k}
          imageRefs={A}
          onActiveImageLoad={z}
        />
      </div>
      <div
        className={""
          .concat("qjAx2D", " ")
          .concat(X ? "DtWzi_" : "", " ")
          .concat(Y ? "rOpDN_" : "uThGL8", " ")
          .concat("unsettling" === b || "handback" === b ? "VO3TjN" : "", " ")
          .concat("returning" === b ? "jDkLPj" : "")}
        onTransitionEnd={(e) => {
          e.target === e.currentTarget &&
            "transform" === e.propertyName &&
            e.elapsedTime > 0 &&
            ("moving" === b && $(),
            "returning" === b &&
              w({
                type: "FINISH_RETURN",
              }));
        }}
      >
        <sharedImages.p
          ref={j}
          className="sD_QbZ"
          src={L}
          imageVariant="h1440"
          preferWebp={false}
          fallbackSrc={fallbackUrl}
          decoding="async"
        />
      </div>
      <button
        type="button"
        data-carousel-gesture-ignore="true"
        className={""
          .concat("f9kzBt", " ")
          .concat(Z ? "PgItL4" : "", " ")
          .concat(ee ? "a8lcpV" : "")}
        onClick={K}
        disabled={"idle" !== interaction}
      >
        <span className="jzaesg" />
      </button>
      <GalleryControls
        activeIndex={_}
        imageCount={images.length}
        visible={Z}
        interactive={ee}
        onPrevious={() => {
          "open" !== b || _ <= 0 || navigatePrevious();
        }}
        onNext={() => {
          "open" !== b || _ >= images.length - 1 || navigateNext();
        }}
      />
    </div>
  );
}
var previewClass = "LMziF3",
  placeholderClass = "KeL5_l";
function GalleryStatus(e) {
  let { status, previewUrl } = e;
  return (
    <React.Fragment>
      {previewUrl && <sharedImages.p className="RddsLJ" src={previewUrl} />}
      {(!previewUrl || "failed" === status) && (
        <MediaStatus
          className={"".concat("arQNBD", " ").concat(previewUrl ? "OvC6Ie" : "")}
          status={status}
        />
      )}
    </React.Fragment>
  );
}

export { GalleryStatus, ImageViewer, fitImage, nearEqual, placeholderClass, previewClass };
