import React from "react";
import { ProgressTimer, playbackEvents, readPlayback, usePlayback } from "../music/PlaybackProvider";
import { setProgress } from "../music/MusicProgress";
import { resetAudio } from "../vendor/audio";
// 按动态 ID 管理播放、暂停、进度与失败提示，切换动态时释放旧播放器。
export function useTrackPlayer(postId, url, { autoPlay = false, onStart, onEnd, onUserToggle } = {}) {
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
    playback = usePlayback(),
    y = React.useRef(null),
    b = React.useRef(null),
    {
      progressRef: progressRef,
      syncProgress,
      startProgress,
      stopProgress,
      freezeProgress,
      prepareProgress,
      resetProgress,
    } = ((n = React.useRef(null)),
    (r = React.useRef(null)),
    (i = React.useRef(0)),
    (o = React.useRef(null)),
    (a = React.useCallback(() => {
      if (null !== o.current) return;
      let e = y.current;
      if (e && Number.isFinite(e.duration) && !(e.duration <= 0)) {
        var t, r;
        i.current = e.currentTime;
        setProgress(
          n.current,
          ((t = e.currentTime),
          (r = e.duration),
          Number.isFinite(t) && Number.isFinite(r) && !(r <= 0) ? Math.min(1, Math.max(0, t / r)) : 0),
        );
      }
    }, [y])),
    (s = React.useCallback(() => {
      null !== r.current && (cancelAnimationFrame(r.current), (r.current = null));
    }, [])),
    (u = React.useCallback(() => {
      s();
      a();
    }, [s, a])),
    (l = React.useCallback(() => {
      s();
      o.current = i.current;
    }, [s])),
    (c = React.useCallback(() => {
      let e = y.current,
        t = o.current;
      e && null !== t && e.currentTime !== t && (e.currentTime = t);
      o.current = null;
    }, [y])),
    (f = React.useCallback(() => {
      s();
      o.current = null;
      i.current = 0;
      setProgress(n.current, 0);
    }, [s])),
    (d = React.useCallback(() => {
      let e = y.current;
      if (!e || e.paused || e.ended || null !== r.current || null !== o.current) return;
      let t = () => {
        r.current = null;
        a();
        let e = y.current;
        !e || e.paused || e.ended || (r.current = requestAnimationFrame(t));
      };
      r.current = requestAnimationFrame(t);
    }, [y, a])),
    React.useEffect(() => s, [s]),
    {
      progressRef: n,
      syncProgress: a,
      startProgress: d,
      stopProgress: u,
      freezeProgress: l,
      prepareProgress: c,
      resetProgress: f,
    }),
    k = React.useRef(null),
    A = React.useRef(null),
    j = React.useRef(false),
    C = React.useRef(0),
    T = React.useRef({
      onStart,
      onEnd,
      onUserToggle,
    }),
    R = React.useRef(null),
    M = React.useRef(() => undefined),
    D = React.useRef(false),
    N = React.useRef(null);
  N.current || (N.current = new ProgressTimer(() => M.current()));
  let I = N.current,
    [F, L] = React.useState(false),
    [B, U] = React.useState(false),
    q = React.useRef(B);
  q.current = B;
  let [failureNoticeId, H] = React.useState(null);
  T.current = {
    onStart,
    onEnd,
    onUserToggle,
  };
  let V = React.useCallback((e, t) => {
    var n, r;
    j.current &&
      ((j.current = false), null == (n = (r = T.current).onEnd) || n.call(r, e, readPlayback(t)));
  }, []);
  React.useEffect(() => {
    var n;
    let r, i;
    if (!url) return;
    let { audio, removeListeners } =
      ((n = (e) => {
        var t;
        null == (t = b.current) || t[e]();
      }),
      ((r = new Audio()).preload = "metadata"),
      (r.crossOrigin = "anonymous"),
      (i = playbackEvents.map((e) => {
        let t = () => n(e);
        r.addEventListener(e, t);
        return {
          event: e,
          listener: t,
        };
      })),
      {
        audio: r,
        removeListeners() {
          for (let { event, listener } of i) r.removeEventListener(event, listener);
        },
      });
    y.current = audio;
    return () => {
      C.current += 1;
      A.current = null;
      I.disarm();
      V("exit_detail", audio);
      playback.pausePost(postId, "exit-detail");
      removeListeners();
      playback.releasePost(audio);
      y.current = null;
    };
  }, [playback, V, postId, url, I]);
  React.useEffect(() => {
    C.current += 1;
    A.current = null;
    I.disarm();
    U(false);
    D.current = false;
    let n = y.current;
    n &&
      (V("exit_detail", n),
      playback.pausePost(postId, "source-changed"),
      url ? (n.src = url) : n.removeAttribute("src"));
    L(false);
    resetProgress();
  }, [playback, V, postId, resetProgress, url, I]);
  let z = React.useCallback(() => {
      R.current && clearTimeout(R.current);
      H((e) => (null != e ? e : 0) + 1);
      R.current = setTimeout(() => {
        R.current = null;
        H(null);
      }, 2e3);
    }, []),
    $ = React.useCallback(
      async (t, n) => {
        let r = ++C.current;
        A.current = n;
        U(true);
        prepareProgress();
        D.current && ((D.current = false), resetAudio(t, t.currentTime));
        let i = t.error,
          o = await playback.playPost(postId, t);
        r === C.current &&
          (o
            ? (startProgress(), L(true))
            : (I.disarm(),
              stopProgress(),
              (A.current = null),
              U(false),
              L(false),
              t.error && t.error !== i && z()));
      },
      [playback, postId, prepareProgress, z, I, startProgress, stopProgress],
    );
  React.useEffect(() => {
    let e = y.current;
    autoPlay && url && e && k.current !== url && ((k.current = url), $(e, "enter_detail"));
  }, [autoPlay, $, url]);
  React.useEffect(
    () => () => {
      R.current && clearTimeout(R.current);
    },
    [],
  );
  let pause = React.useCallback(
      function () {
        let t = arguments.length > 0 && undefined !== arguments[0] ? arguments[0] : "exit_detail",
          n = y.current;
        n &&
          (freezeProgress(),
          (C.current += 1),
          (A.current = null),
          I.armed && (D.current = true),
          I.disarm(),
          U(false),
          L(false),
          V(t, n),
          playback.pausePost(postId, "click_pause" === t ? "user-pause" : "exit-detail"));
      },
      [playback, V, freezeProgress, postId, I],
    ),
    toggle = React.useCallback(async () => {
      var e, n, r, i;
      let o = y.current;
      if (o && url) {
        if (A.current || B) {
          null == (r = (i = T.current).onUserToggle) || r.call(i, "pause");
          pause("click_pause");
          return;
        }
        null == (e = (n = T.current).onUserToggle) || e.call(n, "play");
        await $(o, "click_play");
      }
    }, [pause, B, $, url]),
    Y = React.useCallback(() => {
      var e, t;
      let n = y.current;
      if (!n || n.paused || (!A.current && !j.current)) return;
      U(true);
      I.arm();
      let r = A.current;
      A.current = null;
      !j.current &&
        r &&
        ((j.current = true), null == (e = (t = T.current).onStart) || e.call(t, r, readPlayback(n)));
    }, [I]),
    Q = React.useCallback(() => {
      var e;
      stopProgress();
      L(false);
      (null == (e = y.current) ? undefined : e.paused) === false && I.arm();
    }, [I, stopProgress]),
    X = React.useCallback(() => {
      I.disarm();
      startProgress();
      q.current && L(true);
    }, [I, startProgress]),
    J = React.useCallback(() => {
      var t;
      (null == (t = y.current) ? undefined : t.paused) &&
        !A.current &&
        (stopProgress(), I.disarm(), U(false), playback.pausePost(postId, "user-pause"), L(false));
    }, [playback, postId, I, stopProgress]),
    Z = React.useCallback(() => {
      let t = y.current;
      I.disarm();
      t &&
        (A.current || !t.paused) &&
        (stopProgress(),
        (C.current += 1),
        (A.current = null),
        U(false),
        L(false),
        t.paused || t.pause(),
        playback.pausePost(postId, "play-failed"),
        z());
    }, [playback, postId, z, I, stopProgress]);
  M.current = () => {
    D.current = true;
    Z();
  };
  b.current = {
    play: Y,
    pause: J,
    ended: React.useCallback(() => {
      stopProgress();
      C.current += 1;
      A.current = null;
      I.disarm();
      U(false);
      let t = y.current;
      t && (V("play_end", t), playback.pausePost(postId, "ended"));
      L(false);
    }, [playback, V, postId, I, stopProgress]),
    waiting: Q,
    playing: X,
    error: Z,
    loadedmetadata: syncProgress,
    timeupdate: syncProgress,
  };
  return {
    progressRef: progressRef,
    isPlaying: F,
    playRequested: B,
    toggle: toggle,
    pause: pause,
    failureNoticeId: failureNoticeId,
  };
}
