import { loadModule } from "../vendor/runtime";

// 频道背景音乐与淡入淡出，响应页面暂停和恢复。
var backgroundTrack = loadModule.p + "assets/audios/bgm.79424f.mp3",
  audioTools = loadModule(5908);
function setMusicField(e, t, n) {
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
function clampVolume(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1;
}
class BackgroundMusic {
  async start() {
    if (this.disposed || this.suspended || this.detailOpen || this.activePost || this.postPauses.size > 0)
      return false;
    if (this.bgm.isPlaying)
      return (
        (this.activeMusic = {
          type: "bgm",
        }),
        true
      );
    let e = this.operationId,
      t = await this.bgm.play();
    return this.isStale(e) || this.shouldSilenceBackground()
      ? (t && this.shouldSilenceBackground() && (await this.silenceBgm()), false)
      : ((this.activeMusic = t
          ? {
              type: "bgm",
            }
          : null),
        t);
  }
  suspend() {
    if (this.disposed || this.suspended) return;
    this.suspended = true;
    this.cancelBackgroundResume();
    this.operationId += 1;
    let e = this.releaseActivePost();
    null == e || e.player.pauseImmediately();
    this.bgm.pauseImmediately();
  }
  async resume() {
    return (
      !this.disposed &&
      !!this.suspended &&
      ((this.suspended = false),
      this.postPauses.size > 0 && (await Promise.all(this.postPauses.values())),
      this.start())
    );
  }
  async openDetail(e) {
    if (this.disposed) return;
    if (!e) return this.closeDetail();
    if (this.detailOpen) return;
    this.detailOpen = true;
    this.cancelBackgroundResume();
    this.operationId += 1;
    let t = this.releaseActivePost();
    t && (await this.pausePlayer(t.player));
    await this.bgm.pause();
  }
  async closeDetail() {
    if (this.disposed || (!this.detailOpen && !this.activePost)) return;
    this.detailOpen = false;
    this.cancelBackgroundResume();
    let e = ++this.operationId,
      t = this.releaseActivePost();
    t && (await this.pausePlayer(t.player));
    await this.restoreBackground(e);
  }
  async playPost(e, t) {
    if (this.disposed || this.suspended) return false;
    this.cancelBackgroundResume();
    let n = ++this.operationId,
      r = this.getPostPlayer(t),
      i = this.releaseActivePost();
    if (
      ((this.activePost = {
        postId: e,
        player: r,
      }),
      i && i.player !== r && (await this.pausePlayer(i.player)),
      this.postPauses.size > 0 && (await Promise.all(this.postPauses.values())),
      this.isStale(n) || (await this.bgm.pause(), this.isStale(n)))
    )
      return false;
    this.activeMusic = {
      type: "post",
      postId: e,
    };
    let o = await r.play();
    if (this.isStale(n)) {
      var a;
      this.suspended
        ? r.pauseImmediately()
        : (null == (a = this.activePost) ? undefined : a.player) !== r && (await r.pause());
      return false;
    }
    return !!o || (this.releaseActivePost(), this.scheduleBackgroundResume("play-failed"), false);
  }
  async pausePost(e, t) {
    let n = this.activePost;
    if (this.disposed || !n || n.postId !== e) return;
    let r = ++this.operationId;
    this.releaseActivePost();
    await this.pausePlayer(n.player);
    this.isStale(r) || this.scheduleBackgroundResume(t);
  }
  releasePostPlayer(e) {
    var t;
    let n = this.postPlayers.get(e);
    n &&
      (this.postPlayers.delete(e),
      (null == (t = this.activePost) ? undefined : t.player) === n &&
        ((this.operationId += 1), this.releaseActivePost()),
      this.pausePlayer(n).then(() => {
        var e;
        return null == (e = n.dispose) ? undefined : e.call(n);
      }));
  }
  playSfx(e) {
    var t;
    this.disposed ||
      this.suspended ||
      0 === this.sfxVolume ||
      null == (t = this.options.soundEffects) ||
      t.play(e, this.sfxVolume);
  }
  syncGameVolumes(e) {
    if (undefined !== e.musicVolume) {
      var t;
      this.musicVolume = clampVolume(e.musicVolume);
      this.bgm.setVolume(this.musicVolume);
      null == (t = this.activePost) || t.player.setVolume(this.musicVolume);
    }
    undefined !== e.sfxVolume && (this.sfxVolume = clampVolume(e.sfxVolume));
    undefined !== e.voiceVolume && (this.voiceVolume = clampVolume(e.voiceVolume));
  }
  getVolumes() {
    return {
      musicVolume: this.musicVolume,
      sfxVolume: this.sfxVolume,
      voiceVolume: this.voiceVolume,
    };
  }
  async dispose() {
    var e, t;
    if (this.disposed) return;
    this.disposed = true;
    this.cancelBackgroundResume();
    this.operationId += 1;
    let n = this.releaseActivePost();
    n && (await this.pausePlayer(n.player));
    this.postPauses.size > 0 && (await Promise.all(this.postPauses.values()));
    await this.bgm.pause();
    null == (e = (t = this.bgm).dispose) || e.call(t);
  }
  pausePlayer(e) {
    let t = this.postPauses.get(e);
    if (t) return t;
    let n = e.pause().then(
      () => {
        this.postPauses.delete(e);
      },
      (t) => {
        throw (this.postPauses.delete(e), t);
      },
    );
    this.postPauses.set(e, n);
    return n;
  }
  getPostPlayer(e) {
    let t = this.postPlayers.get(e);
    if (t) return (t.setVolume(this.musicVolume), t);
    let n = this.options.createPostPlayer(e);
    n.setVolume(this.musicVolume);
    this.postPlayers.set(e, n);
    return n;
  }
  releaseActivePost() {
    let e = this.activePost;
    this.activePost = null;
    this.activeMusic = null;
    return e;
  }
  scheduleBackgroundResume(e) {
    var t;
    this.cancelBackgroundResume();
    let n = this.operationId;
    this.resumeTimeoutId = globalThis.setTimeout(
      () => {
        this.resumeTimeoutId = null;
        this.restoreBackground(n);
      },
      null != (t = this.options.resumeDelayMs) ? t : 300,
    );
  }
  async restoreBackground(e) {
    if (
      (this.postPauses.size > 0 && (await Promise.all(this.postPauses.values())),
      this.isStale(e) || this.activePost || this.suspended)
    )
      return;
    let t = await this.bgm.play();
    if (this.isStale(e) || this.activePost) {
      t && this.shouldSilenceBackground() && (await this.silenceBgm());
      return;
    }
    this.activeMusic = t
      ? {
          type: "bgm",
        }
      : null;
  }
  isStale(e) {
    return this.disposed || e !== this.operationId;
  }
  shouldSilenceBackground() {
    return this.disposed || this.suspended || this.detailOpen || null !== this.activePost;
  }
  silenceBgm() {
    return this.suspended ? (this.bgm.pauseImmediately(), Promise.resolve()) : this.bgm.pause();
  }
  cancelBackgroundResume() {
    null !== this.resumeTimeoutId &&
      (globalThis.clearTimeout(this.resumeTimeoutId), (this.resumeTimeoutId = null));
  }
  constructor(e, t) {
    setMusicField(this, "bgm", undefined);
    setMusicField(this, "options", undefined);
    setMusicField(this, "activePost", undefined);
    setMusicField(this, "postPlayers", undefined);
    setMusicField(this, "operationId", undefined);
    setMusicField(this, "postPauses", undefined);
    setMusicField(this, "resumeTimeoutId", undefined);
    setMusicField(this, "detailOpen", undefined);
    setMusicField(this, "suspended", undefined);
    setMusicField(this, "disposed", undefined);
    setMusicField(this, "musicVolume", undefined);
    setMusicField(this, "sfxVolume", undefined);
    setMusicField(this, "voiceVolume", undefined);
    setMusicField(this, "activeMusic", undefined);
    this.bgm = e;
    this.options = t;
    this.activePost = null;
    this.postPlayers = new WeakMap();
    this.operationId = 0;
    this.postPauses = new Map();
    this.resumeTimeoutId = null;
    this.detailOpen = false;
    this.suspended = false;
    this.disposed = false;
    this.musicVolume = 1;
    this.sfxVolume = 1;
    this.voiceVolume = 1;
    this.activeMusic = null;
    this.bgm.setVolume(this.musicVolume);
  }
}
function readVolume(e) {
  if ("number" == typeof e && Number.isFinite(e)) return Math.min(1, Math.max(0, e));
}
function normalizeVolume(e) {
  var t, n, r, i, o, a;
  let s = null != (t = null != (n = readVolume(e.masterVolume)) ? n : readVolume(e.globalVolume)) ? t : 1;
  return {
    musicVolume:
      s * (null != (r = null != (i = readVolume(e.bgmVolume)) ? i : readVolume(e.musicVolume)) ? r : 1),
    sfxVolume: s * (null != (o = readVolume(e.sfxVolume)) ? o : 1),
    voiceVolume: s * (null != (a = readVolume(e.voiceVolume)) ? a : 1),
  };
}
function setTrackField(e, t, n) {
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
function normalizeProgress(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1;
}
class MusicMixer {
  get targetVolume() {
    return this.target;
  }
  async ensureRunning() {
    let e;
    if (this.disposed) return false;
    if ("running" === this.context.state) return true;
    if ("closed" === this.context.state) return false;
    try {
      await Promise.race([
        this.context.resume(),
        new Promise((t) => {
          e = globalThis.setTimeout(t, 1e3);
        }),
      ]);
    } catch (e) {
      return false;
    } finally {
      globalThis.clearTimeout(e);
    }
    return !this.disposed && "running" === this.context.state;
  }
  setVolume(e) {
    let t = normalizeProgress(e);
    this.target = t;
    this.disposed ||
      (this.rampingToZero && this.isRamping()) ||
      ((this.rampToken += 1),
      this.hold(),
      this.node.gain.setValueAtTime(t, this.context.currentTime),
      (this.rampEndsAt = 0));
  }
  mute() {
    this.disposed ||
      ((this.rampToken += 1),
      this.hold(),
      this.node.gain.setValueAtTime(0, this.context.currentTime),
      (this.rampEndsAt = 0),
      (this.rampingToZero = false));
  }
  rampTo(e, t) {
    if (this.disposed) return Promise.resolve();
    let n = normalizeProgress(e),
      r = ++this.rampToken,
      i = this.hold(),
      o = this.context.currentTime,
      a = t / 1e3;
    return a <= 0 || n === i
      ? (this.node.gain.setValueAtTime(n, o),
        (this.rampEndsAt = 0),
        (this.rampingToZero = false),
        Promise.resolve())
      : (this.node.gain.setValueAtTime(i, o),
        this.node.gain.linearRampToValueAtTime(n, o + a),
        (this.rampEndsAt = o + a),
        (this.rampingToZero = 0 === n),
        new Promise((e) => {
          globalThis.setTimeout(
            () => {
              r === this.rampToken && ((this.rampEndsAt = 0), (this.rampingToZero = false));
              e();
            },
            1e3 * a + 20,
          );
        }));
  }
  dispose() {
    this.disposed || ((this.disposed = true), (this.rampToken += 1), this.disconnect());
  }
  isRamping() {
    return this.context.currentTime < this.rampEndsAt;
  }
  hold() {
    let e = this.node.gain,
      t = this.context.currentTime;
    if ("function" == typeof e.cancelAndHoldAtTime) return (e.cancelAndHoldAtTime(t), e.value);
    let n = e.value;
    e.cancelScheduledValues(t);
    e.setValueAtTime(n, t);
    return n;
  }
  constructor(e, t, n, r) {
    setTrackField(this, "context", undefined);
    setTrackField(this, "node", undefined);
    setTrackField(this, "disconnect", undefined);
    setTrackField(this, "target", undefined);
    setTrackField(this, "rampToken", undefined);
    setTrackField(this, "rampEndsAt", undefined);
    setTrackField(this, "rampingToZero", undefined);
    setTrackField(this, "disposed", undefined);
    this.context = e;
    this.node = t;
    this.disconnect = n;
    this.rampToken = 0;
    this.rampEndsAt = 0;
    this.rampingToZero = false;
    this.disposed = false;
    this.target = normalizeProgress(r);
    this.node.gain.value = this.target;
  }
}

export { BackgroundMusic, MusicMixer, audioTools, backgroundTrack, normalizeVolume };
