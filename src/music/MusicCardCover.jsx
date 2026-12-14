import React from "react";
import { musicVisuals, postFormat, sharedImages } from "../bridge/runtime";
import { scaleTexture, useFluid } from "./FluidCover";
import { LayoutObserver } from "../vendor/resize";
import { MediaStatus } from "../image/TransitionCover";

// 根据流体封面状态切换静态图和动态画布。
var musicCoverClass = "ePvQPO";
let loadingMusic = {
    status: "loading",
  },
  MusicCardCover = React.forwardRef(
    /**
     * 渲染流体或静态封面。通过引用提供当前帧，用于音乐详情的入场动画。
     * @param {{params: import("../posts/types").FluidParams, imageUrl: string|null,
     * imageVariant: string, aspectRatio: number, onStatusChange: (status:string)=>void}} e
     * @param {React.ForwardedRef<{captureFrame(): string|null}>} t
     */
    function MusicCardCover(e, t) {
      let n,
        { params, imageUrl: i = null, imageVariant, aspectRatio: a = postFormat.vp, onStatusChange } = e,
        u = useFluid(),
        l = React.useRef(null),
        c = React.useRef(null),
        [f, d] = React.useState(1),
        [h, p] = React.useState(false),
        [g, m] = React.useState(loadingMusic),
        [v, y] = React.useState({
          url: i,
          status: "loading",
        }),
        b =
          ((n = v.url === i ? v.status : "loading"),
          null !== i && "failed" !== n
            ? {
                imageUrl: i,
                status: n,
                frameUrl: "loaded" === n ? i : null,
              }
            : {
                imageUrl: null,
                status: g.status,
                frameUrl: "loaded" === g.status ? g.url : null,
              }),
        { frameUrl, status } = b,
        E = b.imageUrl,
        S = null !== E,
        x = React.useRef(onStatusChange);
      x.current = onStatusChange;
      React.useImperativeHandle(
        t,
        () => ({
          captureFrame: () => {
            var e, t;
            return (
              (S &&
                ((null == (e = c.current) ? undefined : e.currentSrc) ||
                  (null == (t = c.current) ? undefined : t.src))) ||
              frameUrl
            );
          },
        }),
        [frameUrl, S],
      );
      React.useEffect(() => {
        var e;
        null == (e = x.current) || e.call(x, status);
      }, [status]);
      React.useEffect(() => {
        if (S) return void p(false);
        let e = l.current;
        if (!e) return;
        let t = () => {
          d(Math.max(1, Math.floor(e.clientWidth)));
        };
        t();
        let n = new LayoutObserver(t);
        if ((n.observe(e), !("IntersectionObserver" in window))) return (p(true), () => n.disconnect());
        let r = new IntersectionObserver(
          (e) => {
            var t;
            let [n] = e;
            return p(null != (t = null == n ? undefined : n.isIntersecting) && t);
          },
          {
            rootMargin: "160px 0px",
          },
        );
        r.observe(e);
        return () => {
          n.disconnect();
          r.disconnect();
        };
      }, [S]);
      React.useEffect(() => {
        if (S || !h || f <= 1) return void m(loadingMusic);
        let e = {
          aborted: false,
        };
        m(loadingMusic);
        u.request(params, scaleTexture(f, window.devicePixelRatio, musicVisuals.EK), {
          contentScale: musicVisuals.vA,
          signal: e,
        }).then((t) => {
          e.aborted ||
            m(
              t
                ? {
                    status: "loaded",
                    url: t,
                  }
                : {
                    status: "failed",
                  },
            );
        });
        return () => {
          e.aborted = true;
        };
      }, [h, params, f, u, S]);
      return (
        <div
          ref={l}
          className="l8U8RH"
          style={{
            "--ratio-padding": "".concat(100 / Math.max(a, 0.01), "%"),
          }}
        >
          {null !== E ? (
            <sharedImages.p
              ref={c}
              imageVariant={imageVariant}
              className={musicCoverClass}
              src={E}
              draggable={false}
              loading="eager"
              decoding="async"
              retryOnError={true}
              onStatusChange={(e) =>
                y({
                  url: E,
                  status: e,
                })
              }
            />
          ) : (
            "loaded" === g.status && (
              <sharedImages.p className={musicCoverClass} src={g.url} draggable={false} />
            )
          )}
          {!S && "failed" === g.status && <MediaStatus status="failed" />}
        </div>
      );
    },
  );

export { MusicCardCover };
