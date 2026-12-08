var iI = s(3518);
let iF = async (e, t) => {
  try {
    await hostBridge.WebView.event(
      e,
      (function (e) {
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
      })({}, t),
    );
  } catch (t) {
    tx(t, {
      tags: {
        webviewEvent: e,
      },
    });
  }
};
function iL(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function iB(e) {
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
        iL(e, t, n[t]);
      }));
  }
  return e;
}
function iU(e, t) {
  return (
    (t = null != t ? t : {}),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : (function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        })(Object(t)).forEach(function (n) {
          Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(t, n));
        }),
    e
  );
}
function iq(e) {
  return !Number.isFinite(e) || e <= 0 ? 0 : Math.round(1e3 * e) / 1e3;
}
function iW(e, t) {
  return "".concat(e, "_").concat(t + 1);
}
function iH(e) {
  return "".concat(e, "_music");
}
function iV(e) {
  return String(e);
}
function iz(e) {
  var t;
  let n = "music" === e.type;
  return {
    text: +((0, iI.tC)(e.content).trim().length > 0),
    pic: Array.from(
      {
        length: e.imageCount,
      },
      (t, n) => iW(e.id, n),
    ),
    audio_id: n ? iH(e.id) : "",
    audio_duration: n ? iq(null != (t = e.musicDurationSec) ? t : 0) : 0,
  };
}
(s(3102), s(7789));
class i$ {
  trackPostLoad(e, t) {
    var n;
    let r = iV(t),
      i = null != (n = this.reportedLoads.get(r)) ? n : new Set(),
      o = e.flatMap((e, t) =>
        (this.registerPost(e), i.has(e.id))
          ? []
          : (i.add(e.id),
            [
              {
                post_id: e.id,
                is_new_post: +!!e.isNew,
                is_favorite: +!!e.isLiked,
                post_index: t,
              },
            ]),
      );
    (this.reportedLoads.set(r, i),
      0 !== o.length &&
        this.report("comm_channel_post_load", {
          enter_ts: this.enterTs,
          loaded_post: o,
          filter_option: r,
        }));
  }
  trackFilterChange(e, t) {
    this.report("click_filter_option", {
      enter_ts: this.enterTs,
      filter_option_before: iV(e),
      filter_option_after: iV(t),
    });
  }
  trackPostClick(e) {
    (this.registerPost(e),
      this.report("click_comm_channel_post", {
        enter_ts: this.enterTs,
        post_id: e.id,
      }));
  }
  enterDetail(e) {
    var t;
    if ((null == (t = this.detail) ? void 0 : t.postId) === e.id) return;
    let n = this.registerPost(e),
      r = iz(e);
    ((this.detail = {
      postId: e.id,
      postEnterTs: this.now(),
      postContent: r,
      audioDuration: r.audio_duration,
      isNewPost: n.isNewPost,
      isFavorite: n.isFavorite,
      isFullTextRead: 0,
      audioSegmentActive: !1,
    }),
      this.report(
        "comm_channel_view_post_content",
        iU(iB({}, this.detailCommon(this.detail)), {
          is_new_post: this.detail.isNewPost,
          is_favorite: this.detail.isFavorite,
        }),
      ));
  }
  markFullTextRead(e) {
    var t;
    (null == (t = this.detail) ? void 0 : t.postId) === e && (this.detail.isFullTextRead = 1);
  }
  trackFavorite(e, t) {
    var n, r;
    let i = this.registerPost(e);
    i.isFavorite = +!!t;
    let o = (null == (r = this.detail) ? void 0 : r.postId) === e.id ? this.detail : null;
    (o && (o.isFavorite = i.isFavorite),
      this.report(
        "comm_channel_favorite",
        iU(
          iB(
            {
              enter_ts: this.enterTs,
            },
            o
              ? {
                  post_enter_ts: o.postEnterTs,
                }
              : {},
          ),
          {
            post_content: null != (n = null == o ? void 0 : o.postContent) ? n : iz(e),
            post_id: e.id,
            favorite_action: t ? "on" : "off",
          },
        ),
      ));
  }
  exposePicture(e, t) {
    let n = this.posts.get(e);
    n && n.viewedPictures.add(iW(e, t));
  }
  trackPictureClick(e, t) {
    (this.exposePicture(e, t),
      this.report("click_comm_channel_pic", {
        enter_ts: this.enterTs,
        post_id: e,
        post_pic_id: iW(e, t),
      }));
  }
  trackAudioClick(e, t) {
    this.report("click_comm_channel_audio", {
      enter_ts: this.enterTs,
      post_id: e,
      audio_id: iH(e),
      audio_status: t,
    });
  }
  trackAudioStart(e, t, n) {
    var r;
    let i = (null == (r = this.detail) ? void 0 : r.postId) === e ? this.detail : null,
      o = this.posts.get(e);
    i &&
      o &&
      !i.audioSegmentActive &&
      ((i.audioSegmentActive = !0),
      (i.audioDuration = this.resolveAudioDuration(i, n.duration)),
      o.playedAudios.add(iH(e)),
      this.report(
        "comm_channel_audio_start",
        iU(iB({}, this.detailCommon(i)), {
          audio_id: iH(e),
          audio_full_time: i.audioDuration,
          trigger_action: t,
          audio_play_time: iq(n.currentTime),
        }),
      ));
  }
  trackAudioEnd(e, t, n) {
    var r;
    let i = (null == (r = this.detail) ? void 0 : r.postId) === e ? this.detail : null;
    (null == i ? void 0 : i.audioSegmentActive) &&
      ((i.audioSegmentActive = !1),
      (i.audioDuration = this.resolveAudioDuration(i, n.duration)),
      this.report(
        "comm_channel_audio_end",
        iU(iB({}, this.detailCommon(i)), {
          audio_id: iH(e),
          audio_full_time: i.audioDuration,
          trigger_action: t,
          audio_play_time: iq(n.currentTime),
        }),
      ));
  }
  exitDetail(e) {
    var t;
    let n = (null == (t = this.detail) ? void 0 : t.postId) === e.id ? this.detail : null,
      r = this.posts.get(e.id);
    if (!n || !r) return;
    n.isFavorite = r.isFavorite;
    let i = [...r.viewedPictures],
      o = [...r.playedAudios];
    (n.postContent.pic.length > 0 &&
      this.report(
        "comm_channel_pic_view",
        iU(iB({}, this.detailCommon(n)), {
          post_pic_id_list: i,
        }),
      ),
      this.report(
        "comm_channel_exit_post_content",
        iU(iB({}, this.detailCommon(n)), {
          is_new_post: n.isNewPost,
          is_favorite: n.isFavorite,
          pic_view: i,
          audio_view: o,
          is_full_text_read: n.isFullTextRead,
        }),
      ),
      (this.detail = null));
  }
  async leave() {
    await this.report("comm_channel_leave", {
      enter_ts: this.enterTs,
      leave_ts: this.now(),
    });
  }
  registerPost(e) {
    let t = this.posts.get(e.id);
    if (t) return ((t.isFavorite = +!!e.isLiked), t);
    let n = {
      isNewPost: +!!e.isNew,
      isFavorite: +!!e.isLiked,
      viewedPictures: new Set(),
      playedAudios: new Set(),
    };
    return (this.posts.set(e.id, n), n);
  }
  detailCommon(e) {
    return {
      enter_ts: this.enterTs,
      post_enter_ts: e.postEnterTs,
      post_content: iU(iB({}, e.postContent), {
        audio_duration: e.audioDuration,
      }),
      post_id: e.postId,
    };
  }
  resolveAudioDuration(e, t) {
    return iq(t > 0 ? t : e.postContent.audio_duration);
  }
  constructor(e, t = Date.now) {
    (iL(this, "report", void 0),
      iL(this, "now", void 0),
      iL(this, "enterTs", void 0),
      iL(this, "posts", void 0),
      iL(this, "reportedLoads", void 0),
      iL(this, "detail", void 0),
      (this.report = e),
      (this.now = t),
      (this.posts = new Map()),
      (this.reportedLoads = new Map()),
      (this.detail = null),
      (this.enterTs = t()));
  }
}
(s(6679), s(4674));
let iG = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
  iK = {
    componentStack: null,
    error: null,
    eventId: null,
  };
