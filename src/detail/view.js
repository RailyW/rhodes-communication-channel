function PostDetail(e) {
  var t, n, r, i, o, a, s, u, l, c, f, d, h, p, g;
  let m,
    v,
    {
      lightboxBackdropPrototype: lightboxBackdropPrototype,
      backdropPrototype: backdropPrototype,
      selection: selection,
      emojis: emojis,
      username: username,
      tracking: tracking,
      onFavoriteError: onFavoriteError,
      onBackdropChange: onBackdropChange,
      onExited: onExited,
    } = e,
    { flags: flags } = ol(),
    [A, j] = (0, React.useState)(!1),
    C = !!((null == backdropPrototype ? void 0 : backdropPrototype.applyToBackdrop) && A),
    hasPreviewDetail = void 0 !== selection.previewDetail,
    [detailPhase, setDetailPhase] = (0, React.useState)(selection.origin ? "measuring" : "open"),
    [D, N] = (0, React.useState)(!1),
    [I, F] = (0, React.useState)(!1),
    L = (0, React.useRef)(null),
    B = (0, React.useRef)(null),
    U = (0, React.useRef)(null),
    q = (function () {
      let e = a6(),
        t = (0, React.useSyncExternalStore)(au.zq, au.ny, au.ny);
      if (!e) return 1;
      let n = (0, au.q5)(Number("981"), t);
      return s6(n, n / iI.vp);
    })(),
    [W, H] = (0, React.useState)(!1),
    V = "image" === flags.fluidCover || W,
    z = (function (e) {
      let [t, n] = (0, React.useState)(!1);
      return (
        (0, React.useEffect)(() => {
          if (!e || t) return;
          let r = 0,
            i = requestAnimationFrame(() => {
              r = requestAnimationFrame(() => n(!0));
            });
          return () => {
            (cancelAnimationFrame(i), cancelAnimationFrame(r));
          };
        }, [e, t]),
        t
      );
    })("music" === selection.type && !V && "open" === detailPhase && !D),
    $ = (0, React.useRef)(null),
    K = (0, React.useRef)(null),
    Y = (0, React.useRef)(null),
    {
      data: data,
      error: error,
      isError: isError,
      isLoading: isLoading,
      isPlaceholderData: isPlaceholderData,
    } = ((p = hasPreviewDetail ? null : selection.id),
    (m = tU()),
    cM({
      queryKey: (v = postKeys.detail(null != p ? p : "")),
      queryFn: () => {
        let e = m.getQueryData(v);
        if (!e) throw Error("post detail is missing from cache");
        return e;
      },
      enabled: !!p,
    })),
    et = hz(),
    en = null != (t = selection.previewDetail) ? t : data,
    er = !hasPreviewDetail && isError,
    ei = !hasPreviewDetail && isLoading,
    eo = selection.note,
    ea = (null == (o = eo.coverParams) ? void 0 : o.type) === "text" ? eo.coverParams : null,
    es = (null == (a = eo.coverParams) ? void 0 : a.type) === "music" ? eo.coverParams.fluid : iI.C6,
    eu = ei || !en || er,
    el = "open" === detailPhase && !D,
    ec = "measuring" !== detailPhase && "unsettling" !== detailPhase && "returning" !== detailPhase && "exited" !== detailPhase && !D,
    ef = "measuring" !== detailPhase && "moving" !== detailPhase && "returning" !== detailPhase && "exited" !== detailPhase,
    {
      detailScrollRef: detailScrollRef,
      finishDetailTracking: finishDetailTracking,
      handleAudioEnd: handleAudioEnd,
      handleAudioStart: handleAudioStart,
      handleAudioToggle: handleAudioToggle,
      handleDetailScroll: handleDetailScroll,
      handleImageClick: handleImageClick,
      handleImageExposed: handleImageExposed,
      trackingReady: trackingReady,
      trackFavorite: trackFavorite,
    } = (function (e) {
      let {
          selection: t,
          detail: detail,
          phase: phase,
          isPreview: isPreview,
          isPlaceholderData: o,
          tracking: a,
        } = e,
        s = (0, od.v$)();
      (0, React.useEffect)(() => {
        s &&
          (null == s ||
            s.recordEvent(
              od.E4.TransitionPhase,
              {
                measuring: 0,
                moving: 1,
                handoff: 2,
                open: 4,
                unsettling: 5,
                handback: 6,
                returning: 7,
                exited: 8,
              }[phase],
            ));
      }, [phase, s]);
      let [u, l] = (0, React.useState)(!1),
        c = (0, React.useRef)(null);
      (0, React.useEffect)(() => {
        isPreview || u || "open" !== phase || !detail || o || (a.enterDetail(detail), l(!0));
      }, [detail, o, isPreview, phase, a, u]);
      let f = (0, React.useCallback)(() => {
        a.markFullTextRead(t.id);
      }, [t.id, a]);
      (0, React.useEffect)(() => {
        if (!u) return;
        let e = window.requestAnimationFrame(() => {
          let e = c.current;
          e && e.scrollHeight <= e.clientHeight + 1 && f();
        });
        return () => window.cancelAnimationFrame(e);
      }, [f, u]);
      let d = (0, React.useCallback)(
          (e) => {
            null == s || s.recordScroll(1);
            let t = e.currentTarget;
            t.scrollTop + t.clientHeight >= t.scrollHeight - 1 && f();
          },
          [f, s],
        ),
        h = (0, React.useCallback)(
          (e, n) => {
            (null == s || s.recordEvent(od.E4.AudioStart), isPreview || a.trackAudioStart(t.id, e, n));
          },
          [isPreview, t.id, a, s],
        ),
        p = (0, React.useCallback)(
          (e, n) => {
            (null == s || s.recordEvent(od.E4.AudioEnd), isPreview || a.trackAudioEnd(t.id, e, n));
          },
          [isPreview, t.id, a, s],
        ),
        g = (0, React.useCallback)(
          (e) => {
            isPreview || a.trackAudioClick(t.id, e);
          },
          [isPreview, t.id, a],
        ),
        m = (0, React.useCallback)(
          (e) => {
            (null == s || s.recordEvent(od.E4.ImageChange, e), isPreview || a.exposePicture(t.id, e));
          },
          [isPreview, t.id, a, s],
        ),
        v = (0, React.useCallback)(
          (e) => {
            isPreview || a.trackPictureClick(t.id, e);
          },
          [isPreview, t.id, a],
        ),
        y = (0, React.useCallback)(
          (e) => {
            !isPreview && detail && a.trackFavorite(detail, e);
          },
          [detail, isPreview, a],
        );
      return {
        detailScrollRef: c,
        finishDetailTracking: (0, React.useCallback)(() => {
          u && detail && (a.exitDetail(detail), l(!1));
        }, [detail, a, u]),
        handleAudioEnd: p,
        handleAudioStart: h,
        handleAudioToggle: g,
        handleDetailScroll: d,
        handleImageClick: v,
        handleImageExposed: m,
        trackingReady: u,
        trackFavorite: y,
      };
    })({
      selection: selection,
      detail: en,
      phase: detailPhase,
      isPreview: hasPreviewDetail,
      isPlaceholderData: isPlaceholderData,
      tracking: tracking,
    }),
    {
      progressRef: progressRef,
      isPlaying: isPlaying,
      playRequested: playRequested,
      toggle: toggle,
      pause: pause,
      failureNoticeId: failureNoticeId,
    } = (function (e, t) {
      let n,
        r,
        i,
        o,
        a,
        s,
        u,
        l,
        c,
        f,
        d,
        {
          autoPlay: h = !1,
          onStart: onStart,
          onEnd: onEnd,
          onUserToggle: onUserToggle,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        v = lK(),
        y = (0, React.useRef)(null),
        b = (0, React.useRef)(null),
        {
          progressRef: w,
          syncProgress: syncProgress,
          startProgress: startProgress,
          stopProgress: stopProgress,
          freezeProgress: freezeProgress,
          prepareProgress: prepareProgress,
          resetProgress: resetProgress,
        } = ((n = (0, React.useRef)(null)),
        (r = (0, React.useRef)(null)),
        (i = (0, React.useRef)(0)),
        (o = (0, React.useRef)(null)),
        (a = (0, React.useCallback)(() => {
          if (null !== o.current) return;
          let e = y.current;
          if (e && Number.isFinite(e.duration) && !(e.duration <= 0)) {
            var t, r;
            ((i.current = e.currentTime),
              us(
                n.current,
                ((t = e.currentTime),
                (r = e.duration),
                Number.isFinite(t) && Number.isFinite(r) && !(r <= 0) ? Math.min(1, Math.max(0, t / r)) : 0),
              ));
          }
        }, [y])),
        (s = (0, React.useCallback)(() => {
          null !== r.current && (cancelAnimationFrame(r.current), (r.current = null));
        }, [])),
        (u = (0, React.useCallback)(() => {
          (s(), a());
        }, [s, a])),
        (l = (0, React.useCallback)(() => {
          (s(), (o.current = i.current));
        }, [s])),
        (c = (0, React.useCallback)(() => {
          let e = y.current,
            t = o.current;
          (e && null !== t && e.currentTime !== t && (e.currentTime = t), (o.current = null));
        }, [y])),
        (f = (0, React.useCallback)(() => {
          (s(), (o.current = null), (i.current = 0), us(n.current, 0));
        }, [s])),
        (d = (0, React.useCallback)(() => {
          let e = y.current;
          if (!e || e.paused || e.ended || null !== r.current || null !== o.current) return;
          let t = () => {
            ((r.current = null), a());
            let e = y.current;
            !e || e.paused || e.ended || (r.current = requestAnimationFrame(t));
          };
          r.current = requestAnimationFrame(t);
        }, [y, a])),
        (0, React.useEffect)(() => s, [s]),
        {
          progressRef: n,
          syncProgress: a,
          startProgress: d,
          stopProgress: u,
          freezeProgress: l,
          prepareProgress: c,
          resetProgress: f,
        }),
        k = (0, React.useRef)(null),
        A = (0, React.useRef)(null),
        j = (0, React.useRef)(!1),
        C = (0, React.useRef)(0),
        T = (0, React.useRef)({
          onStart: onStart,
          onEnd: onEnd,
          onUserToggle: onUserToggle,
        }),
        R = (0, React.useRef)(null),
        M = (0, React.useRef)(() => void 0),
        D = (0, React.useRef)(!1),
        N = (0, React.useRef)(null);
      N.current || (N.current = new lJ(() => M.current()));
      let I = N.current,
        [F, L] = (0, React.useState)(!1),
        [B, U] = (0, React.useState)(!1),
        q = (0, React.useRef)(B);
      q.current = B;
      let [W, H] = (0, React.useState)(null);
      T.current = {
        onStart: onStart,
        onEnd: onEnd,
        onUserToggle: onUserToggle,
      };
      let V = (0, React.useCallback)((e, t) => {
        var n, r;
        j.current && ((j.current = !1), null == (n = (r = T.current).onEnd) || n.call(r, e, lZ(t)));
      }, []);
      ((0, React.useEffect)(() => {
        var n;
        let r, i;
        if (!t) return;
        let { audio: audio, removeListeners: removeListeners } =
          ((n = (e) => {
            var t;
            null == (t = b.current) || t[e]();
          }),
          ((r = new Audio()).preload = "metadata"),
          (r.crossOrigin = "anonymous"),
          (i = lQ.map((e) => {
            let t = () => n(e);
            return (
              r.addEventListener(e, t),
              {
                event: e,
                listener: t,
              }
            );
          })),
          {
            audio: r,
            removeListeners() {
              for (let { event: event, listener: listener } of i) r.removeEventListener(event, listener);
            },
          });
        return (
          (y.current = audio),
          () => {
            ((C.current += 1),
              (A.current = null),
              I.disarm(),
              V("exit_detail", audio),
              v.pausePost(e, "exit-detail"),
              removeListeners(),
              v.releasePost(audio),
              (y.current = null));
          }
        );
      }, [v, V, e, t, I]),
        (0, React.useEffect)(() => {
          ((C.current += 1), (A.current = null), I.disarm(), U(!1), (D.current = !1));
          let n = y.current;
          (n &&
            (V("exit_detail", n),
            v.pausePost(e, "source-changed"),
            t ? (n.src = t) : n.removeAttribute("src")),
            L(!1),
            resetProgress());
        }, [v, V, e, resetProgress, t, I]));
      let z = (0, React.useCallback)(() => {
          (R.current && clearTimeout(R.current),
            H((e) => (null != e ? e : 0) + 1),
            (R.current = setTimeout(() => {
              ((R.current = null), H(null));
            }, 2e3)));
        }, []),
        $ = (0, React.useCallback)(
          async (t, n) => {
            let r = ++C.current;
            ((A.current = n),
              U(!0),
              prepareProgress(),
              D.current && ((D.current = !1), lU(t, t.currentTime)));
            let i = t.error,
              o = await v.playPost(e, t);
            r === C.current &&
              (o
                ? (startProgress(), L(!0))
                : (I.disarm(),
                  stopProgress(),
                  (A.current = null),
                  U(!1),
                  L(!1),
                  t.error && t.error !== i && z()));
          },
          [v, e, prepareProgress, z, I, startProgress, stopProgress],
        );
      ((0, React.useEffect)(() => {
        let e = y.current;
        h && t && e && k.current !== t && ((k.current = t), $(e, "enter_detail"));
      }, [h, $, t]),
        (0, React.useEffect)(
          () => () => {
            R.current && clearTimeout(R.current);
          },
          [],
        ));
      let G = (0, React.useCallback)(
          function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "exit_detail",
              n = y.current;
            n &&
              (freezeProgress(),
              (C.current += 1),
              (A.current = null),
              I.armed && (D.current = !0),
              I.disarm(),
              U(!1),
              L(!1),
              V(t, n),
              v.pausePost(e, "click_pause" === t ? "user-pause" : "exit-detail"));
          },
          [v, V, freezeProgress, e, I],
        ),
        K = (0, React.useCallback)(async () => {
          var e, n, r, i;
          let o = y.current;
          if (o && t) {
            if (A.current || B) {
              (null == (r = (i = T.current).onUserToggle) || r.call(i, "pause"), G("click_pause"));
              return;
            }
            (null == (e = (n = T.current).onUserToggle) || e.call(n, "play"), await $(o, "click_play"));
          }
        }, [G, B, $, t]),
        Y = (0, React.useCallback)(() => {
          var e, t;
          let n = y.current;
          if (!n || n.paused || (!A.current && !j.current)) return;
          (U(!0), I.arm());
          let r = A.current;
          ((A.current = null),
            !j.current &&
              r &&
              ((j.current = !0), null == (e = (t = T.current).onStart) || e.call(t, r, lZ(n))));
        }, [I]),
        Q = (0, React.useCallback)(() => {
          var e;
          (stopProgress(), L(!1), (null == (e = y.current) ? void 0 : e.paused) === !1 && I.arm());
        }, [I, stopProgress]),
        X = (0, React.useCallback)(() => {
          (I.disarm(), startProgress(), q.current && L(!0));
        }, [I, startProgress]),
        J = (0, React.useCallback)(() => {
          var t;
          (null == (t = y.current) ? void 0 : t.paused) &&
            !A.current &&
            (stopProgress(), I.disarm(), U(!1), v.pausePost(e, "user-pause"), L(!1));
        }, [v, e, I, stopProgress]),
        Z = (0, React.useCallback)(() => {
          let t = y.current;
          (I.disarm(),
            t &&
              (A.current || !t.paused) &&
              (stopProgress(),
              (C.current += 1),
              (A.current = null),
              U(!1),
              L(!1),
              t.paused || t.pause(),
              v.pausePost(e, "play-failed"),
              z()));
        }, [v, e, z, I, stopProgress]);
      return (
        (M.current = () => {
          ((D.current = !0), Z());
        }),
        (b.current = {
          play: Y,
          pause: J,
          ended: (0, React.useCallback)(() => {
            (stopProgress(), (C.current += 1), (A.current = null), I.disarm(), U(!1));
            let t = y.current;
            (t && (V("play_end", t), v.pausePost(e, "ended")), L(!1));
          }, [v, V, e, I, stopProgress]),
          waiting: Q,
          playing: X,
          error: Z,
          loadedmetadata: syncProgress,
          timeupdate: syncProgress,
        }),
        {
          progressRef: w,
          isPlaying: F,
          playRequested: B,
          toggle: K,
          pause: G,
          failureNoticeId: W,
        }
      );
    })(selection.id, null != (n = null == en || null == (s = en.music) ? void 0 : s.url) ? n : null, {
      autoPlay: (hasPreviewDetail ? "open" === detailPhase : trackingReady) && "music" === selection.type && el,
      onStart: handleAudioStart,
      onEnd: handleAudioEnd,
      onUserToggle: handleAudioToggle,
    }),
    eA = "text" === selection.type ? L : "pic" === selection.type ? B : U,
    ej = (0, React.useMemo)(
      () => ((null == en ? void 0 : en.images.length) ? en.images : [eo.coverUrl]),
      [null == en ? void 0 : en.images, eo.coverUrl],
    );
  ((0, React.useEffect)(() => {
    let e = Y.current;
    if (e) {
      let t;
      return (
        (t = (e) => e.preventDefault()),
        e.addEventListener("touchmove", t, {
          passive: !1,
        }),
        () => e.removeEventListener("touchmove", t)
      );
    }
  }, []),
    (0, React.useEffect)(() => {
      var e;
      "open" === detailPhase && (null == (e = K.current) || e.focus({ preventScroll: true }));
    }, [detailPhase]));
  let eC = (0, React.useCallback)(() => {
    var e, t, n, r;
    D ||
      (pause("exit_detail"),
      finishDetailTracking(),
      F(
        "pic" === selection.type &&
          ((n = null != (e = null == (t = $.current) ? void 0 : t.aspectRatio) ? e : null),
          (r = eo.coverAspectRatio),
          null !== n && n > 0 && r > 0 && Math.abs(n / r - 1) > 0.01),
      ),
      N(!0));
  }, [D, finishDetailTracking, eo.coverAspectRatio, pause, selection.type]);
  ((0, React.useEffect)(() => {
    if (selection.origin || !D) return;
    let e = "crossFade" === flags.coverFlip,
      t = window.setTimeout(onExited, e ? 80 : 420);
    return () => window.clearTimeout(t);
  }, [D, flags.coverFlip, onExited, selection.origin]),
    (0, React.useEffect)(() => {
      let e = (e) => {
        "Escape" === e.key &&
          !e.isComposing &&
          (e.preventDefault(), e.stopImmediatePropagation(), e.repeat || eC());
      };
      return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
    }, [eC]));
  let eT = (0, React.useCallback)(() => H(!0), []),
    eR = (0, React.useCallback)((e) => {
      B.current = e;
    }, []),
    eM = (0, React.useCallback)((e) => {
      $.current = e;
    }, []),
    eD = (0, React.useCallback)(() => {
      var e, t;
      return null != (e = null == (t = $.current) ? void 0 : t.url) ? e : null;
    }, []),
    eN = "measuring" !== detailPhase,
    eI = D && (!selection.origin || "returning" === detailPhase || "exited" === detailPhase);
  ((g = eI ? "closing" : eN ? "visible" : "hidden"),
    (0, React.useLayoutEffect)(() => {
      onBackdropChange(g);
    }, [g, onBackdropChange]),
    (0, React.useLayoutEffect)(() => () => onBackdropChange("hidden"), [onBackdropChange]));
  let eF = (function (e, t) {
      let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      return (
        "measuring" === e ||
        "moving" === e ||
        ("handback" === e && !("music" === t || ("pic" === t && n))) ||
        "returning" === e
      );
    })(detailPhase, selection.type, I),
    eL = "measuring" !== detailPhase;
  return (0, a3.createPortal)(
    (0, jsxRuntime.jsxs)("div", {
      className: ""
        .concat("PV4DGA", " ")
        .concat(eN ? "bouCeh" : "", " ")
        .concat(eI ? "LFzF1o" : "", " ")
        .concat(flags.backdropBlur || C ? "" : "TjikwR", " ")
        .concat(C ? "GrTPnI" : ""),
      children: [
        (0, jsxRuntime.jsx)("button", {
          ref: Y,
          type: "button",
          className: "".concat("nBs2Yk", " ").concat("hbn8x4"),
          onClick: eC,
        }),
        (0, jsxRuntime.jsxs)("div", {
          className: "".concat("upNkSQ", " ").concat("_HCxqy"),
          "data-backdrop-detail-panel": "",
          children: [
            backdropPrototype &&
              (0, jsxRuntime.jsx)(pf, {
                source: backdropPrototype,
                onReady: j,
              }),
            (0, jsxRuntime.jsxs)("div", {
              className: "".concat("SR7U9I", " ").concat("USUI57"),
              "data-backdrop-detail-text": "",
              children: [
                (0, jsxRuntime.jsxs)("div", {
                  className: "SxRfxJ",
                  children: [
                    (0, jsxRuntime.jsx)("span", {
                      className: "qdtfsu",
                      children: eo.category,
                    }),
                    eo.categoryLabels &&
                      eo.categoryLabels.length > 0 &&
                      (0, jsxRuntime.jsx)("span", {
                        className: "cbrmVl",
                        children: eo.categoryLabels.join(" \xb7 "),
                      }),
                    hasPreviewDetail &&
                      (0, jsxRuntime.jsx)("span", {
                        className: "FWu9wb",
                        children: translations.get("preview.badge"),
                      }),
                  ],
                }),
                (0, jsxRuntime.jsx)("button", {
                  ref: K,
                  type: "button",
                  className: "CJRFU8",
                  onClick: eC,
                  disabled: D,
                  children: (0, jsxRuntime.jsx)("span", {
                    className: "Zm0vHG",
                  }),
                }),
              ],
            }),
            (0, jsxRuntime.jsxs)("div", {
              className: "S780Vf",
              "data-backdrop-detail-body": "",
              children: [
                (0, jsxRuntime.jsxs)("div", {
                  className: ""
                    .concat("ShnXJJ", " ")
                    .concat("ALw27I", " ")
                    .concat(eF && "pic" !== selection.type ? "ZcHo4G" : "dbEHws"),
                  children: [
                    "text" === selection.type &&
                      (0, jsxRuntime.jsx)("div", {
                        ref: L,
                        className: "TnIDCJ",
                        children: (0, jsxRuntime.jsx)(sQ, {
                          className: "_UKZNL",
                          markup: eo.coverMarkup,
                          emojis: emojis,
                          backgroundUrl: eo.coverUrl,
                          backgroundPreviewUrl: null == (u = selection.origin) ? void 0 : u.textBackgroundUrl,
                          gradientColor: null == ea ? void 0 : ea.gradientColor,
                          textColor: null == ea ? void 0 : ea.textColor,
                          fontSize: null == ea ? void 0 : ea.fontSize,
                          maskRange: null == ea ? void 0 : ea.maskRange,
                          maskOpacity: null == ea ? void 0 : ea.maskOpacity,
                          backgroundBlur: null == ea ? void 0 : ea.backgroundBlur,
                          variant: "detail",
                        }),
                      }),
                    "pic" === selection.type &&
                      (0, jsxRuntime.jsx)(ImageGallery, {
                        backdropPrototype: lightboxBackdropPrototype,
                        images: ej,
                        fallbackUrl: eo.coverUrl,
                        initialCoverUrl: null == (l = selection.origin) ? void 0 : l.pictureFrameUrl,
                        initialCoverLoadStatus:
                          null != (r = null == (c = selection.origin) ? void 0 : c.pictureLoadStatus)
                            ? r
                            : "loading",
                        coverAspectRatio: eo.coverAspectRatio,
                        interactive: el,
                        controlsVisible: ec,
                        mediaConcealed: eF,
                        targetRef: eR,
                        onCurrentImageChange: eM,
                        onImageExposed: handleImageExposed,
                        onImageClick: handleImageClick,
                      }),
                    "music" === selection.type &&
                      (0, jsxRuntime.jsx)("div", {
                        className: "CiXFJV",
                        children: (0, jsxRuntime.jsxs)("div", {
                          ref: U,
                          className: "sl8o5C",
                          style: pd,
                          children: [
                            V
                              ? (0, jsxRuntime.jsx)(h0, {
                                  params: es,
                                  size: q,
                                  active: !D,
                                  previewUrl:
                                    (null == (f = selection.origin) ? void 0 : f.musicFrameUrl) ||
                                    eo.coverUrl,
                                })
                              : (0, jsxRuntime.jsx)(h1, {
                                  params: es,
                                  size: q,
                                  flags: flags,
                                  renderLiveCover: z,
                                  previewUrl:
                                    (null == (d = selection.origin) ? void 0 : d.musicFrameUrl) ||
                                    eo.coverUrl,
                                  playing: isPlaying,
                                  maskEnabled: eL,
                                  onRenderError: eT,
                                }),
                            (0, jsxRuntime.jsx)(uu, {
                              progressRef: progressRef,
                              src:
                                null != (i = null == en || null == (h = en.music) ? void 0 : h.url)
                                  ? i
                                  : null,
                              hue: es.hue,
                              playRequested: playRequested,
                              interactive: el,
                              visible: ef,
                              closing: D,
                              scaleEnter: !selection.origin,
                              onToggle: () => {
                                toggle();
                              },
                              failureNoticeId: failureNoticeId,
                            }),
                          ],
                        }),
                      }),
                  ],
                }),
                (0, jsxRuntime.jsx)(pc, {
                  detail: en,
                  showPlaceholder: eu,
                  queryFailed: er,
                  queryError: error,
                  emojis: emojis,
                  username: username,
                  isPreview: hasPreviewDetail,
                  isInteractive: el,
                  musicPlaying: isPlaying,
                  detailScrollRef: detailScrollRef,
                  onDetailScroll: handleDetailScroll,
                  onToggleFavorite: () => {
                    !hasPreviewDetail &&
                      en &&
                      el &&
                      et.mutate(
                        {
                          id: en.id,
                          nextFavorited: !en.isLiked,
                        },
                        {
                          onPersisted: (e, t) => {
                            trackFavorite(t);
                          },
                          onError: (e) => {
                            (hx(e) && eC(), onFavoriteError(e));
                          },
                        },
                      );
                  },
                }),
              ],
            }),
          ],
        }),
        selection.origin &&
          (0, jsxRuntime.jsx)(ue, {
            selection: selection,
            emojis: emojis,
            targetRef: eA,
            closeRequested: D,
            pictureReturnInPlace: I,
            captureDetailImage: eD,
            onPhaseChange: setDetailPhase,
            onExited: onExited,
          }),
      ],
    }),
    channelStage,
  );
}
