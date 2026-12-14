import { AudioEngine, connectAudio, defineAudioField, recoverTrack, resumeAudio } from "../vendor/audio";
import React from "react";
import { startupController, useStartupShown } from "../startup/controller";
import { hostBridge } from "../bridge/runtime";
import { BackgroundMusic, audioTools, backgroundTrack, normalizeVolume } from "./background";

// 音量、播放状态及进度同步。将共享播放器提供给页面。
let sharedAudio = null;
class VolumeController {
  get targetVolume() {
    return this.target;
  }
  async ensureRunning() {
    return !this.disposed;
  }
  setVolume(e) {
    this.target = Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1;
    this.disposed || this.fadingOut || (this.cancelRamp(), (this.element.volume = this.target));
  }
  mute() {
    this.cancelRamp();
    this.disposed || (this.element.volume = 0);
  }
  rampTo(e, t) {
    if ((this.cancelRamp(), this.disposed)) return Promise.resolve();
    let n = this.element.volume,
      r = Math.min(1, Math.max(0, e));
    if (n === r || t <= 0) return ((this.element.volume = r), Promise.resolve());
    this.fadingOut = 0 === r;
    let i = performance.now();
    return new Promise((e) => {
      this.finishRamp = e;
      let o = () => {
        let e = Math.min(1, (performance.now() - i) / t),
          a = 1 - e;
        ((this.element.volume = n + (r - n) * (r > n ? e * e : 1 - a * a)), 1 === e)
          ? this.cancelRamp()
          : (this.timer = setTimeout(o, Math.max(1, Math.min(16, t * (1 - e)))));
      };
      o();
    });
  }
  dispose() {
    this.disposed = true;
    this.cancelRamp();
  }
  cancelRamp() {
    var e;
    null !== this.timer && clearTimeout(this.timer);
    this.timer = null;
    this.fadingOut = false;
    null == (e = this.finishRamp) || e.call(this);
    this.finishRamp = null;
  }
  constructor(e) {
    defineAudioField(this, "element", undefined);
    defineAudioField(this, "target", undefined);
    defineAudioField(this, "timer", undefined);
    defineAudioField(this, "finishRamp", undefined);
    defineAudioField(this, "fadingOut", undefined);
    defineAudioField(this, "disposed", undefined);
    this.element = e;
    this.timer = null;
    this.finishRamp = null;
    this.fadingOut = false;
    this.disposed = false;
    this.target = e.volume;
  }
}
function lH(e, t, n) {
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
class MediaPlayer {
  get isPlaying() {
    return this.hasStarted && this.mediaPlaying;
  }
  get mediaPlaying() {
    let e = this.element;
    return e ? !e.paused && !e.error : this.music.isPlaying;
  }
  play() {
    if (!this.hasStarted) return this.startEntry();
    let e = this.generation;
    return this.enqueue(async () => {
      let t = !this.isPlaying;
      this.recoverFailedLoad();
      let n = this.gain;
      t && n.mute();
      return (
        !!(await n.ensureRunning()) &&
        e === this.generation &&
        ((await this.music.play(), e !== this.generation)
          ? (this.stopElement(), false)
          : !!this.isPlaying && (t && n.rampTo(n.targetVolume, 1e3), true))
      );
    });
  }
  pause() {
    return this.hasStarted
      ? this.enqueue(async () => {
          let e = this.gain;
          this.music.isPlaying && (await e.rampTo(0, 1e3));
          await this.music.pause();
        })
      : (this.pauseImmediately(), Promise.resolve());
  }
  pauseImmediately() {
    this.generation += 1;
    this.stopElement();
  }
  setVolume(e) {
    this.gain.setVolume(e);
  }
  dispose() {
    this.gain.dispose();
  }
  async startEntry() {
    let e = ++this.generation;
    this.recoverFailedLoad();
    this.gain.mute();
    let [t] = await Promise.all([this.gain.ensureRunning(), this.music.play()]);
    return e !== this.generation
      ? this.isPlaying
      : t && this.mediaPlaying
        ? ((this.hasStarted = true), this.gain.rampTo(this.gain.targetVolume, 2e3), true)
        : (this.stopElement(), false);
  }
  recoverFailedLoad() {
    let e = this.element;
    (null == e ? undefined : e.error) && (e.paused || e.pause(), recoverTrack(e));
  }
  stopElement() {
    this.music.pause();
    let e = this.element;
    e && !e.paused && e.pause();
  }
  enqueue(e) {
    let t = this.transition.then(e, e);
    this.transition = t;
    return t;
  }
  constructor(e, t, n) {
    lH(this, "music", undefined);
    lH(this, "element", undefined);
    lH(this, "transition", undefined);
    lH(this, "gain", undefined);
    lH(this, "hasStarted", undefined);
    lH(this, "generation", undefined);
    this.music = e;
    this.element = n;
    this.transition = Promise.resolve();
    this.hasStarted = false;
    this.generation = 0;
    this.gain = null != t ? t : new VolumeController(e);
  }
}
function lz(e, t, n) {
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
class AudioPlayer {
  get isPlaying() {
    return !this.audio.paused;
  }
  async play() {
    if (this.disposed) return false;
    let e = ++this.operationId,
      t = this.audio.paused;
    this.pausing = null;
    t && this.volumeGain.mute();
    try {
      if ((this.gain && !(await this.gain.ensureRunning())) || e !== this.operationId) return false;
      recoverTrack(this.audio);
      let t = this.audio.play();
      if ((t && (await t), e !== this.operationId || this.audio.paused)) return false;
      this.volumeGain.rampTo(this.volumeGain.targetVolume, 1e3);
      return true;
    } catch (t) {
      e !== this.operationId || this.audio.paused || this.audio.pause();
      return false;
    }
  }
  pause() {
    if (this.pausing) return this.pausing;
    let e = ++this.operationId;
    if (this.audio.paused) return Promise.resolve();
    let t = this.volumeGain.rampTo(0, 1e3).then(() => {
      e === this.operationId && this.audio.pause();
      this.pausing === t && (this.pausing = null);
    });
    this.pausing = t;
    return t;
  }
  pauseImmediately() {
    !this.disposed &&
      ((this.operationId += 1), (this.pausing = null), this.audio.paused || this.audio.pause());
  }
  setVolume(e) {
    this.volumeGain.setVolume(e);
  }
  dispose() {
    this.disposed = true;
    this.operationId += 1;
    this.audio.pause();
    this.volumeGain.dispose();
  }
  constructor(e, t) {
    lz(this, "audio", undefined);
    lz(this, "gain", undefined);
    lz(this, "operationId", undefined);
    lz(this, "volumeGain", undefined);
    lz(this, "pausing", undefined);
    lz(this, "disposed", undefined);
    this.audio = e;
    this.gain = t;
    this.operationId = 0;
    this.pausing = null;
    this.disposed = false;
    this.volumeGain = null != t ? t : new VolumeController(e);
  }
}
let PlaybackContext = React.createContext(null);
function usePlayback() {
  let e = React.useContext(PlaybackContext);
  if (!e) throw Error("useAudioManager must be used within AudioManagerProvider");
  return e;
}
function PlaybackProvider(e) {
  let { children } = e,
    n = useStartupShown(),
    r = React.useRef(null),
    i = React.useMemo(
      () => ({
        openDetail: (e) => {
          var t, n;
          return null != (t = null == (n = r.current) ? undefined : n.openDetail(e))
            ? t
            : Promise.resolve();
        },
        closeDetail: () => {
          var e, t;
          return null != (e = null == (t = r.current) ? undefined : t.closeDetail())
            ? e
            : Promise.resolve();
        },
        playPost: (e, t) => {
          var n, i;
          return null != (n = null == (i = r.current) ? undefined : i.playPost(e, t))
            ? n
            : Promise.resolve(false);
        },
        pausePost: (e, t) => {
          var n, i;
          return null != (n = null == (i = r.current) ? undefined : i.pausePost(e, t))
            ? n
            : Promise.resolve();
        },
        releasePost: (e) => {
          var t;
          return null == (t = r.current) ? undefined : t.releasePostPlayer(e);
        },
      }),
      [],
    );
  React.useEffect(() => {
    if (
      !n ||
      !(startupController.isReady() || hostBridge.Bridge.getPlatform() === hostBridge.Platform.Unknown)
    )
      return;
    let e = false,
      t = null;
    (!sharedAudio &&
      (sharedAudio = new Promise((e) => {
        let t;
        try {
          (t = document.createElement("audio")).volume = 0.25;
        } catch (t) {
          e(false);
          return;
        }
        let n = () => 0.001 > Math.abs(t.volume - 0.25);
        n() ? globalThis.setTimeout(() => e(n()), 50) : e(false);
      })),
    sharedAudio).then((n) => {
      var i;
      let o, a, s, u, l, c, f, d, h, p, g, m;
      e ||
        ((a = normalizeVolume(null != (o = hostBridge.Bridge.getENV().volume) ? o : {})),
        (l = new BackgroundMusic(
          ((i = a.musicVolume),
          (u = (s = new AudioEngine({
            src: backgroundTrack,
            volume: i,
            loop: true,
            autoPlay: false,
            fade: false,
            fadeDuration: 1e3,
            usingWebAudio: false,
          })).audioElem),
          new MediaPlayer(s, u ? connectAudio(u, i, n) : null, u)),
          {
            createPostPlayer: (e) => new AudioPlayer(e, connectAudio(e, a.musicVolume, n)),
          },
        )).syncGameVolumes(a),
        (r.current = l),
        (c = (e) => {
          resumeAudio();
          let t = hostBridge.Bridge.getENV().volume,
            n = normalizeVolume(null != t ? t : {});
          l.syncGameVolumes(n);
        }),
        (f = () => c("focus")),
        (d = () => {
          document.hidden || c("visibility");
        }),
        (h = () => {
          resumeAudio();
          l.start();
        }),
        window.addEventListener("pointerdown", h),
        window.addEventListener("touchstart", h, {
          capture: true,
          passive: true,
        }),
        window.addEventListener("touchend", h, {
          passive: true,
        }),
        window.addEventListener("keydown", h),
        window.addEventListener("focus", f),
        document.addEventListener("visibilitychange", d),
        (p = hostBridge.Bridge.addEventListener("pageFocus", () => c("pageFocus"))),
        (g = hostBridge.Bridge.addEventListener("appWillEnterForeground", () => c("foreground"))),
        (m = (0, audioTools.h)({
          blurDelayMs: hostBridge.Bridge.getPlatform() === hostBridge.Platform.Qt ? audioTools.q : null,
          onBackground: () => l.suspend(),
          onForeground: () => {
            resumeAudio();
            l.resume();
          },
        })),
        h(),
        (t = () => {
          window.removeEventListener("pointerdown", h);
          window.removeEventListener("touchstart", h, {
            capture: true,
          });
          window.removeEventListener("touchend", h);
          window.removeEventListener("keydown", h);
          window.removeEventListener("focus", f);
          document.removeEventListener("visibilitychange", d);
          p();
          g();
          m();
          r.current = null;
          l.dispose();
        }));
    });
    return () => {
      e = true;
      null == t || t();
    };
  }, [n]);
  return <PlaybackContext.Provider value={i}>{children}</PlaybackContext.Provider>;
}
let playbackEvents = [
  "play",
  "pause",
  "ended",
  "waiting",
  "playing",
  "error",
  "loadedmetadata",
  "timeupdate",
];
function lX(e, t, n) {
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
class ProgressTimer {
  get armed() {
    return null !== this.timer;
  }
  arm() {
    null === this.timer &&
      (this.timer = setTimeout(() => {
        this.timer = null;
        this.onTimeout();
      }, this.timeoutMs));
  }
  disarm() {
    null !== this.timer && (clearTimeout(this.timer), (this.timer = null));
  }
  constructor(e, t = 1e4) {
    lX(this, "onTimeout", undefined);
    lX(this, "timeoutMs", undefined);
    lX(this, "timer", undefined);
    this.onTimeout = e;
    this.timeoutMs = t;
    this.timer = null;
  }
}
function readPlayback(e) {
  return {
    currentTime: e.currentTime,
    duration: e.duration,
  };
}

export { PlaybackProvider, ProgressTimer, playbackEvents, readPlayback, usePlayback };
