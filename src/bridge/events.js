import { hostBridge, postFormat } from "./runtime";
import { captureException } from "../vendor/diagnostics";
import { loadModule } from "../vendor/runtime";

// 记录频道曝光、图片与音乐交互。宿主不可用时保持页面可用。
let sendChannelEvent = async (e, t) => {
  try {
    await hostBridge.WebView.event(
      e,
      (function (e) {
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
      })({}, t),
    );
  } catch (t) {
    captureException(t, {
      tags: {
        webviewEvent: e,
      },
    });
  }
};
function setEventField(e, t, n) {
  t in e
    ? Object.defineProperty(e, t, {
        value: n,
        enumerable: true,
        configurable: true,
        writable: true,
      })
    : (e[t] = n);
  return e;
}
function copyEventFields(e) {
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
      setEventField(e, t, n[t]);
    });
  }
  return e;
}
function mergeEventFields(e, t) {
  t = null != t ? t : {};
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
      });
  return e;
}
function roundDuration(e) {
  return !Number.isFinite(e) || e <= 0 ? 0 : Math.round(1e3 * e) / 1e3;
}
function imageEventId(e, t) {
  return "".concat(e, "_").concat(t + 1);
}
function musicEventId(e) {
  return "".concat(e, "_music");
}
function postEventId(e) {
  return String(e);
}
function getPostMetrics(e) {
  var t;
  let n = "music" === e.type;
  return {
    text: +((0, postFormat.tC)(e.content).trim().length > 0),
    pic: Array.from(
      {
        length: e.imageCount,
      },
      (t, n) => imageEventId(e.id, n),
    ),
    audio_id: n ? musicEventId(e.id) : "",
    audio_duration: n ? roundDuration(null != (t = e.musicDurationSec) ? t : 0) : 0,
  };
}
loadModule(3102);
loadModule(7789);
class ChannelTracker {
  trackPostLoad(e, t) {
    var n;
    let r = postEventId(t),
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
    this.reportedLoads.set(r, i);
    0 !== o.length &&
      this.report("comm_channel_post_load", {
        enter_ts: this.enterTs,
        loaded_post: o,
        filter_option: r,
      });
  }
  trackFilterChange(e, t) {
    this.report("click_filter_option", {
      enter_ts: this.enterTs,
      filter_option_before: postEventId(e),
      filter_option_after: postEventId(t),
    });
  }
  trackPostClick(e) {
    this.registerPost(e);
    this.report("click_comm_channel_post", {
      enter_ts: this.enterTs,
      post_id: e.id,
    });
  }
  enterDetail(e) {
    var t;
    if ((null == (t = this.detail) ? undefined : t.postId) === e.id) return;
    let n = this.registerPost(e),
      r = getPostMetrics(e);
    this.detail = {
      postId: e.id,
      postEnterTs: this.now(),
      postContent: r,
      audioDuration: r.audio_duration,
      isNewPost: n.isNewPost,
      isFavorite: n.isFavorite,
      isFullTextRead: 0,
      audioSegmentActive: false,
    };
    this.report(
      "comm_channel_view_post_content",
      mergeEventFields(copyEventFields({}, this.detailCommon(this.detail)), {
        is_new_post: this.detail.isNewPost,
        is_favorite: this.detail.isFavorite,
      }),
    );
  }
  markFullTextRead(e) {
    var t;
    (null == (t = this.detail) ? undefined : t.postId) === e && (this.detail.isFullTextRead = 1);
  }
  trackFavorite(e, t) {
    var n, r;
    let i = this.registerPost(e);
    i.isFavorite = +!!t;
    let o = (null == (r = this.detail) ? undefined : r.postId) === e.id ? this.detail : null;
    o && (o.isFavorite = i.isFavorite);
    this.report(
      "comm_channel_favorite",
      mergeEventFields(
        copyEventFields(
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
          post_content: null != (n = null == o ? undefined : o.postContent) ? n : getPostMetrics(e),
          post_id: e.id,
          favorite_action: t ? "on" : "off",
        },
      ),
    );
  }
  exposePicture(e, t) {
    let n = this.posts.get(e);
    n && n.viewedPictures.add(imageEventId(e, t));
  }
  trackPictureClick(e, t) {
    this.exposePicture(e, t);
    this.report("click_comm_channel_pic", {
      enter_ts: this.enterTs,
      post_id: e,
      post_pic_id: imageEventId(e, t),
    });
  }
  trackAudioClick(e, t) {
    this.report("click_comm_channel_audio", {
      enter_ts: this.enterTs,
      post_id: e,
      audio_id: musicEventId(e),
      audio_status: t,
    });
  }
  trackAudioStart(e, t, n) {
    var r;
    let i = (null == (r = this.detail) ? undefined : r.postId) === e ? this.detail : null,
      o = this.posts.get(e);
    i &&
      o &&
      !i.audioSegmentActive &&
      ((i.audioSegmentActive = true),
      (i.audioDuration = this.resolveAudioDuration(i, n.duration)),
      o.playedAudios.add(musicEventId(e)),
      this.report(
        "comm_channel_audio_start",
        mergeEventFields(copyEventFields({}, this.detailCommon(i)), {
          audio_id: musicEventId(e),
          audio_full_time: i.audioDuration,
          trigger_action: t,
          audio_play_time: roundDuration(n.currentTime),
        }),
      ));
  }
  trackAudioEnd(e, t, n) {
    var r;
    let i = (null == (r = this.detail) ? undefined : r.postId) === e ? this.detail : null;
    (null == i ? undefined : i.audioSegmentActive) &&
      ((i.audioSegmentActive = false),
      (i.audioDuration = this.resolveAudioDuration(i, n.duration)),
      this.report(
        "comm_channel_audio_end",
        mergeEventFields(copyEventFields({}, this.detailCommon(i)), {
          audio_id: musicEventId(e),
          audio_full_time: i.audioDuration,
          trigger_action: t,
          audio_play_time: roundDuration(n.currentTime),
        }),
      ));
  }
  exitDetail(e) {
    var t;
    let n = (null == (t = this.detail) ? undefined : t.postId) === e.id ? this.detail : null,
      r = this.posts.get(e.id);
    if (!n || !r) return;
    n.isFavorite = r.isFavorite;
    let i = [...r.viewedPictures],
      o = [...r.playedAudios];
    n.postContent.pic.length > 0 &&
      this.report(
        "comm_channel_pic_view",
        mergeEventFields(copyEventFields({}, this.detailCommon(n)), {
          post_pic_id_list: i,
        }),
      );
    this.report(
      "comm_channel_exit_post_content",
      mergeEventFields(copyEventFields({}, this.detailCommon(n)), {
        is_new_post: n.isNewPost,
        is_favorite: n.isFavorite,
        pic_view: i,
        audio_view: o,
        is_full_text_read: n.isFullTextRead,
      }),
    );
    this.detail = null;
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
    this.posts.set(e.id, n);
    return n;
  }
  detailCommon(e) {
    return {
      enter_ts: this.enterTs,
      post_enter_ts: e.postEnterTs,
      post_content: mergeEventFields(copyEventFields({}, e.postContent), {
        audio_duration: e.audioDuration,
      }),
      post_id: e.postId,
    };
  }
  resolveAudioDuration(e, t) {
    return roundDuration(t > 0 ? t : e.postContent.audio_duration);
  }
  constructor(e, t = Date.now) {
    setEventField(this, "report", undefined);
    setEventField(this, "now", undefined);
    setEventField(this, "enterTs", undefined);
    setEventField(this, "posts", undefined);
    setEventField(this, "reportedLoads", undefined);
    setEventField(this, "detail", undefined);
    this.report = e;
    this.now = t;
    this.posts = new Map();
    this.reportedLoads = new Map();
    this.detail = null;
    this.enterTs = t();
  }
}

export { ChannelTracker, sendChannelEvent };
