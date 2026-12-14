import React from "react";
import { musicVisuals, sharedImages } from "../bridge/runtime";
import { mediaHeightRatio, mediaRatio } from "../detail/DetailTransition";
import { MediaStatus } from "../image/TransitionCover";

// 按播放状态加载流体画布，封面与详情复用同一上下文。
var fluidClass = "sKaVnJ";
let FluidContext = React.createContext(null);
function FluidProvider(e) {
  let { children } = e,
    n = React.useRef(null);
  null != n.current || (n.current = (0, musicVisuals.X1)());
  React.useEffect(() => {
    let e = n.current;
    return () => (null == e ? undefined : e.dispose());
  }, []);
  return <FluidContext.Provider value={n.current}>{children}</FluidContext.Provider>;
}
function useFluid() {
  let e = React.useContext(FluidContext);
  if (!e) throw Error("useFluidCoverSnapshotRenderer must be used within FluidCoverSnapshotProvider");
  return e;
}
function scaleTexture(e, t, n) {
  return Math.max(
    1,
    Math.min(n, Math.ceil((Number.isFinite(e) && e > 0 ? e : 1) * (Number.isFinite(t) && t > 0 ? t : 1))),
  );
}
function FluidTexture(e) {
  let { url, hue, onStatusChange } = e;
  return (
    <div className={fluidClass}>
      <svg width={"100%"} height={"100%"}>
        <rect
          width={"100%"}
          height={"100%"}
          fill={"hsl(".concat(Number.isFinite(hue) ? hue : 0, ", 45%, 94%)")}
        />
      </svg>
      <div className="MIoHjF">
        <sharedImages.p
          className="JU5_Rd"
          src={url}
          imageVariant="w800"
          draggable={false}
          preferWebp={false}
          retryOnError={true}
          onStatusChange={onStatusChange}
        />
      </div>
    </div>
  );
}
let idleFluid = {
    status: "idle",
  },
  loadingFluid = {
    status: "loading",
  };
function FluidCanvas(e) {
  let { params, size, active, previewUrl } = e,
    [o, a] = React.useState(null),
    [s, u] = React.useState(null),
    l = !!(previewUrl && previewUrl !== o),
    c = (function (e, t, n) {
      let r = useFluid(),
        [i, o] = React.useState(idleFluid),
        a = scaleTexture(n, 1, musicVisuals.EK);
      React.useEffect(() => {
        if (!e) return;
        if (a <= 1) return void o(loadingFluid);
        let n = {
          aborted: false,
        };
        o(loadingFluid);
        r.request(t, a, {
          maskRadius: mediaHeightRatio,
          contentScale: mediaRatio,
          signal: n,
        }).then((e) => {
          n.aborted ||
            o(
              e
                ? {
                    status: "loaded",
                    url: e,
                  }
                : {
                    status: "failed",
                  },
            );
        });
        return () => {
          n.aborted = true;
        };
      }, [e, t, a, r]);
      return i;
    })(active && !l, params, size);
  return l && previewUrl ? (
    <FluidTexture
      url={previewUrl}
      hue={params.hue}
      onStatusChange={(e) => {
        "failed" === e && a(previewUrl);
      }}
    />
  ) : "loaded" === c.status && c.url !== s ? (
    <sharedImages.p
      className={fluidClass}
      src={c.url}
      draggable={false}
      onStatusChange={(e) => {
        "failed" === e && u(c.url);
      }}
    />
  ) : (
    <MediaStatus status={"idle" === c.status ? "loading" : "loaded" === c.status ? "failed" : c.status} />
  );
}
function FluidCover(e) {
  var t, n, r;
  let i,
    o,
    a,
    { params, size, flags, renderLiveCover, previewUrl, playing, maskEnabled, onRenderError } = e,
    g =
      ((t = flags.fluidCover),
      (a =
        (o = Math.min(
          (i = Number.isFinite(size) ? Math.max(1, Math.ceil(size)) : 1),
          Math.ceil(i / 2) + 2,
        )) / i),
      {
        size: o,
        pixelRatio: Math.min(1, 360 / o),
        frameIntervalMs: 1e3 / 30,
        contentScale: musicVisuals.vA / a,
        maskScale: musicVisuals.GO / a,
        renderMode: t,
      }),
    m = Number.isFinite(params.hue) ? params.hue : 0,
    v =
      renderLiveCover && size > 1 ? (
        <musicVisuals.oy
          {...((n = (function (e) {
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
              className: "".concat("qcph1j", " ").concat("zS8mIA"),
              params,
            },
            g,
          )),
          (r = r =
            {
              paused: !playing || "animated" !== g.renderMode,
              maskEnabled,
              onRenderError,
            }),
          Object.getOwnPropertyDescriptors
            ? Object.defineProperties(n, Object.getOwnPropertyDescriptors(r))
            : (function (e) {
                var t = Object.keys(e);
                if (Object.getOwnPropertySymbols) {
                  var n = Object.getOwnPropertySymbols(e);
                  t.push.apply(t, n);
                }
                return t;
              })(Object(r)).forEach(function (e) {
                Object.defineProperty(n, e, Object.getOwnPropertyDescriptor(r, e));
              }),
          n)}
        />
      ) : null;
  return (
    <div className="FnTFWN">
      <svg className="cXbmmK" width={"100%"} height={"100%"}>
        <rect width={"100%"} height={"100%"} fill={"hsl(".concat(m, ", 45%, 94%)")} />
      </svg>
      {previewUrl && <FluidCanvas params={params} size={size} active={false} previewUrl={previewUrl} />}
      {v}
    </div>
  );
}

export { FluidCanvas, FluidCover, FluidProvider, scaleTexture, useFluid };
