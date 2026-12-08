var uz = s.p + "assets/audios/bgm.79424f.mp3",
  u$ = s(5908);
function uG(e, t, n) {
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
function clampVolume(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1;
}
class BackgroundMusic {
  async start() {
    if (this.disposed || this.suspended || this.detailOpen || this.activePost || this.postPauses.size > 0)
      return !1;
    if (this.bgm.isPlaying)
      return (
        (this.activeMusic = {
          type: "bgm",
        }),
        !0
      );
    let e = this.operationId,
      t = await this.bgm.play();
    return this.isStale(e) || this.shouldSilenceBackground()
      ? (t && this.shouldSilenceBackground() && (await this.silenceBgm()), !1)
      : ((this.activeMusic = t
          ? {
              type: "bgm",
            }
          : null),
        t);
  }
  suspend() {
    if (this.disposed || this.suspended) return;
    ((this.suspended = !0), this.cancelBackgroundResume(), (this.operationId += 1));
    let e = this.releaseActivePost();
    (null == e || e.player.pauseImmediately(), this.bgm.pauseImmediately());
  }
  async resume() {
    return (
      !this.disposed &&
      !!this.suspended &&
      ((this.suspended = !1),
      this.postPauses.size > 0 && (await Promise.all(this.postPauses.values())),
      this.start())
    );
  }
  async openDetail(e) {
    if (this.disposed) return;
    if (!e) return this.closeDetail();
    if (this.detailOpen) return;
    ((this.detailOpen = !0), this.cancelBackgroundResume(), (this.operationId += 1));
    let t = this.releaseActivePost();
    (t && (await this.pausePlayer(t.player)), await this.bgm.pause());
  }
  async closeDetail() {
    if (this.disposed || (!this.detailOpen && !this.activePost)) return;
    ((this.detailOpen = !1), this.cancelBackgroundResume());
    let e = ++this.operationId,
      t = this.releaseActivePost();
    (t && (await this.pausePlayer(t.player)), await this.restoreBackground(e));
  }
  async playPost(e, t) {
    if (this.disposed || this.suspended) return !1;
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
      return !1;
    this.activeMusic = {
      type: "post",
      postId: e,
    };
    let o = await r.play();
    if (this.isStale(n)) {
      var a;
      return (
        this.suspended
          ? r.pauseImmediately()
          : (null == (a = this.activePost) ? void 0 : a.player) !== r && (await r.pause()),
        !1
      );
    }
    return !!o || (this.releaseActivePost(), this.scheduleBackgroundResume("play-failed"), !1);
  }
  async pausePost(e, t) {
    let n = this.activePost;
    if (this.disposed || !n || n.postId !== e) return;
    let r = ++this.operationId;
    (this.releaseActivePost(),
      await this.pausePlayer(n.player),
      this.isStale(r) || this.scheduleBackgroundResume(t));
  }
  releasePostPlayer(e) {
    var t;
    let n = this.postPlayers.get(e);
    n &&
      (this.postPlayers.delete(e),
      (null == (t = this.activePost) ? void 0 : t.player) === n &&
        ((this.operationId += 1), this.releaseActivePost()),
      this.pausePlayer(n).then(() => {
        var e;
        return null == (e = n.dispose) ? void 0 : e.call(n);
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
    if (void 0 !== e.musicVolume) {
      var t;
      ((this.musicVolume = clampVolume(e.musicVolume)),
        this.bgm.setVolume(this.musicVolume),
        null == (t = this.activePost) || t.player.setVolume(this.musicVolume));
    }
    (void 0 !== e.sfxVolume && (this.sfxVolume = clampVolume(e.sfxVolume)),
      void 0 !== e.voiceVolume && (this.voiceVolume = clampVolume(e.voiceVolume)));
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
    ((this.disposed = !0), this.cancelBackgroundResume(), (this.operationId += 1));
    let n = this.releaseActivePost();
    (n && (await this.pausePlayer(n.player)),
      this.postPauses.size > 0 && (await Promise.all(this.postPauses.values())),
      await this.bgm.pause(),
      null == (e = (t = this.bgm).dispose) || e.call(t));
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
    return (this.postPauses.set(e, n), n);
  }
  getPostPlayer(e) {
    let t = this.postPlayers.get(e);
    if (t) return (t.setVolume(this.musicVolume), t);
    let n = this.options.createPostPlayer(e);
    return (n.setVolume(this.musicVolume), this.postPlayers.set(e, n), n);
  }
  releaseActivePost() {
    let e = this.activePost;
    return ((this.activePost = null), (this.activeMusic = null), e);
  }
  scheduleBackgroundResume(e) {
    var t;
    this.cancelBackgroundResume();
    let n = this.operationId;
    this.resumeTimeoutId = globalThis.setTimeout(
      () => {
        ((this.resumeTimeoutId = null), this.restoreBackground(n));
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
    (uG(this, "bgm", void 0),
      uG(this, "options", void 0),
      uG(this, "activePost", void 0),
      uG(this, "postPlayers", void 0),
      uG(this, "operationId", void 0),
      uG(this, "postPauses", void 0),
      uG(this, "resumeTimeoutId", void 0),
      uG(this, "detailOpen", void 0),
      uG(this, "suspended", void 0),
      uG(this, "disposed", void 0),
      uG(this, "musicVolume", void 0),
      uG(this, "sfxVolume", void 0),
      uG(this, "voiceVolume", void 0),
      uG(this, "activeMusic", void 0),
      (this.bgm = e),
      (this.options = t),
      (this.activePost = null),
      (this.postPlayers = new WeakMap()),
      (this.operationId = 0),
      (this.postPauses = new Map()),
      (this.resumeTimeoutId = null),
      (this.detailOpen = !1),
      (this.suspended = !1),
      (this.disposed = !1),
      (this.musicVolume = 1),
      (this.sfxVolume = 1),
      (this.voiceVolume = 1),
      (this.activeMusic = null),
      this.bgm.setVolume(this.musicVolume));
  }
}
function uQ(e) {
  if ("number" == typeof e && Number.isFinite(e)) return Math.min(1, Math.max(0, e));
}
function uX(e) {
  var t, n, r, i, o, a;
  let s = null != (t = null != (n = uQ(e.masterVolume)) ? n : uQ(e.globalVolume)) ? t : 1;
  return {
    musicVolume: s * (null != (r = null != (i = uQ(e.bgmVolume)) ? i : uQ(e.musicVolume)) ? r : 1),
    sfxVolume: s * (null != (o = uQ(e.sfxVolume)) ? o : 1),
    voiceVolume: s * (null != (a = uQ(e.voiceVolume)) ? a : 1),
  };
}
function uJ(e, t, n) {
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
function uZ(e) {
  return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1;
}
class u0 {
  get targetVolume() {
    return this.target;
  }
  async ensureRunning() {
    let e;
    if (this.disposed) return !1;
    if ("running" === this.context.state) return !0;
    if ("closed" === this.context.state) return !1;
    try {
      await Promise.race([
        this.context.resume(),
        new Promise((t) => {
          e = globalThis.setTimeout(t, 1e3);
        }),
      ]);
    } catch (e) {
      return !1;
    } finally {
      globalThis.clearTimeout(e);
    }
    return !this.disposed && "running" === this.context.state;
  }
  setVolume(e) {
    let t = uZ(e);
    ((this.target = t),
      this.disposed ||
        (this.rampingToZero && this.isRamping()) ||
        ((this.rampToken += 1),
        this.hold(),
        this.node.gain.setValueAtTime(t, this.context.currentTime),
        (this.rampEndsAt = 0)));
  }
  mute() {
    this.disposed ||
      ((this.rampToken += 1),
      this.hold(),
      this.node.gain.setValueAtTime(0, this.context.currentTime),
      (this.rampEndsAt = 0),
      (this.rampingToZero = !1));
  }
  rampTo(e, t) {
    if (this.disposed) return Promise.resolve();
    let n = uZ(e),
      r = ++this.rampToken,
      i = this.hold(),
      o = this.context.currentTime,
      a = t / 1e3;
    return a <= 0 || n === i
      ? (this.node.gain.setValueAtTime(n, o),
        (this.rampEndsAt = 0),
        (this.rampingToZero = !1),
        Promise.resolve())
      : (this.node.gain.setValueAtTime(i, o),
        this.node.gain.linearRampToValueAtTime(n, o + a),
        (this.rampEndsAt = o + a),
        (this.rampingToZero = 0 === n),
        new Promise((e) => {
          globalThis.setTimeout(
            () => {
              (r === this.rampToken && ((this.rampEndsAt = 0), (this.rampingToZero = !1)), e());
            },
            1e3 * a + 20,
          );
        }));
  }
  dispose() {
    this.disposed || ((this.disposed = !0), (this.rampToken += 1), this.disconnect());
  }
  isRamping() {
    return this.context.currentTime < this.rampEndsAt;
  }
  hold() {
    let e = this.node.gain,
      t = this.context.currentTime;
    if ("function" == typeof e.cancelAndHoldAtTime) return (e.cancelAndHoldAtTime(t), e.value);
    let n = e.value;
    return (e.cancelScheduledValues(t), e.setValueAtTime(n, t), n);
  }
  constructor(e, t, n, r) {
    (uJ(this, "context", void 0),
      uJ(this, "node", void 0),
      uJ(this, "disconnect", void 0),
      uJ(this, "target", void 0),
      uJ(this, "rampToken", void 0),
      uJ(this, "rampEndsAt", void 0),
      uJ(this, "rampingToZero", void 0),
      uJ(this, "disposed", void 0),
      (this.context = e),
      (this.node = t),
      (this.disconnect = n),
      (this.rampToken = 0),
      (this.rampEndsAt = 0),
      (this.rampingToZero = !1),
      (this.disposed = !1),
      (this.target = uZ(r)),
      (this.node.gain.value = this.target));
  }
}
let u1 = null,
  u2 = null,
  u5 = !1;
function u3() {
  let e = u2;
  e && "running" !== e.state && e.resume().catch(() => void 0);
}
let u4 = new WeakMap(),
  u6 = new WeakMap();
function u8(e, t, n) {
  if (n) return null;
  let r = u4.get(e);
  if (r) return r;
  let i = (function () {
    var e, t;
    let n;
    if (u2 || u5) return u2;
    let r = null != (e = null != (t = (n = window).AudioContext) ? t : n.webkitAudioContext) ? e : null;
    if (!r) return ((u5 = !0), null);
    try {
      u2 = new r();
    } catch (e) {
      u5 = !0;
    }
    return u2;
  })();
  if (!i) return null;
  try {
    let n = (function (e, t) {
        let n = u6.get(t);
        if (n) return n;
        let r = e.createMediaElementSource(t);
        return (u6.set(t, r), r);
      })(i, e),
      r = i.createGain();
    n.connect(r).connect(i.destination);
    let o = new u0(
      i,
      r,
      () => {
        (u4.delete(e), n.disconnect(), r.disconnect());
      },
      t,
    );
    return (u4.set(e, o), o);
  } catch (e) {
    return null;
  }
}
function u9(e) {
  var t;
  ((this._listener = []),
    (this._isEnable = e.initEnable),
    (this.soundList = null != (t = e.sounds) ? t : []),
    this.broadcast());
}
((u9.prototype.broadcast = function () {
  var e = this;
  (this.soundList.forEach(function (t) {
    e._isEnable ? t.enable() : t.disable();
  }),
    this._listener.forEach(function (t) {
      return t(e._isEnable);
    }));
}),
  (u9.prototype.addSound = function (e) {
    ((e.isEnable = this._isEnable), this.soundList.push(e));
  }),
  Object.defineProperty(u9.prototype, "isEnable", {
    get: function () {
      return this._isEnable;
    },
    enumerable: !1,
    configurable: !0,
  }),
  (u9.prototype.enable = function () {
    ((this._isEnable = !0), this.broadcast());
  }),
  (u9.prototype.disable = function () {
    ((this._isEnable = !1), this.broadcast());
  }),
  (u9.prototype.onEnableStatusChange = function (e) {
    var t = this;
    return (
      this._listener.push(e),
      function () {
        t._listener = t._listener.filter(function (t) {
          return t !== e;
        });
      }
    );
  }));
var u7 = function () {
    this.isEnable = !0;
  },
  le = function (e, t) {
    var n,
      r,
      i,
      o,
      a = {
        label: 0,
        sent: function () {
          if (1 & i[0]) throw i[1];
          return i[1];
        },
        trys: [],
        ops: [],
      };
    return (
      (o = {
        next: s(0),
        throw: s(1),
        return: s(2),
      }),
      "function" == typeof Symbol &&
        (o[Symbol.iterator] = function () {
          return this;
        }),
      o
    );
    function s(s) {
      return function (u) {
        var l = [s, u];
        if (n) throw TypeError("Generator is already executing.");
        for (; o && ((o = 0), l[0] && (a = 0)), a;)
          try {
            if (
              ((n = 1),
              r &&
                (i = 2 & l[0] ? r.return : l[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) &&
                !(i = i.call(r, l[1])).done)
            )
              return i;
            switch (((r = 0), i && (l = [2 & l[0], i.value]), l[0])) {
              case 0:
              case 1:
                i = l;
                break;
              case 4:
                return (
                  a.label++,
                  {
                    value: l[1],
                    done: !1,
                  }
                );
              case 5:
                (a.label++, (r = l[1]), (l = [0]));
                continue;
              case 7:
                ((l = a.ops.pop()), a.trys.pop());
                continue;
              default:
                if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                  a = 0;
                  continue;
                }
                if (3 === l[0] && (!i || (l[1] > i[0] && l[1] < i[3]))) {
                  a.label = l[1];
                  break;
                }
                if (6 === l[0] && a.label < i[1]) {
                  ((a.label = i[1]), (i = l));
                  break;
                }
                if (i && a.label < i[2]) {
                  ((a.label = i[2]), a.ops.push(l));
                  break;
                }
                (i[2] && a.ops.pop(), a.trys.pop());
                continue;
            }
            l = t.call(e, a);
          } catch (e) {
            ((l = [6, e]), (r = 0));
          } finally {
            n = i = 0;
          }
        if (5 & l[0]) throw l[1];
        return {
          value: l[0] ? l[1] : void 0,
          done: !0,
        };
      };
    }
  },
  lt = window.AudioContext || window.webkitAudioContext,
  ln = function (e, t) {
    var n, r, i, o;
    return (
      (n = void 0),
      (r = void 0),
      (i = void 0),
      (o = function () {
        var n, r;
        return le(this, function (i) {
          switch (i.label) {
            case 0:
              return [4, fetch(t)];
            case 1:
              if (!(n = i.sent()).ok)
                throw Error("Failed to fetch audio: ".concat(n.status, " ").concat(n.statusText));
              return [4, n.clone().arrayBuffer()];
            case 2:
              if (((r = i.sent()), 1 === e.decodeAudioData.length)) return [2, e.decodeAudioData(r)];
              return [
                2,
                new Promise(function (t, n) {
                  e.decodeAudioData(
                    r,
                    function (e) {
                      return t(e);
                    },
                    function (e) {
                      return n(e);
                    },
                  );
                }),
              ];
          }
        });
      }),
      new (i || (i = Promise))(function (e, t) {
        function a(e) {
          try {
            u(o.next(e));
          } catch (e) {
            t(e);
          }
        }
        function s(e) {
          try {
            u(o.throw(e));
          } catch (e) {
            t(e);
          }
        }
        function u(t) {
          var n;
          t.done
            ? e(t.value)
            : ((n = t.value) instanceof i
                ? n
                : new i(function (e) {
                    e(n);
                  })
              ).then(a, s);
        }
        u((o = o.apply(n, r || [])).next());
      })
    );
  };