class iY extends React.Component {
  constructor(e) {
    (super(e), iY.prototype.__init.call(this), (this.state = iK), (this._openFallbackReportDialog = !0));
    const t = tA();
    t &&
      t.on &&
      e.showDialog &&
      ((this._openFallbackReportDialog = !1),
      t.on("afterSendEvent", (t) => {
        t.type ||
          t.event_id !== this._lastEventId ||
          ry({
            ...e.dialogOptions,
            eventId: this._lastEventId,
          });
      }));
  }
  componentDidCatch(e, { componentStack: t }) {
    let {
      beforeCapture: beforeCapture,
      onError: onError,
      showDialog: showDialog,
      dialogOptions: dialogOptions,
    } = this.props;
    tk((a) => {
      let s;
      if (null !== (s = React.version.match(/^([^.]+)/)) && parseInt(s[0]) >= 17 && Z(e)) {
        let n,
          r = Error(e.message);
        ((r.name = `React ErrorBoundary ${e.name}`),
          (r.stack = t),
          (n = new WeakMap()),
          (function e(t, r) {
            if (!n.has(t)) {
              if (t.cause) return (n.set(t, !0), e(t.cause, r));
              t.cause = r;
            }
          })(e, r));
      }
      beforeCapture && beforeCapture(a, e, t);
      let u = tx(e, {
        captureContext: {
          contexts: {
            react: {
              componentStack: t,
            },
          },
        },
        mechanism: {
          handled: !!this.props.fallback,
        },
      });
      (onError && onError(e, t, u),
        showDialog &&
          ((this._lastEventId = u),
          this._openFallbackReportDialog &&
            ry({
              ...dialogOptions,
              eventId: u,
            })),
        this.setState({
          error: e,
          componentStack: t,
          eventId: u,
        }));
    });
  }
  componentDidMount() {
    let { onMount: onMount } = this.props;
    onMount && onMount();
  }
  componentWillUnmount() {
    let { error: error, componentStack: componentStack, eventId: eventId } = this.state,
      { onUnmount: onUnmount } = this.props;
    onUnmount && onUnmount(error, componentStack, eventId);
  }
  __init() {
    this.resetErrorBoundary = () => {
      let { onReset: onReset } = this.props,
        { error: error, componentStack: componentStack, eventId: eventId } = this.state;
      (onReset && onReset(error, componentStack, eventId), this.setState(iK));
    };
  }
  render() {
    let { fallback: fallback, children: children } = this.props,
      n = this.state;
    if (n.error) {
      let t;
      return ((t =
        "function" == typeof fallback
          ? fallback({
              error: n.error,
              componentStack: n.componentStack,
              resetError: this.resetErrorBoundary,
              eventId: n.eventId,
            })
          : fallback),
      React.isValidElement(t))
        ? t
        : (fallback && iG && ey.warn("fallback did not produce a valid ReactElement"), null);
    }
    return "function" == typeof children ? children() : children;
  }
}
var iQ = "qDXYAt";
function iX(e) {
  return "number" == typeof e && Number.isFinite(e) && e > 0 ? e : null;
}
function iJ(e) {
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
}
let iZ = null;
function i0(e, t) {
  var n, r;
  let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : globalThis,
    o = null == (n = i.matchMedia) ? void 0 : n.call(i, e);
  if (!o) return () => {};
  let a = () => t(o.matches);
  return "function" == typeof o.addEventListener
    ? (o.addEventListener("change", a),
      () => {
        var e;
        return null == (e = o.removeEventListener) ? void 0 : e.call(o, "change", a);
      })
    : (null == (r = o.addListener) || r.call(o, a),
      () => {
        var e;
        return null == (e = o.removeListener) ? void 0 : e.call(o, a);
      });
}
function i1(e, t, n) {
  var r;
  let i = null == (r = e.CSS) ? void 0 : r.supports;
  return (
    "function" == typeof i &&
    [
      [t, n],
      ["-webkit-".concat(t), n],
      ["".concat(t, ": ").concat(n)],
      ["-webkit-".concat(t, ": ").concat(n)],
    ].some((t) => {
      try {
        return i.apply(e.CSS, t);
      } catch (e) {
        return !1;
      }
    })
  );
}
let i2 = {
    off: 0,
    fadeOnly: 1,
    full: 2,
  },
  i5 = {
    crossFade: 0,
    transformOnly: 1,
    clipPath: 2,
  },
  i3 = {
    image: 0,
    staticFrame: 1,
    animated: 2,
  },
  i4 = {
    high: {
      backgroundEnabled: !0,
      backgroundMaxRenderSize: {
        width: 2560,
        height: 1440,
      },
      backgroundFrameIntervalMs: 1e3 / 60,
      backgroundGrid: {
        x: 114,
        z: 41,
      },
      waterfallEntryMotion: "full",
      coverFlip: "clipPath",
      fluidCover: "animated",
      fluidCoverFrameIntervalMs: 1e3 / 30,
      fluidCoverPixelRatioCap: 1.5,
    },
    medium: {
      backgroundEnabled: !0,
      backgroundMaxRenderSize: {
        width: 2560,
        height: 1440,
      },
      backgroundFrameIntervalMs: 1e3 / 60,
      backgroundGrid: {
        x: 90,
        z: 34,
      },
      waterfallEntryMotion: "full",
      coverFlip: "transformOnly",
      fluidCover: "animated",
      fluidCoverFrameIntervalMs: 1e3 / 30,
      fluidCoverPixelRatioCap: 1.5,
    },
    low: {
      backgroundEnabled: !1,
      backgroundMaxRenderSize: {
        width: 1920,
        height: 1080,
      },
      backgroundFrameIntervalMs: 1e3 / 30,
      backgroundGrid: {
        x: 72,
        z: 28,
      },
      waterfallEntryMotion: "fadeOnly",
      coverFlip: "crossFade",
      fluidCover: "animated",
      fluidCoverFrameIntervalMs: 1e3 / 24,
      fluidCoverPixelRatioCap: 1,
    },
  };
