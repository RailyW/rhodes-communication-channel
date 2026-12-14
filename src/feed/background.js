function pW(e) {
  return "touches" in e && "changedTouches" in e;
}
function pH(e, t) {
  for (let n = 0; n < e.length; n += 1) {
    let r = e[n];
    if ((null == r ? void 0 : r.identifier) === t) return r;
  }
}
function pV(e) {
  let { message: message } = e;
  return (0, jsxRuntime.jsxs)("div", {
    className: "".concat("uXwkqR", " ").concat("GbUDhL"),
    children: [
      (0, jsxRuntime.jsx)(oh.p, {
        className: "GhFpwr",
        src: s(1883),
      }),
      (0, jsxRuntime.jsx)(so, {
        className: "Pssj5I",
        text: message,
        fontSize: 34,
        fontFamily: "inherit",
        fillColor: "#fff",
        borderWidth: 1,
        borderColor: "#000",
        letterSpacing: 2,
        lineHeightRatio: 1.6,
        padding: 2,
      }),
    ],
  });
}
function pz(e) {
  let t,
    {
      backgroundMode: backgroundMode,
      backgroundSettled: backgroundSettled,
      backgroundFailed: backgroundFailed,
      initialPageVisible: initialPageVisible,
      initialEntryMotionReady: initialEntryMotionReady,
      showInitialLoader: showInitialLoader,
      initialLoadProgress: initialLoadProgress,
      initialLoadMessage: initialLoadMessage,
      categoryTransition: categoryTransition,
      categories: categories,
      selection: selection,
      notes: notes,
      emojis: emojis,
      username: username,
      tracking: tracking,
      previewRequested: previewRequested,
      previewError: previewError,
      postUnavailable: postUnavailable,
      showCategoryLoading: showCategoryLoading,
      showCategorySpinner: showCategorySpinner,
      categoryTransitioning: categoryTransitioning,
      feedLeaving: feedLeaving,
      feedError: feedError,
      paginationLoading: paginationLoading,
      paginationPreparing: paginationPreparing,
      onPaginationPreparingChange: onPaginationPreparingChange,
      hasNextPage: hasNextPage,
      appRef: appRef,
      pullRefreshRef: pullRefreshRef,
      sentinelRef: sentinelRef,
      renderItem: renderItem,
      onToggleBackground: onToggleBackground,
      onExit: onExit,
      onCategoryChange: onCategoryChange,
      onRefresh: onRefresh,
      onFeedTransitionEnd: onFeedTransitionEnd,
      onFavoriteError: onFavoriteError,
      onDetailExited: onDetailExited,
      onShowUpdated: onShowUpdated,
      onShowLatest: onShowLatest,
      onShowError: onShowError,
      onInitialLoaderExited: onInitialLoaderExited,
      onInitialColumnWidthChange: onInitialColumnWidthChange,
    } = e,
    { flags: flags, tier: tier } = ol(),
    [K, Y] = (0, React.useState)(!0),
    [Q, X] = (0, React.useState)(!0),
    [J, Z] = (0, React.useState)(!1),
    [ee, et] = (0, React.useState)(!0),
    [en, er] = (0, React.useState)(!1),
    [ei, eo] = (0, React.useState)(null),
    ea = (0, React.useRef)(null),
    [es, eu] = (0, React.useState)(!0);
  (!(function (e, t) {
    let n = useChannelViewport(),
      r = (0, React.useRef)(n);
    r.current = n;
    let i = n.width > 0 && n.height > 0,
      [o, a] = (0, React.useState)(null);
    (0, React.useEffect)(() => {
      var n, o;
      let s, u, l, c;
      return e && i
        ? ((n = document),
          (o = () => r.current),
          (u = null),
          (l = !1),
          (c = () => {
            let e = n.querySelector("[data-backdrop-scene]"),
              r = o();
            if (
              !(null == e ? void 0 : e.hasAttribute("data-backdrop-ready")) ||
              e === u ||
              r.width <= 0 ||
              r.height <= 0
            )
              return;
            ((u = e), null == s || s());
            let i = performance.now();
            (a({
              status: "capturing",
            }),
              (s = a1(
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
              )));
          }),
          n.addEventListener(ox.oM, c),
          a({
            status: "waiting",
          }),
          c(),
          () => {
            ((l = !0), n.removeEventListener(ox.oM, c), null == s || s());
          })
        : void a(null);
    }, [e, i, t]);
  })(es, ea),
    (0, React.useEffect)(() => {
      es || Q || J || ee || en || (ea.current = null);
    }, [es, Q, J, ee, en]));
  let [el, ec] = (0, React.useState)(null),
    [ef, ed] = (0, React.useState)("hidden");
  (0, React.useEffect)(() => {
    if (
      hostBridge.Bridge.getPlatform() === hostBridge.Platform.iOS &&
      "1" !== new URLSearchParams(window.location.search).get("nativeTap")
    ) {
      var e;
      let t, n, r, i, o, a, s, u, l, c, f, d, h;
      return (
        (t = (e = window).document),
        (n = null),
        (r = -1 / 0),
        (i = null),
        (o = (t) => {
          if (((i = null), !pW(t) || 1 !== t.touches.length)) {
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
                prevented: !1,
              }
            : null;
        }),
        (a = (e) => {
          n && e.defaultPrevented && (n.prevented = !0);
        }),
        (s = (e) => {
          if (!n || !pW(e)) return;
          let t = pH(e.touches, n.identifier);
          (1 !== e.touches.length || !t || Math.hypot(t.clientX - n.x, t.clientY - n.y) > (0, au.q5)(28)) &&
            (n = null);
        }),
        (u = () => {
          n = null;
        }),
        (l = () => {
          r = e.performance.now();
        }),
        (c = (o) => {
          var a;
          let s = n;
          if (((n = null), !s || !pW(o) || o.touches.length > 0)) return;
          let u = pH(o.changedTouches, s.identifier),
            l = e.performance.now();
          if (
            !u ||
            Math.hypot(u.clientX - s.x, u.clientY - s.y) > (0, au.q5)(28) ||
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
                bubbles: !0,
                cancelable: !0,
                view: e,
                detail: 1,
                clientX: u.clientX,
                clientY: u.clientY,
                screenX: u.screenX,
                screenY: u.screenY,
              }),
            ));
        }),
        (f = (t) => {
          let n = i;
          if (n && t.isTrusted && t instanceof MouseEvent) {
            if (e.performance.now() - n.atMs > 800) {
              i = null;
              return;
            }
            Math.hypot(t.clientX - n.x, t.clientY - n.y) > (0, au.q5)(84) ||
              ((i = null), t.preventDefault(), t.stopImmediatePropagation());
          }
        }),
        (d = {
          capture: !0,
        }),
        (h = {
          capture: !0,
          passive: !0,
        }),
        e.addEventListener("touchstart", o, h),
        e.addEventListener("touchstart", a, {
          passive: !0,
        }),
        e.addEventListener("touchmove", s, h),
        e.addEventListener("touchcancel", u, h),
        e.addEventListener("touchend", c, {
          passive: !1,
        }),
        e.addEventListener("click", f, d),
        t.addEventListener("scroll", l, h),
        () => {
          (e.removeEventListener("touchstart", o, d),
            e.removeEventListener("touchstart", a),
            e.removeEventListener("touchmove", s, d),
            e.removeEventListener("touchcancel", u, d),
            e.removeEventListener("touchend", c),
            e.removeEventListener("click", f, d),
            t.removeEventListener("scroll", l, d));
        }
      );
    }
  }, []);
  let eh = null === selection && !categoryTransitioning && !feedLeaving && !showInitialLoader;
  ((t = (0, od.v$)()),
    (0, React.useEffect)(() => {
      let e;
      if (!t) return;
      let n = () => {
        var n, r, i, o, a, s, u, l, c, f, d, h, p;
        let g = (0, of.tX)();
        g !== e &&
          ((e = g),
          t.recordSettings({
            atMs: performance.now(),
            tier: tier,
            targetBackgroundFps:
              "off" === flags.background3d
                ? 0
                : 1e3 /
                  (null != (n = null == g ? void 0 : g.frameIntervalMs)
                    ? n
                    : flags.backgroundFrameIntervalMs),
            status: null != (r = null == g ? void 0 : g.status) ? r : "unknown",
            backend: null != (i = null == g ? void 0 : g.actualBackend) ? i : null,
            viewportWidth:
              null != (o = null == g || null == (c = g.viewport) ? void 0 : c.width) ? o : window.innerWidth,
            viewportHeight:
              null != (a = null == g || null == (f = g.viewport) ? void 0 : f.height)
                ? a
                : window.innerHeight,
            bufferWidth:
              null != (s = null == g || null == (d = g.drawingBufferSize) ? void 0 : d.width) ? s : 0,
            bufferHeight:
              null != (u = null == g || null == (h = g.drawingBufferSize) ? void 0 : h.height) ? u : 0,
            pixelRatio: null != (l = null == g || null == (p = g.pixelRatio) ? void 0 : p.x) ? l : 0,
          }));
      };
      return (n(), (0, of.k4)(n));
    }, [flags, tier, t]));
  let ep = [
    flags.background3d,
    flags.backgroundGrid.x,
    flags.backgroundGrid.z,
    flags.backgroundPixelRatioCap,
    flags.backgroundMaxRenderSize.width,
    flags.backgroundMaxRenderSize.height,
    flags.useInstancedLines,
  ].join(":");
  return (0, jsxRuntime.jsxs)(iY, {
    children: [
      (0, jsxRuntime.jsx)(
        ok,
        {
          onSettled: backgroundSettled,
          onError: backgroundFailed,
          ambientMotionPaused: null !== selection,
        },
        ep,
      ),
      !1,
      !backgroundMode &&
        (0, jsxRuntime.jsx)(st, {
          onExit: onExit,
          detailBackdrop: selection ? ef : null,
        }),
      !backgroundMode && (0, jsxRuntime.jsx)(sb, {}),
      !backgroundMode &&
        (0, jsxRuntime.jsxs)("div", {
          className: "".concat("RNt_xg", " ").concat(initialPageVisible ? "mhYSoZ" : ""),
          children: [
            // 与分类入口共享可见性和转场锁；本地作品复用频道的查询刷新流程。
            (0, jsxRuntime.jsx)(ChannelCreator.Editor, {
              disabled: Boolean(selection) || categoryTransitioning,
              emojis,
              username,
              onCreated: e.onCreated,
            }),
            (0, jsxRuntime.jsx)(aU, {
              categories: categories,
              value: categoryTransition.selectedCategory,
              onChange: onCategoryChange,
              disabled: null !== selection,
              selectionLocked: categoryTransitioning,
            }),
            previewRequested &&
              previewError &&
              (0, jsxRuntime.jsx)("div", {
                className: iQ,
                children: translations.get("preview.loadFailed"),
              }),
            postUnavailable &&
              (0, jsxRuntime.jsx)("div", {
                className: iQ,
                children: translations.get("noteDetail.unavailable"),
              }),
            (0, jsxRuntime.jsxs)("div", {
              ref: appRef,
              className: "".concat("HNj0nO", " ").concat(K && eh ? "m0GU5s" : ""),
              "data-scroll-root": !0,
              children: [
                (0, jsxRuntime.jsx)(FeedScroll, {
                  controlledTouch: K,
                  refreshDisabled: categoryTransitioning,
                  mouseEnabled: eh,
                  ref: pullRefreshRef,
                  onRefresh: onRefresh,
                  scrollContainerRef: appRef,
                  loading: showCategorySpinner,
                  children: (0, jsxRuntime.jsx)("main", {
                    className: "".concat("BD1hi6", " ").concat(feedLeaving ? "QDWgxd" : ""),
                    "data-category-transition": categoryTransition.phase,
                    onTransitionEnd: onFeedTransitionEnd,
                    children: showCategoryLoading
                      ? null
                      : 0 === notes.length
                        ? (0, jsxRuntime.jsx)(pV, {
                            message: feedError
                              ? translations.get("loading.networkError", {
                                  code: iN.REQUEST_FAILED,
                                })
                              : translations.get("app.empty"),
                          })
                        : (0, jsxRuntime.jsx)(
                            FeedLayout,
                            {
                              items: notes,
                              renderItem: renderItem,
                              onColumnWidthChange: onInitialColumnWidthChange,
                              onPaginationPreparingChange: onPaginationPreparingChange,
                              paginationLoading: paginationLoading,
                              paginationReserved: !!hasNextPage && notes.length > 0,
                              scrollContainerRef: appRef,
                              entryMotionPaused:
                                !initialEntryMotionReady ||
                                "settling" === categoryTransition.phase ||
                                "entering" === categoryTransition.phase,
                              footer: (0, jsxRuntime.jsxs)(jsxRuntime.Fragment, {
                                children: [
                                  (0, jsxRuntime.jsx)("div", {
                                    ref: sentinelRef,
                                    className: "yfJTwu",
                                  }),
                                  !hasNextPage &&
                                    notes.length > 0 &&
                                    !paginationPreparing &&
                                    (0, jsxRuntime.jsx)(sE, {}),
                                ],
                              }),
                            },
                            ""
                              .concat(categoryTransition.queryCategory, ":")
                              .concat(categoryTransition.entryVersion),
                          ),
                  }),
                }),
                selection &&
                  (0, jsxRuntime.jsx)(PostDetail, {
                    lightboxBackdropPrototype:
                      ee || en
                        ? {
                            backgroundSnapshot: ea,
                            root: appRef,
                            notes: notes,
                            applyToBackdrop: ee,
                            preview: en,
                            onReport: void 0,
                          }
                        : void 0,
                    backdropPrototype:
                      Q || J
                        ? {
                            backgroundSnapshot: ea,
                            root: appRef,
                            notes: notes,
                            onReport: void 0,
                            applyToBackdrop: Q,
                            preview: J,
                          }
                        : void 0,
                    selection: selection,
                    emojis: emojis,
                    username: username,
                    tracking: tracking,
                    onFavoriteError: onFavoriteError,
                    onBackdropChange: ed,
                    onExited: onDetailExited,
                  }),
              ],
            }),
            !1,
          ],
        }),
      showInitialLoader &&
        (0, jsxRuntime.jsx)(sw, {
          progress: initialLoadProgress,
          isLeaving: initialPageVisible,
          msg: initialLoadMessage,
          onExited: onInitialLoaderExited,
        }),
      (0, jsxRuntime.jsx)(a9, {}),
    ],
  });
}
var p$ = "ePvQPO";
let pG = {
    status: "loading",
  },
  pK = (0, React.forwardRef)(function (e, t) {
    let n,
      {
        params: params,
        imageUrl: i = null,
        imageVariant: imageVariant,
        aspectRatio: a = iI.vp,
        onStatusChange: onStatusChange,
      } = e,
      u = useFluid(),
      l = (0, React.useRef)(null),
      c = (0, React.useRef)(null),
      [f, d] = (0, React.useState)(1),
      [h, p] = (0, React.useState)(!1),
      [g, m] = (0, React.useState)(pG),
      [v, y] = (0, React.useState)({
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
      { frameUrl: frameUrl, status: status } = b,
      E = b.imageUrl,
      S = null !== E,
      x = (0, React.useRef)(onStatusChange);
    return (
      (x.current = onStatusChange),
      (0, React.useImperativeHandle)(
        t,
        () => ({
          captureFrame: () => {
            var e, t;
            return (
              (S &&
                ((null == (e = c.current) ? void 0 : e.currentSrc) ||
                  (null == (t = c.current) ? void 0 : t.src))) ||
              frameUrl
            );
          },
        }),
        [frameUrl, S],
      ),
      (0, React.useEffect)(() => {
        var e;
        null == (e = x.current) || e.call(x, status);
      }, [status]),
      (0, React.useEffect)(() => {
        if (S) return void p(!1);
        let e = l.current;
        if (!e) return;
        let t = () => {
          d(Math.max(1, Math.floor(e.clientWidth)));
        };
        t();
        let n = new aj(t);
        if ((n.observe(e), !("IntersectionObserver" in window))) return (p(!0), () => n.disconnect());
        let r = new IntersectionObserver(
          (e) => {
            var t;
            let [n] = e;
            return p(null != (t = null == n ? void 0 : n.isIntersecting) && t);
          },
          {
            rootMargin: "160px 0px",
          },
        );
        return (
          r.observe(e),
          () => {
            (n.disconnect(), r.disconnect());
          }
        );
      }, [S]),
      (0, React.useEffect)(() => {
        if (S || !h || f <= 1) return void m(pG);
        let e = {
          aborted: !1,
        };
        return (
          m(pG),
          u
            .request(params, hQ(f, window.devicePixelRatio, sU.EK), {
              contentScale: sU.vA,
              signal: e,
            })
            .then((t) => {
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
            }),
          () => {
            e.aborted = !0;
          }
        );
      }, [h, params, f, u, S]),
      (0, jsxRuntime.jsxs)("div", {
        ref: l,
        className: "l8U8RH",
        style: {
          "--ratio-padding": "".concat(100 / Math.max(a, 0.01), "%"),
        },
        children: [
          null !== E
            ? (0, jsxRuntime.jsx)(oh.p, {
                ref: c,
                imageVariant: imageVariant,
                className: p$,
                src: E,
                draggable: !1,
                loading: "eager",
                decoding: "async",
                retryOnError: !0,
                onStatusChange: (e) =>
                  y({
                    url: E,
                    status: e,
                  }),
              })
            : "loaded" === g.status &&
              (0, jsxRuntime.jsx)(oh.p, {
                className: p$,
                src: g.url,
                draggable: !1,
              }),
          !S &&
            "failed" === g.status &&
            (0, jsxRuntime.jsx)(sB, {
              status: "failed",
            }),
        ],
      })
    );
  });
