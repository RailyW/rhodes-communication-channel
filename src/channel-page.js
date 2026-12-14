var ChannelPage = function () {
    var e, t, n, r, i, o;
    let a,
      s = (0, od.v$)(),
      u = lK(),
      l = om(),
      [selection, setSelection] = (0, React.useState)(null),
      [d, h] = (0, React.useState)(!1),
      p = (0, React.useCallback)(() => h(!0), []),
      [backgroundMode, setBackgroundMode] = (0, React.useState)(!1),
      [categoryTransition, dispatchCategory] = (0, React.useReducer)(categoryReducer, "all", gM),
      [b, w] = (0, React.useState)(!1),
      [_, E] = (0, React.useState)(0),
      [paginationPreparing, setPaginationPreparing] = (0, React.useState)(!1),
      [postUnavailable, setPostUnavailable] = (0, React.useState)(!1),
      [tracking] = (0, React.useState)(() => new i$(iF)),
      appRef = (0, React.useRef)(null),
      pullRefreshRef = (0, React.useRef)(null),
      C = (0, React.useRef)([]),
      T = (0, React.useRef)([]),
      {
        previewQuery: previewQuery,
        currentUser: currentUser,
        authMessage: authMessage,
        canRequestContent: canRequestContent,
        categoryQuery: categoryQuery,
        emojiQuery: emojiQuery,
        postQuery: postQuery,
        refreshPosts: refreshPosts,
        liveNotes: liveNotes,
        recoverExpiredPostList: recoverExpiredPostList,
        isNextPageError: isNextPageError,
        favoriteMutation: favoriteMutation,
        emojis: emojis,
        categories: categories,
        notes: notes,
        username: username,
      } = (function (e) {
        var t, n, r, i, o, a;
        let s,
          u,
          l,
          c,
          f,
          d = om(),
          h =
            ((u = cM({
              queryKey: [
                "post-preview",
                null !=
                (i =
                  null ==
                  (s = (0, React.useMemo)(
                    () =>
                      (function (e, t) {
                        var n, r, i, o, a, s;
                        if (!0 !== t) return null;
                        let u = new URLSearchParams(e),
                          l = null != (n = null == (o = u.get("preview")) ? void 0 : o.trim()) ? n : "",
                          c = null != (r = null == (a = u.get("adminUrl")) ? void 0 : a.trim()) ? r : "",
                          f = null != (i = null == (s = u.get("previewToken")) ? void 0 : s.trim()) ? i : "";
                        if (!gw.test(l) || !c || !gE.test(f)) return null;
                        try {
                          let e = new URL(c);
                          if (
                            !("https:" === e.protocol && g_.test(e.hostname)) &&
                            ("http:" !== e.protocol || "localhost" !== e.hostname)
                          )
                            return null;
                          return {
                            postId: l,
                            adminOrigin: e.origin,
                            token: f,
                          };
                        } catch (e) {
                          return null;
                        }
                      })(window.location.search, !1),
                    [],
                  ))
                    ? void 0
                    : s.adminOrigin)
                  ? i
                  : "",
                null != (o = null == s ? void 0 : s.postId) ? o : "",
              ],
              queryFn: () => {
                if (!s) throw Error("Preview request is missing");
                return gP(s);
              },
              enabled: null !== s,
              staleTime: 1 / 0,
              cacheTime: 0,
            })),
            {
              request: s,
              data: u.data,
              isError: u.isError,
              isSettled: null === s || u.isFetched,
            }),
          { data: data, error: error } = cM({
            queryKey: go,
            queryFn: getLocalUser,
            staleTime: 1 / 0,
          }),
          m = void 0 !== data && d,
          v =
            null === h.request && void 0 === data
              ? (function (e) {
                  var t;
                  return e
                    ? translations.get("loading.networkError", {
                        code: e instanceof dW && ((t = e.code), dH.has(t)) ? e.code : iN.REQUEST_FAILED,
                      })
                    : null;
                })(error)
              : null,
          y = (function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
            return cM({
              queryKey: gd,
              queryFn: gf,
              enabled: e,
              placeholderData: (0, React.useMemo)(() => {
                let e = oe(ga, gc, void 0);
                return e
                  ? {
                      categories: e.categories,
                    }
                  : void 0;
              }, []),
              staleTime: 3e5,
            });
          })(m),
          b = (function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
            return cM({
              queryKey: gb,
              queryFn: gy,
              enabled: e,
              placeholderData: (0, React.useMemo)(() => {
                var e;
                return null == (e = oe(gh, gv, void 0)) ? void 0 : e.emojis;
              }, []),
            });
          })(m),
          w = (function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "all",
              t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            return cR(
              l3(
                {
                  queryKey: postKeys.list(e),
                  queryFn: (t) => {
                    let { pageParam: pageParam } = t;
                    return hN({
                      category: e,
                      cursor: "string" == typeof pageParam ? pageParam : void 0,
                    });
                  },
                  enabled: t,
                  getNextPageParam: (e) => {
                    var t;
                    return e.hasMore && null != (t = e.nextCursor) ? t : void 0;
                  },
                },
                void 0,
                void 0,
              ),
              ck,
            );
          })(e, m),
          _ = ((l = tU()), (0, React.useCallback)(() => (hW(l, e), l.fetchQuery(hq(e))), [e, l])),
          E =
            ((c = tU()),
            (0, React.useCallback)(
              () =>
                c.resetQueries(postKeys.list(e), {
                  exact: !0,
                }),
              [e, c],
            )),
          S =
            ((f = tU()),
            (0, React.useCallback)(() => {
              let t;
              return (
                (null == (t = f.getQueryState(postKeys.list(e))) ? void 0 : t.status) === "error" &&
                hV(t.fetchMeta)
              );
            }, [e, f])),
          x = hz(),
          O = (0, React.useMemo)(() => {
            var e, t, n;
            return (function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var n = null != arguments[t] ? arguments[t] : {},
                  r = Object.keys(n);
                ("function" == typeof Object.getOwnPropertySymbols &&
                  (r = r.concat(
                    Object.getOwnPropertySymbols(n).filter(function (e) {
                      return Object.getOwnPropertyDescriptor(n, e).enumerable;
                    }),
                  )),
                  r.forEach(function (t) {
                    var r;
                    ((r = n[t]),
                      t in e
                        ? Object.defineProperty(e, t, {
                            value: r,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0,
                          })
                        : (e[t] = r));
                  }));
              }
              return e;
            })(
              {},
              null != (e = b.data) ? e : gA,
              null != (t = null == (n = h.data) ? void 0 : n.emojis) ? t : gA,
            );
          }, [b.data, null == (t = h.data) ? void 0 : t.emojis]),
          P = (0, React.useMemo)(() => {
            var e, t, n, r;
            return (function (e, t) {
              let n = new Map();
              for (let t of e) n.set(t.id, t);
              for (let e of t) n.set(e.id, e);
              return [...n.values()].sort((e, t) => e.sortOrder - t.sortOrder || e.id - t.id);
            })(
              null != (e = null == (n = y.data) ? void 0 : n.categories) ? e : [],
              null != (t = null == (r = h.data) ? void 0 : r.categories) ? t : [],
            );
          }, [null == (n = y.data) ? void 0 : n.categories, null == (r = h.data) ? void 0 : r.categories]),
          k = (0, React.useMemo)(() => {
            var e, t;
            return null != (e = null == (t = w.data) ? void 0 : t.pages.flatMap((e) => e.list)) ? e : [];
          }, [w.data]),
          A = (0, React.useMemo)(() => {
            var t;
            let n = h.data;
            if (!n) return k;
            let r = k.filter((e) => e.id !== n.item.id);
            return ((t = n.item.categoryIds),
            "all" === e || ("favorites" !== e && (null != t ? t : []).includes(e)))
              ? [n.item, ...r]
              : r;
          }, [e, k, h.data]);
        return {
          previewQuery: h,
          currentUser: data,
          authMessage: v,
          canRequestContent: m,
          categoryQuery: y,
          emojiQuery: b,
          postQuery: w,
          refreshPosts: _,
          liveNotes: k,
          recoverExpiredPostList: E,
          isNextPageError: S,
          favoriteMutation: x,
          emojis: O,
          categories: P,
          notes: A,
          username: data ? ((a = data.nickname) ? a.trim().replace(gk, "").trim() : "") : void 0,
        };
      })(categoryTransition.selectedCategory),
      Y = "leaving" === categoryTransition.phase ? C.current : notes;
    ((0, React.useEffect)(() => {
      "leaving" !== categoryTransition.phase && (C.current = []);
    }, [categoryTransition.phase]),
      (0, React.useEffect)(() => {
        null == s || s.recordEvent(od.E4.ContentChanged, Y.length);
      }, [s, Y.length]),
      (0, React.useEffect)(() => {
        null == s || s.recordEvent(od.E4.BackgroundView, Number(backgroundMode));
      }, [s, backgroundMode]));
    let {
        error: error,
        fetchNextPage: fetchNextPage,
        hasNextPage: hasNextPage,
        isError: isError,
        isLoading: isLoading,
        isRefetching: isRefetching,
      } = postQuery,
      { isLoading: en, refetch: refetch } = categoryQuery,
      { error: ei, isLoading: eo, refetch: ea } = emojiQuery,
      es = !canRequestContent && (null !== authMessage || null !== previewQuery.request),
      initialLoader = (function (e) {
        let {
            querySettled: querySettled,
            notes: n,
            emojis: r,
            columnWidth: i,
            backgroundSettled: backgroundSettled,
            errorMessage: errorMessage,
          } = e,
          { background3d: background3d } = oc(),
          u = om(),
          [l, c] = (0, React.useState)({
            status: "loading",
            progress: 0,
            message: null,
          }),
          [f, d] = (0, React.useState)(!1);
        (0, React.useEffect)(() => {
          if ("loading" !== l.status) return void dU.finish();
          let e = () => {
              0 >= dU.remaining() && d(!0);
            },
            t = window.setTimeout(() => d(!0), dU.remaining());
          return (
            document.addEventListener("visibilitychange", e),
            () => {
              (window.clearTimeout(t), document.removeEventListener("visibilitychange", e));
            }
          );
        }, [l.status]);
        let [h, p] = (0, React.useState)(0),
          [g, m] = (0, React.useState)(!1),
          [v, y] = (0, React.useState)({
            key: "",
            completed: 0,
            total: 0,
          }),
          b = querySettled.filter(Boolean).length,
          w = b === querySettled.length,
          _ = "loading" === l.status,
          E = 0 === n.length || (Number.isFinite(i) && i > 0),
          S = (0, iI.Dy)(i, window.devicePixelRatio),
          x = (0, React.useMemo)(() => {
            if (!_) return [];
            let e = w && E,
              t = e ? gt : p7;
            return (function (e, t, n, r) {
              let i = new Map(),
                o = (e, t) => {
                  let n = (0, sa.R)(e);
                  if (!n) return;
                  let r = t ? (0, iI.ql)(n, t, "compatible") : n;
                  i.set(r, {
                    sources: [r],
                  });
                },
                a = (e) => {
                  for (let n of sh(e)) for (let e of n.tokens) "emoji" === e.type && o(t[e.code], "w128");
                };
              for (let e of n) o(e);
              for (let t of e.slice(0, 6))
                (o(t.coverUrl, r),
                  o(t.author.avatar, "w96"),
                  "text" === t.type && a(t.coverMarkup),
                  "music" !== t.type && a(t.content));
              return [...i.values()];
            })(e ? n : [], r, "off" === background3d ? t : [...t, ...ge], S);
          }, [_, w, E, n, r, S, background3d]),
          O = p8(x),
          P = (0, React.useRef)(null);
        ((0, React.useEffect)(() => {
          if (!_ || !u || !backgroundSettled) return;
          let e = Date.now(),
            t = 0,
            n = () => {
              let r = Math.max(0, Date.now() - e);
              (p(Math.min(1, r / 1600)), r < 1600 && (t = window.setTimeout(n, Math.min(100, 1600 - r))));
            };
          return (n(), () => window.clearTimeout(t));
        }, [_, u, backgroundSettled]),
          (0, React.useEffect)(() => {
            if (!_) return;
            let e = !1,
              t = () => {
                (window.clearTimeout(n), e || m(!0));
              },
              n = window.setTimeout(t, 1e4);
            return (
              document.fonts ? document.fonts.ready.then(t, t) : t(),
              () => {
                ((e = !0), window.clearTimeout(n));
              }
            );
          }, [_]),
          (0, React.useEffect)(() => {
            if (!_) return;
            let e = new p9((e) => {
              y((t) => (t.key === e.key && t.completed === e.completed ? t : e));
            });
            P.current = e;
            let t = () => e.checkDeadline();
            return (
              document.addEventListener("visibilitychange", t),
              () => {
                (e.dispose(), (P.current = null), document.removeEventListener("visibilitychange", t));
              }
            );
          }, [_]),
          (0, React.useEffect)(() => {
            if (_) {
              var e;
              null == (e = P.current) || e.update(x);
            }
          }, [_, x]));
        let k =
            v.key === O
              ? v
              : {
                  key: O,
                  completed: 0,
                  total: x.length,
                },
          A = w && E && v.key === O && k.completed >= k.total,
          j = k.completed + Number(g) + Number(backgroundSettled),
          C = k.total + 2,
          T = w && A && g && backgroundSettled,
          R = (function (e, t, n, r) {
            if ("loading" !== e.status) return e;
            if (r)
              return sg(sp({}, e), {
                status: "error",
                message: r,
              });
            if (n)
              return {
                status: "ready",
                progress: 100,
                message: null,
              };
            let i = Math.max(e.progress, Math.min(99, t));
            return i === e.progress
              ? e
              : sg(sp({}, e), {
                  progress: i,
                });
          })(
            l,
            (function (e, t, n, r, i) {
              if (i) return 100;
              let o = t <= 0 ? 1 : Math.min(1, Math.max(0, e / t));
              return o < 1
                ? Math.round(35 * o)
                : Math.min(99, Math.round(35 + 65 * (r <= 0 ? 1 : Math.min(1, Math.max(0, n / r)))));
            })(b, querySettled.length, j, C, T) *
              (h ** 2 * (3 - 2 * h)),
            T && h >= 1,
            f || ("loading" === l.status && 0 >= dU.remaining())
              ? translations.get("loading.networkError", {
                  code: iN.REQUEST_FAILED,
                })
              : errorMessage,
          );
        return (
          R !== l && c(R),
          {
            progress: R.progress,
            isReady: "ready" === R.status,
            message: R.message,
          }
        );
      })({
        querySettled: [
          null !== previewQuery.request || void 0 !== currentUser || null !== authMessage,
          (canRequestContent && !isLoading) || es,
          (canRequestContent && !en) || es,
          (canRequestContent && !eo) || es,
          previewQuery.isSettled,
        ],
        notes: Y,
        emojis: emojis,
        columnWidth: _,
        backgroundSettled: b,
        errorMessage:
          null != authMessage
            ? authMessage
            : d || (isError && 0 === Y.length)
              ? translations.get("loading.networkError", {
                  code: iN.REQUEST_FAILED,
                })
              : null,
      }),
      {
        isPageVisible: isPageVisible,
        isEntryMotionReady: isEntryMotionReady,
        showLoader: showLoader,
        handleLoaderExited: handleLoaderExited,
      } = (function (e, t) {
        let [n, r] = (0, React.useState)(!1),
          [i, o] = (0, React.useState)(!1),
          [a, s] = (0, React.useState)(!0);
        return (
          (0, React.useEffect)(() => {
            if (!e || t) return;
            let n = window.setTimeout(() => r(!0), 280);
            return () => window.clearTimeout(n);
          }, [t, e]),
          (0, React.useEffect)(() => {
            if (!n) return;
            let e = window.setTimeout(() => o(!0), 480);
            return () => window.clearTimeout(e);
          }, [n]),
          {
            isPageVisible: n,
            isEntryMotionReady: i,
            showLoader: a,
            handleLoaderExited: (0, React.useCallback)(() => s(!1), []),
          }
        );
      })(initialLoader.isReady && l, initialLoader.message),
      { collectRefresh: collectRefresh, prepareCategoryChange: prepareCategoryChange } = (function (e) {
        let {
            enabled: enabled,
            phase: phase,
            visible: visible,
            successful: successful,
            notes: o,
            feedbackRef: feedbackRef,
          } = e,
          s = tU(),
          [u] = (0, React.useState)(() => new p4()),
          l = (0, React.useRef)(!1),
          c = (0, React.useRef)(null),
          f = (0, React.useCallback)((e, t) => u.collect(e, t), [u]),
          d = (0, React.useCallback)((e, t, n) => u.collectRefresh(e, t, p3(n)), [u]);
        return (
          (0, React.useEffect)(() => {
            var e;
            if (!visible || l.current) return;
            l.current = !0;
            let t = f(void 0, o);
            t.length > 0 && (null == (e = feedbackRef.current) || e.showUpdated(t));
          }, [f, feedbackRef, o, visible]),
          (0, React.useEffect)(() => {
            var e;
            if ("entering" !== phase || !c.current) return;
            let { previous: previous, announce: announce } = c.current;
            if (((c.current = null), !successful)) return;
            let { authors: authors } = u.collectCompared(previous, o, announce);
            authors.length > 0 && (null == (e = feedbackRef.current) || e.showUpdatedFeedback(authors));
          }, [u, feedbackRef, o, phase, successful]),
          {
            collectAuthors: f,
            collectRefresh: d,
            prepareCategoryChange: (0, React.useCallback)(
              (e) => {
                c.current = {
                  previous: (function (e, t) {
                    var n;
                    let r = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                      i = e.getQueryData(postKeys.list(t)),
                      o = i ? new Set() : void 0;
                    for (let e of null != (n = null == i ? void 0 : i.pages) ? n : [])
                      for (let t of e.list) null == o || o.add(t.id);
                    return (r && (hW(e, t), e.prefetchQuery(hq(t))), o);
                  })(s, e, enabled),
                  announce: p3(e),
                };
              },
              [s, enabled],
            ),
          }
        );
      })({
        enabled: canRequestContent,
        phase: categoryTransition.phase,
        visible: isPageVisible,
        successful: postQuery.isSuccess,
        notes: liveNotes,
        feedbackRef: pullRefreshRef,
      }),
      exitChannel =
        ((a = (0, React.useRef)(!1)),
        (0, React.useCallback)(() => {
          if (a.current) return;
          a.current = !0;
          let e = 0,
            t = new Promise((t) => {
              e = window.setTimeout(t, 200);
            }),
            n = () => {
              (window.clearTimeout(e),
                hostBridge.WebView.close().catch((e) => {
                  tx(e, {
                    tags: {
                      webviewAction: "close",
                    },
                  });
                }));
            };
          Promise.race([tracking.leave(), t]).then(n, n);
        }, [tracking]));
    (0, React.useEffect)(() => {
      let e = (e) => {
        "Escape" !== e.key ||
          e.repeat ||
          e.isComposing ||
          e.defaultPrevented ||
          // 编辑器打开时由原生对话框处理 Esc，避免触发频道退出动画。
          document.querySelector(".rc-dialog[open]") ||
          selection ||
          (e.preventDefault(), backgroundMode ? setBackgroundMode(!1) : exitChannel());
      };
      return (window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e));
    }, [backgroundMode, exitChannel, selection]);
    let categoryTransitioning = "idle" !== categoryTransition.phase,
      feedLeaving = "leaving" === categoryTransition.phase || "loading" === categoryTransition.phase,
      showCategoryLoading = (canRequestContent && isLoading && "leaving" !== categoryTransition.phase) || "loading" === categoryTransition.phase;
    ((0, React.useEffect)(() => {
      T.current = Y;
    }, [Y]),
      (0, React.useEffect)(() => {
        selection || u.closeDetail();
      }, [u, selection]));
    let pagination = (function (e) {
        var t;
        let {
            canLoad: canLoad,
            fetchNextPage: r,
            isCursorExpired: isCursorExpired,
            recoverExpiredCursor: recoverExpiredCursor,
            onFailure: onFailure,
            onRecovered: onRecovered,
            scrollContainerRef: scrollContainerRef,
          } = e,
          [l, c] = (0, React.useState)(null),
          [f, d] = (0, React.useState)("idle"),
          h = (0, aq.PF)(),
          p = (0, React.useRef)(h);
        p.current = h;
        let g = (0, React.useRef)(canLoad);
        g.current = canLoad;
        let m = (0, React.useRef)({
          fetchNextPage: r,
          isCursorExpired: isCursorExpired,
          recoverExpiredCursor: recoverExpiredCursor,
          onFailure: onFailure,
          onRecovered: onRecovered,
        });
        m.current = {
          fetchNextPage: r,
          isCursorExpired: isCursorExpired,
          recoverExpiredCursor: recoverExpiredCursor,
          onFailure: onFailure,
          onRecovered: onRecovered,
        };
        let v =
            ((t = (0, React.useSyncExternalStore)(au.zq, au.ny, au.ny)), "".concat((0, au.q5)(200, t), "px")),
          [y] = (0, React.useState)(gn),
          [b] = (0, React.useState)(
            () =>
              new gi({
                fetchNextPage: () => m.current.fetchNextPage(),
                isCursorExpired: (e) => m.current.isCursorExpired(e),
                recoverExpiredCursor: () => m.current.recoverExpiredCursor(),
                onStatusChange: d,
                onFailure: () => m.current.onFailure(),
                onRecovered: () => m.current.onRecovered(),
              }),
          ),
          w = (0, React.useCallback)(
            (e) => {
              g.current && b.load(e) && y.consume();
            },
            [y, b],
          );
        (0, React.useEffect)(() => () => b.dispose(), [b]);
        let _ = canLoad && "idle" === f;
        (0, React.useEffect)(() => {
          if (!l || !_) return;
          let e = new IntersectionObserver(
            (e) => {
              var t;
              (null == (t = e[0]) ? void 0 : t.isIntersecting) && w("auto");
            },
            {
              root: scrollContainerRef.current,
              rootMargin: v,
            },
          );
          return (e.observe(l), () => e.disconnect());
        }, [_, w, v, scrollContainerRef, l]);
        let E = canLoad && "failed" === f,
          S = (0, React.useRef)(!1);
        (0, React.useEffect)(() => {
          if (!l || !E) return;
          let e = null,
            t = new IntersectionObserver(
              (t) => {
                var n, r;
                let i = null != (n = null == (r = t[0]) ? void 0 : r.isIntersecting) && n,
                  o = !1 === e && i;
                ((e = i), (S.current = i), o && w("intent"));
              },
              {
                root: scrollContainerRef.current,
                rootMargin: v,
              },
            );
          return (
            t.observe(l),
            () => {
              (t.disconnect(), (S.current = !1));
            }
          );
        }, [w, E, v, scrollContainerRef, l]);
        let x = (0, React.useRef)(E);
        return (
          (x.current = E),
          (0, React.useEffect)(() => {
            let e = scrollContainerRef.current;
            if (!l || !e) return;
            let t = (e) => {
                e && x.current && S.current && w("intent");
              },
              n = (e) => aH(e, p.current).y,
              r = (e) => {
                t(y.move(n(e), (0, au.q5)(12)));
              },
              i = (e) => {
                let t = e.touches[0];
                1 === e.touches.length && t ? y.start(n(t)) : y.end();
              },
              o = (e) => {
                let t = e.touches[0];
                1 === e.touches.length && t && r(t);
              },
              a = () => y.end(),
              s = (e) => r(e),
              c = () => {
                (y.end(),
                  document.removeEventListener("mousemove", s),
                  document.removeEventListener("mouseup", c));
              },
              f = (e) => {
                0 === e.button &&
                  (y.start(n(e)),
                  document.addEventListener("mousemove", s),
                  document.addEventListener("mouseup", c));
              },
              d = (e) => {
                t(y.wheel(e.deltaY, e.timeStamp));
              };
            return (
              e.addEventListener("touchstart", i, {
                passive: !0,
              }),
              e.addEventListener("touchmove", o, {
                passive: !0,
              }),
              e.addEventListener("touchend", a),
              e.addEventListener("touchcancel", a),
              e.addEventListener("mousedown", f),
              e.addEventListener("wheel", d, {
                passive: !0,
              }),
              () => {
                (y.end(),
                  e.removeEventListener("touchstart", i),
                  e.removeEventListener("touchmove", o),
                  e.removeEventListener("touchend", a),
                  e.removeEventListener("touchcancel", a),
                  e.removeEventListener("mousedown", f),
                  e.removeEventListener("wheel", d),
                  document.removeEventListener("mousemove", s),
                  document.removeEventListener("mouseup", c));
              }
            );
          }, [y, w, scrollContainerRef, l]),
          {
            sentinelRef: c,
            loading: "loading" === f,
            reset: (0, React.useCallback)(() => b.reset(), [b]),
          }
        );
      })({
        canLoad: !!hasNextPage && !isLoading && !isRefetching && !paginationPreparing && !categoryTransitioning,
        fetchNextPage: () =>
          fetchNextPage({
            throwOnError: !0,
          }),
        isCursorExpired: hD,
        recoverExpiredCursor: () => {
          var e;
          return (null == (e = appRef.current) || e.scrollTo(0, 0), recoverExpiredPostList());
        },
        onFailure: () => {
          var e;
          return null == (e = pullRefreshRef.current) ? void 0 : e.showError();
        },
        onRecovered: () => {
          var e;
          return null == (e = pullRefreshRef.current) ? void 0 : e.showUpdated([]);
        },
        scrollContainerRef: appRef,
      }),
      ew = pagination.reset;
    ((0, React.useEffect)(() => {
      error && !hD(error) && tx(error);
    }, [error]),
      (0, React.useEffect)(() => {
        ei && tx(ei);
      }, [ei]),
      (0, React.useEffect)(() => {
        if (!postUnavailable) return;
        let e = window.setTimeout(() => setPostUnavailable(!1), 3e3);
        return () => window.clearTimeout(e);
      }, [postUnavailable]),
      (0, React.useEffect)(() => {
        var e;
        !isError || !isPageVisible || isNextPageError() || null == (e = pullRefreshRef.current) || e.showError();
      }, [isError, isPageVisible, isNextPageError]),
      (0, React.useEffect)(() => {
        let e = previewQuery.data;
        isPageVisible &&
          e &&
          (u.openDetail("music" === e.item.type),
          setSelection((t) =>
            null != t
              ? t
              : {
                  id: e.item.id,
                  type: e.item.type,
                  note: e.item,
                  origin: null,
                  previewDetail: e.detail,
                },
          ));
      }, [u, isPageVisible, previewQuery.data]),
      (function (e) {
        var t, n;
        let [r] = (0, React.useState)(
            () =>
              new gC(
                (e) =>
                  addFavorite("/api/posts/mark-read", {
                    lastSeenId: e,
                  }),
                (e) => {
                  tx(e);
                },
              ),
          ),
          i =
            e.uid &&
            e.postId &&
            "favorites" !== e.category &&
            e.visible &&
            !e.preview &&
            e.successful &&
            !e.fetching
              ? {
                  uid: e.uid,
                  postId: e.postId,
                }
              : null,
          o = null != (t = e.uid) ? t : null,
          a = null != (n = null == i ? void 0 : i.postId) ? n : null;
        ((0, React.useEffect)(() => {
          r.update(
            o,
            o && a
              ? {
                  uid: o,
                  postId: a,
                }
              : null,
          );
        }, [r, o, a]),
          (0, React.useEffect)(() => () => r.cancel(), [r]));
      })({
        uid: null == currentUser ? void 0 : currentUser.uid,
        postId:
          null == (n = postQuery.data) || null == (t = n.pages[0]) || null == (e = t.list[0]) ? void 0 : e.id,
        category: categoryTransition.queryCategory,
        visible: isPageVisible && "idle" === categoryTransition.phase,
        preview: null !== previewQuery.request,
        successful: postQuery.isSuccess,
        fetching: postQuery.isFetching,
      }),
      (0, React.useEffect)(() => {
        !isPageVisible ||
          showLoader ||
          showCategoryLoading ||
          tracking.trackPostLoad(
            Y.filter((e) => {
              var t;
              return e.id !== (null == (t = previewQuery.data) ? void 0 : t.item.id);
            }),
            categoryTransition.queryCategory,
          );
      }, [
        categoryTransition.queryCategory,
        isPageVisible,
        Y,
        null == (r = previewQuery.data) ? void 0 : r.item.id,
        showCategoryLoading,
        showLoader,
        tracking,
      ]));
    let showCategorySpinner = (function (e, t, n) {
        let r = "leaving" === e || "loading" === e,
          [i, o] = (0, React.useState)(!1),
          [a, s] = (0, React.useState)(null);
        return (
          (0, React.useEffect)(() => {
            if (!r) {
              (o(!1), s(null));
              return;
            }
            let e = window.setTimeout(() => o(!0), 300);
            return () => window.clearTimeout(e);
          }, [r]),
          (0, React.useEffect)(() => {
            "loading" === e && t && i && null === a && s(performance.now());
          }, [t, e, i, a]),
          (0, React.useEffect)(() => {
            if ("settling" !== e) return;
            let t = window.setTimeout(
              () =>
                n({
                  type: "finishRefreshSettle",
                }),
              480,
            );
            return () => window.clearTimeout(t);
          }, [n, e]),
          (0, React.useEffect)(() => {
            if ("loading" !== e || t) return;
            let r = null === a ? 0 : 250 - (performance.now() - a);
            if (r <= 0)
              return void n({
                type: "finishLoading",
              });
            let i = window.setTimeout(
              () =>
                n({
                  type: "finishLoading",
                }),
              r,
            );
            return () => window.clearTimeout(i);
          }, [t, n, e, a]),
          (0, React.useEffect)(() => {
            if ("entering" !== e) return;
            let t = 0,
              r = window.requestAnimationFrame(() => {
                t = window.requestAnimationFrame(() => {
                  n({
                    type: "finishEntry",
                  });
                });
              });
            return () => {
              (window.cancelAnimationFrame(r), window.cancelAnimationFrame(t));
            };
          }, [n, e]),
          "loading" === e && null !== a
        );
      })(categoryTransition.phase, canRequestContent && (isLoading || postQuery.isFetching), dispatchCategory),
      refreshFeed = (0, React.useCallback)(async () => {
        var e, t;
        if (!canRequestContent)
          return {
            authors: [],
          };
        let [n] = await Promise.all([
          refreshPosts(),
          refetch({
            throwOnError: !0,
          }),
          ea({
            throwOnError: !0,
          }),
        ]);
        ew();
        let r = collectRefresh(
          liveNotes,
          null != (e = null == (t = n.pages[0]) ? void 0 : t.list) ? e : [],
          categoryTransition.selectedCategory,
        );
        return (
          dispatchCategory({
            type: "refreshComplete",
            category: categoryTransition.selectedCategory,
            hasNewPosts: r.hasNewPosts,
          }),
          {
            authors: r.authors,
          }
        );
      }, [liveNotes, categoryTransition.selectedCategory, collectRefresh, canRequestContent, refreshPosts, refetch, ea, ew]),
      showUpdated = (0, React.useCallback)(() => {
        var e;
        null == (e = pullRefreshRef.current) ||
          e.showUpdated(
            (function (e, t) {
              let n = new Set(e.map((e) => e.id)),
                r = new Set(),
                i = [];
              for (let e of t)
                if (
                  !n.has(e.id) &&
                  !r.has(e.author.id) &&
                  (r.add(e.author.id),
                  i.push({
                    id: e.author.id,
                    avatar: e.author.avatar,
                  }),
                  2 === i.length)
                )
                  break;
              return i;
            })([], Y),
          );
      }, [Y]),
      showLatest = (0, React.useCallback)(() => {
        var e;
        null == (e = pullRefreshRef.current) || e.showLatest();
      }, []),
      showError = (0, React.useCallback)(() => {
        var e;
        null == (e = pullRefreshRef.current) || e.showError();
      }, []),
      handleFavoriteError = (0, React.useCallback)(
        (e) => {
          var t, n;
          if (!hx(e)) {
            (tx(e), null == (n = pullRefreshRef.current) || n.showError());
            return;
          }
          (setPostUnavailable(!0),
            ew(),
            null == (t = appRef.current) || t.scrollTo(0, 0),
            refreshPosts().catch(() => {
              var e;
              null == (e = pullRefreshRef.current) || e.showError();
            }));
        },
        [refreshPosts, ew],
      ),
      ek = (0, React.useCallback)(
        (e) => {
          var t;
          if ((null == (t = previewQuery.data) ? void 0 : t.item.id) === e) return;
          let n = T.current.find((t) => t.id === e);
          n &&
            favoriteMutation.mutate(
              {
                id: e,
                nextFavorited: !n.isLiked,
              },
              {
                onPersisted: (e, t) => {
                  tracking.trackFavorite(n, t);
                },
                onError: handleFavoriteError,
              },
            );
        },
        [favoriteMutation.mutate, handleFavoriteError, null == (i = previewQuery.data) ? void 0 : i.item.id, tracking],
      ),
      eA = (0, React.useCallback)(
        (e) => {
          var t;
          (null == s || s.recordEvent(od.E4.DetailOpen, "music" === e.type ? 1 : 2 * ("pic" === e.type)),
            u.openDetail("music" === e.type));
          let n =
            (null == (t = previewQuery.data) ? void 0 : t.item.id) === e.id
              ? previewQuery.data.detail
              : void 0;
          (n || tracking.trackPostClick(e.note),
            setSelection((t) => {
              var r, i;
              return null != t
                ? t
                : n
                  ? ((r = (function (e) {
                      for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {},
                          r = Object.keys(n);
                        ("function" == typeof Object.getOwnPropertySymbols &&
                          (r = r.concat(
                            Object.getOwnPropertySymbols(n).filter(function (e) {
                              return Object.getOwnPropertyDescriptor(n, e).enumerable;
                            }),
                          )),
                          r.forEach(function (t) {
                            var r;
                            ((r = n[t]),
                              t in e
                                ? Object.defineProperty(e, t, {
                                    value: r,
                                    enumerable: !0,
                                    configurable: !0,
                                    writable: !0,
                                  })
                                : (e[t] = r));
                          }));
                      }
                      return e;
                    })({}, e)),
                    (i = i =
                      {
                        previewDetail: n,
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
                    r)
                  : e;
            }));
        },
        [u, previewQuery.data, tracking, s],
      ),
      handleDetailExited = (0, React.useCallback)(() => {
        (null == s || s.recordEvent(od.E4.DetailClose), u.closeDetail(), setSelection(null));
      }, [u, s]),
      changeCategory = (0, React.useCallback)(
        (e) => {
          "idle" === categoryTransition.phase &&
            e !== categoryTransition.selectedCategory &&
            ((C.current = Y),
            prepareCategoryChange(e),
            null == s || s.recordEvent(od.E4.CategoryChange, "all" === e ? -1 : "favorites" === e ? -2 : e),
            tracking.trackFilterChange(categoryTransition.selectedCategory, e),
            ew(),
            dispatchCategory({
              type: "select",
              category: e,
            }));
        },
        [categoryTransition, Y, prepareCategoryChange, tracking, s, ew],
      ),
      finishFeedTransition = (0, React.useCallback)(
        (e) => {
          if (e.target === e.currentTarget && "opacity" === e.propertyName && "leaving" === categoryTransition.phase) {
            var t;
            (null == (t = appRef.current) || t.scrollTo(0, 0),
              dispatchCategory({
                type: "finishContentExit",
              }));
          }
        },
        [categoryTransition.phase],
      ),
      renderItem = (0, React.useCallback)(
        (e, t) => {
          var n;
          return (0, jsxRuntime.jsx)(PostCard, {
            item: e,
            emojis: emojis,
            username: username,
            layoutWidth: t.width,
            isPreview: (null == (n = previewQuery.data) ? void 0 : n.item.id) === e.id,
            onLike: ek,
            onOpen: eA,
          });
        },
        [emojis, ek, eA, null == (o = previewQuery.data) ? void 0 : o.item.id, username],
      ),
      toggleBackground = (0, React.useCallback)(() => setBackgroundMode((e) => !e), []),
      eD = (0, React.useCallback)(() => w(!0), []);
    return (0, jsxRuntime.jsx)(pz, {
      backgroundMode: backgroundMode,
      backgroundSettled: eD,
      backgroundFailed: p,
      initialPageVisible: isPageVisible,
      initialEntryMotionReady: isEntryMotionReady,
      showInitialLoader: showLoader,
      initialLoadProgress: initialLoader.progress,
      initialLoadMessage: initialLoader.message,
      categoryTransition: categoryTransition,
      categories: categories,
      selection: selection,
      notes: Y,
      emojis: emojis,
      username: username,
      tracking: tracking,
      previewRequested: null !== previewQuery.request,
      previewError: previewQuery.isError,
      postUnavailable: postUnavailable,
      showCategoryLoading: showCategoryLoading,
      showCategorySpinner: showCategorySpinner,
      categoryTransitioning: categoryTransitioning,
      feedLeaving: feedLeaving,
      feedError: isError,
      paginationLoading: pagination.loading,
      paginationPreparing: paginationPreparing,
      onPaginationPreparingChange: setPaginationPreparing,
      hasNextPage: hasNextPage,
      appRef: appRef,
      pullRefreshRef: pullRefreshRef,
      sentinelRef: pagination.sentinelRef,
      renderItem: renderItem,
      onInitialColumnWidthChange: initialLoader.isReady || initialLoader.message ? void 0 : E,
      onToggleBackground: toggleBackground,
      onExit: exitChannel,
      // 新作品已写入内存快照。返回全部列表并滚到顶部，详情沿用原有开合动画。
      onCreated: async () => {
        await queryClient.invalidateQueries(postKeys.lists());
        if (categoryTransition.selectedCategory !== "all") changeCategory("all");
        appRef.current?.scrollTo(0, 0);
      },
      onCategoryChange: changeCategory,
      onRefresh: refreshFeed,
      onFeedTransitionEnd: finishFeedTransition,
      onFavoriteError: handleFavoriteError,
      onDetailExited: handleDetailExited,
      onShowUpdated: showUpdated,
      onShowLatest: showLatest,
      onShowError: showError,
      onInitialLoaderExited: handleLoaderExited,
    });
  },
  gI = s(4021),
  gF = s(6537);