function i6(e) {
  var t, n;
  let { backgroundEnabled: backgroundEnabled } = e;
  return (
    (t = (function (e) {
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
      (function (e, t) {
        if (null == e) return {};
        var n,
          r,
          i,
          o = {};
        if ("u" > typeof Reflect && Reflect.ownKeys) {
          for (i = 0, n = Reflect.ownKeys(Object(e)); i < n.length; i++)
            ((r = n[i]),
              !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (o[r] = e[r]));
          return o;
        }
        if (
          ((o = (function (e, t) {
            if (null == e) return {};
            var n,
              r,
              i = {},
              o = Object.getOwnPropertyNames(e);
            for (r = 0; r < o.length; r++)
              ((n = o[r]),
                !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n]));
            return i;
          })(e, t)),
          Object.getOwnPropertySymbols)
        )
          for (i = 0, n = Object.getOwnPropertySymbols(e); i < n.length; i++)
            ((r = n[i]),
              !(t.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(e, r) && (o[r] = e[r]));
        return o;
      })(e, ["backgroundEnabled"]),
    )),
    (n = n =
      {
        background3d: backgroundEnabled ? "webgl1" : "off",
      }),
    Object.getOwnPropertyDescriptors
      ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
      : (function (e) {
          var t = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var n = Object.getOwnPropertySymbols(e);
            t.push.apply(t, n);
          }
          return t;
        })(Object(n)).forEach(function (e) {
          Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e));
        }),
    t
  );
}
function i8(e, t, n) {
  return n[e] <= n[t] ? e : t;
}
(i6(i4.high), i6(i4.medium), i6(i4.low));
let i9 = 1e3 / 30;
function i7() {
  try {
    return "u" < typeof window ? null : window.localStorage;
  } catch (e) {
    return null;
  }
}
function oe(e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : i7();
  if (!n) return null;
  try {
    let r = n.getItem(e);
    if (!r) return null;
    let i = JSON.parse(r);
    if (t(i)) return i;
    n.removeItem(e);
  } catch (e) {}
  return null;
}
function ot(e, t) {
  let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : i7();
  if (n)
    try {
      n.setItem(e, JSON.stringify(t));
    } catch (e) {}
}

