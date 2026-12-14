import { MusicMixer } from "../music/background";
import { loadModule } from "./runtime";
import { hostBridge } from "../bridge/runtime";

// 原包媒体播放库，维护音频上下文和底层播放器。
var q, W;
let sharedContext = null,
  audioUnlocked = !1;
function resumeAudio() {
  let e = sharedContext;
  e && "running" !== e.state && e.resume().catch(() => void 0);
}
let audioNodes = new WeakMap(),
  audioSources = new WeakMap();
function connectAudio(e, t, n) {
  if (n) return null;
  let r = audioNodes.get(e);
  if (r) return r;
  let i = function () {
    var e, t;
    let n;
    if (sharedContext || audioUnlocked) return sharedContext;
    let r = null != (e = null != (t = (n = window).AudioContext) ? t : n.webkitAudioContext) ? e : null;
    if (!r) return audioUnlocked = !0, null;
    try {
      sharedContext = new r();
    } catch (e) {
      audioUnlocked = !0;
    }
    return sharedContext;
  }();
  if (!i) return null;
  try {
    let n = function (e, t) {
        let n = audioSources.get(t);
        if (n) return n;
        let r = e.createMediaElementSource(t);
        return audioSources.set(t, r), r;
      }(i, e),
      r = i.createGain();
    n.connect(r).connect(i.destination);
    let o = new MusicMixer(i, r, () => {
      audioNodes.delete(e), n.disconnect(), r.disconnect();
    }, t);
    return audioNodes.set(e, o), o;
  } catch (e) {
    return null;
  }
}
function u9(e) {
  var t;
  this._listener = [], this._isEnable = e.initEnable, this.soundList = null != (t = e.sounds) ? t : [], this.broadcast();
}
u9.prototype.broadcast = function () {
  var e = this;
  this.soundList.forEach(function (t) {
    e._isEnable ? t.enable() : t.disable();
  }), this._listener.forEach(function (t) {
    return t(e._isEnable);
  });
}, u9.prototype.addSound = function (e) {
  e.isEnable = this._isEnable, this.soundList.push(e);
}, Object.defineProperty(u9.prototype, "isEnable", {
  get: function () {
    return this._isEnable;
  },
  enumerable: !1,
  configurable: !0
}), u9.prototype.enable = function () {
  this._isEnable = !0, this.broadcast();
}, u9.prototype.disable = function () {
  this._isEnable = !1, this.broadcast();
}, u9.prototype.onEnableStatusChange = function (e) {
  var t = this;
  return this._listener.push(e), function () {
    t._listener = t._listener.filter(function (t) {
      return t !== e;
    });
  };
};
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
        ops: []
      };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function () {
      return this;
    }), o;
    function s(s) {
      return function (u) {
        var l = [s, u];
        if (n) throw TypeError("Generator is already executing.");
        for (; o && (o = 0, l[0] && (a = 0)), a;) try {
          if (n = 1, r && (i = 2 & l[0] ? r.return : l[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, l[1])).done) return i;
          switch (r = 0, i && (l = [2 & l[0], i.value]), l[0]) {
            case 0:
            case 1:
              i = l;
              break;
            case 4:
              return a.label++, {
                value: l[1],
                done: !1
              };
            case 5:
              a.label++, r = l[1], l = [0];
              continue;
            case 7:
              l = a.ops.pop(), a.trys.pop();
              continue;
            default:
              if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                a = 0;
                continue;
              }
              if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                a.label = l[1];
                break;
              }
              if (6 === l[0] && a.label < i[1]) {
                a.label = i[1], i = l;
                break;
              }
              if (i && a.label < i[2]) {
                a.label = i[2], a.ops.push(l);
                break;
              }
              i[2] && a.ops.pop(), a.trys.pop();
              continue;
          }
          l = t.call(e, a);
        } catch (e) {
          l = [6, e], r = 0;
        } finally {
          n = i = 0;
        }
        if (5 & l[0]) throw l[1];
        return {
          value: l[0] ? l[1] : void 0,
          done: !0
        };
      };
    }
  },
  lt = window.AudioContext || window.webkitAudioContext,
  ln = function (e, t) {
    var n, r, i, o;
    return n = void 0, r = void 0, i = void 0, o = function () {
      var n, r;
      return le(this, function (i) {
        switch (i.label) {
          case 0:
            return [4, fetch(t)];
          case 1:
            if (!(n = i.sent()).ok) throw Error("Failed to fetch audio: ".concat(n.status, " ").concat(n.statusText));
            return [4, n.clone().arrayBuffer()];
          case 2:
            if (r = i.sent(), 1 === e.decodeAudioData.length) return [2, e.decodeAudioData(r)];
            return [2, new Promise(function (t, n) {
              e.decodeAudioData(r, function (e) {
                return t(e);
              }, function (e) {
                return n(e);
              });
            })];
        }
      });
    }, new (i || (i = Promise))(function (e, t) {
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
        t.done ? e(t.value) : ((n = t.value) instanceof i ? n : new i(function (e) {
          e(n);
        })).then(a, s);
      }
      u((o = o.apply(n, r || [])).next());
    });
  };
function playAudio(e, t) {
  try {
    var n = e.play();
    void 0 !== n && n.catch(t);
  } catch (e) {
    t(e);
  }
}
function easeIn(e) {
  return e * e;
}
function easeOut(e) {
  return 1 - Math.pow(1 - e, 2);
}
var VolumeTween = function () {
    function e() {
      this.timer = null, this.isEasing = !1;
    }
    return e.prototype.fadeIn = function (e) {
      var t = this;
      this.isEasing && this.timer && clearInterval(this.timer);
      var n = e.audio,
        r = e.targetVolume,
        i = e.duration,
        o = e.onStart,
        a = this.isEasing ? n.volume : 0;
      return this.easing({
        startValue: a,
        endValue: r,
        duration: i,
        ease: easeIn,
        onStart: function () {
          t.isEasing = !0, null == o || o();
        },
        onUpdate: function (e) {
          n.volume = e;
        },
        onEnd: function () {
          n.volume = r, t.isEasing = !1;
        }
      });
    }, e.prototype.fadeOut = function (e) {
      var t = this;
      this.isEasing && this.timer && clearInterval(this.timer);
      var n = e.audio,
        r = e.duration,
        i = e.onEnd;
      return this.easing({
        startValue: n.volume,
        endValue: 0,
        duration: r,
        ease: easeOut,
        onStart: function () {
          t.isEasing = !0;
        },
        onUpdate: function (e) {
          n.volume = e;
        },
        onEnd: function () {
          n.volume = 0, t.isEasing = !1, null == i || i();
        }
      });
    }, e.prototype.easing = function (e) {
      var t = this,
        n = e.startValue,
        r = e.endValue,
        i = e.duration,
        o = e.ease,
        a = e.onStart,
        s = e.onUpdate,
        u = e.onEnd,
        l = i * Math.abs(r - n);
      return new Promise(function (e) {
        var i = Date.now(),
          c = 0;
        null == a || a(), t.timer = setInterval(function () {
          c >= l ? (t.timer && clearInterval(t.timer), null == u || u(), e()) : (s(n + (r - n) * o(c / l)), c = Date.now() - i);
        }, 10);
      });
    }, e;
  }(),
  ls = (q = function (e, t) {
    return (q = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (e, t) {
      e.__proto__ = t;
    } || function (e, t) {
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    })(e, t);
  }, function (e, t) {
    if ("function" != typeof t && null !== t) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
    function n() {
      this.constructor = e;
    }
    q(e, t), e.prototype = null === t ? Object.create(t) : (n.prototype = t.prototype, new n());
  }),
  lu = function (e, t) {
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
        ops: []
      };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function () {
      return this;
    }), o;
    function s(s) {
      return function (u) {
        var l = [s, u];
        if (n) throw TypeError("Generator is already executing.");
        for (; o && (o = 0, l[0] && (a = 0)), a;) try {
          if (n = 1, r && (i = 2 & l[0] ? r.return : l[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, l[1])).done) return i;
          switch (r = 0, i && (l = [2 & l[0], i.value]), l[0]) {
            case 0:
            case 1:
              i = l;
              break;
            case 4:
              return a.label++, {
                value: l[1],
                done: !1
              };
            case 5:
              a.label++, r = l[1], l = [0];
              continue;
            case 7:
              l = a.ops.pop(), a.trys.pop();
              continue;
            default:
              if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                a = 0;
                continue;
              }
              if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                a.label = l[1];
                break;
              }
              if (6 === l[0] && a.label < i[1]) {
                a.label = i[1], i = l;
                break;
              }
              if (i && a.label < i[2]) {
                a.label = i[2], a.ops.push(l);
                break;
              }
              i[2] && a.ops.pop(), a.trys.pop();
              continue;
          }
          l = t.call(e, a);
        } catch (e) {
          l = [6, e], r = 0;
        } finally {
          n = i = 0;
        }
        if (5 & l[0]) throw l[1];
        return {
          value: l[0] ? l[1] : void 0,
          done: !0
        };
      };
    }
  },
  ll = function (e) {
    var t = "function" == typeof Symbol && Symbol.iterator,
      n = t && e[t],
      r = 0;
    if (n) return n.call(e);
    if (e && "number" == typeof e.length) return {
      next: function () {
        return e && r >= e.length && (e = void 0), {
          value: e && e[r++],
          done: !e
        };
      }
    };
    throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
  },
  silentTrack = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",
  lf = function () {
    function e(e) {
      this._pool = [], this._allBulletReady = !1;
      for (var t = e.poolSize, n = void 0 === t ? 10 : t, r = 0; r < n; r++) {
        var i = document.createElement("audio");
        i.setAttribute("src", silentTrack), i.load(), this._pool.push(i);
      }
    }
    return e.prototype._loadAllBullet = function () {
      var e, t;
      if (!this._allBulletReady) {
        try {
          for (var n = ll(this._pool), r = n.next(); !r.done; r = n.next()) {
            var i = r.value;
            playAudio(i, function (e) {
              return console.warn(e);
            });
          }
        } catch (t) {
          e = {
            error: t
          };
        } finally {
          try {
            r && !r.done && (t = n.return) && t.call(n);
          } finally {
            if (e) throw e.error;
          }
        }
        this._allBulletReady = !0;
      }
    }, e.prototype.play = function (e, t) {
      var n = this,
        r = this._pool.pop();
      r && (r.volume = (t || {}).volume, r.setAttribute("src", e), r.load(), r.onended = function () {
        r.setAttribute("src", silentTrack), r.load(), n._pool.push(r);
      }, playAudio(r, function (e) {
        console.warn(e), n._pool.push(r);
      }), this._loadAllBullet());
    }, e;
  }(),
  ld = function () {
    function e() {
      this.bufferCache = new Map(), this.audioCtx = new lt();
    }
    return e.prototype.loadAudioBuffer = function (e) {
      var t = this,
        n = this.bufferCache.get(e);
      if (n) return n;
      var r = ln(this.audioCtx, e);
      return this.bufferCache.set(e, r), r.catch(function () {
        return t.bufferCache.delete(e);
      }), r;
    }, e.prototype.play = function (e, t) {
      var n, r, i, o;
      return n = this, r = void 0, i = void 0, o = function () {
        var n, r, i, o, a;
        return lu(this, function (s) {
          switch (s.label) {
            case 0:
              return [4, this.loadAudioBuffer(e)];
            case 1:
              n = s.sent(), (r = this.audioCtx.createBufferSource()).buffer = n, i = [], void 0 !== t.volume && ((o = this.audioCtx.createGain()).gain.value = t.volume, i.push(o)), i.reduce(function (e, t) {
                return e.connect(t), t;
              }, r).connect(this.audioCtx.destination), a = function () {
                try {
                  r.disconnect();
                } catch (e) {}
                i.forEach(function (e) {
                  try {
                    e.disconnect();
                  } catch (e) {}
                });
              }, r.onended = function () {
                a();
              };
              try {
                r.start();
              } catch (e) {
                throw a(), e;
              }
              return [2];
          }
        });
      }, new (i || (i = Promise))(function (e, t) {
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
          t.done ? e(t.value) : ((n = t.value) instanceof i ? n : new i(function (e) {
            e(n);
          })).then(a, s);
        }
        u((o = o.apply(n, r || [])).next());
      });
    }, e;
  }();
function lh(e) {
  var t,
    n,
    r = u7.call(this) || this;
  r._defaultVolume = null != (t = e.volume) ? t : 0.5, r._effectsDict = null != (n = e.effectsDict) ? n : {};
  var i = !1 !== e.usingWebAudio && !!window.AudioContext;
  return r.usingWebAudio = i, r._player = i ? new ld() : new lf({
    poolSize: e.poolSize
  }), r;
}
ls(lh, u7), lh.prototype.enable = function () {
  this.isEnable = !0;
}, lh.prototype.disable = function () {
  this.isEnable = !1;
}, lh.prototype.play = function (e, t) {
  if (!1 !== this.isEnable) {
    var n = this._effectsDict[e] || e;
    if (!n) return void console.warn("[hg/media] sound effect not found");
    var r = {
      volume: (null == t ? void 0 : t.volume) || this._defaultVolume
    };
    this._player.play(n, r);
  }
};
var lp = function () {},
  mediaUtils = loadModule(6558),
  devicePlatform = loadModule(5565),
  asyncHelpers = loadModule(5959);
function createEmitter(e) {
  return {
    all: e = e || new Map(),
    on: function (t, n) {
      var r = e.get(t);
      r && r.push(n) || e.set(t, [n]);
    },
    off: function (t, n) {
      var r = e.get(t);
      r && r.splice(r.indexOf(n) >>> 0, 1);
    },
    emit: function (t, n) {
      (e.get(t) || []).slice().map(function (e) {
        e(n);
      }), (e.get("*") || []).slice().map(function (e) {
        e(t, n);
      });
    }
  };
}
var soundEngine = loadModule(6410),
  lw = !0,
  l_ = new Promise(function (e) {
    setTimeout(function () {
      e(!0);
    }, 1e3);
  }),
  audioEvents = createEmitter(),
  lS = function (e) {
    if (e) {
      var t = e.type;
      audioEvents.emit(t);
    }
  },
  lx = createEmitter(),
  lO = devicePlatform.z2 ? function (e, t) {
    var n = e;
    return "pageDidAppear" === e ? n = "appWillEnterForeground" : "pageDidDisappear" === e && (n = "appDidEnterBackground"), hostBridge.Bridge.addEventListener(n, t), !0;
  } : devicePlatform.lE ? function (e, t) {
    return !!soundEngine.A.canIUse("onLifecycle", !0) && (lw && (lw = !1, soundEngine.A.call("SKPage", "lifeCycle", lS)), audioEvents.on(e, t), !0);
  } : function (e, t) {
    return soundEngine.A.canIUse("onLifecycle", !1), !1;
  };
devicePlatform.z2 || devicePlatform.lE, devicePlatform.lE, devicePlatform.lE, devicePlatform.lE;
var lP = (W = function (e, t) {
    return (W = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (e, t) {
      e.__proto__ = t;
    } || function (e, t) {
      for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
    })(e, t);
  }, function (e, t) {
    if ("function" != typeof t && null !== t) throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
    function n() {
      this.constructor = e;
    }
    W(e, t), e.prototype = null === t ? Object.create(t) : (n.prototype = t.prototype, new n());
  }),
  lk = function (e, t, n, r) {
    return new (n || (n = Promise))(function (i, o) {
      function a(e) {
        try {
          u(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function s(e) {
        try {
          u(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function u(e) {
        var t;
        e.done ? i(e.value) : ((t = e.value) instanceof n ? t : new n(function (e) {
          e(t);
        })).then(a, s);
      }
      u((r = r.apply(e, t || [])).next());
    });
  },
  lA = function (e, t) {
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
        ops: []
      };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function () {
      return this;
    }), o;
    function s(s) {
      return function (u) {
        var l = [s, u];
        if (n) throw TypeError("Generator is already executing.");
        for (; o && (o = 0, l[0] && (a = 0)), a;) try {
          if (n = 1, r && (i = 2 & l[0] ? r.return : l[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, l[1])).done) return i;
          switch (r = 0, i && (l = [2 & l[0], i.value]), l[0]) {
            case 0:
            case 1:
              i = l;
              break;
            case 4:
              return a.label++, {
                value: l[1],
                done: !1
              };
            case 5:
              a.label++, r = l[1], l = [0];
              continue;
            case 7:
              l = a.ops.pop(), a.trys.pop();
              continue;
            default:
              if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                a = 0;
                continue;
              }
              if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                a.label = l[1];
                break;
              }
              if (6 === l[0] && a.label < i[1]) {
                a.label = i[1], i = l;
                break;
              }
              if (i && a.label < i[2]) {
                a.label = i[2], a.ops.push(l);
                break;
              }
              i[2] && a.ops.pop(), a.trys.pop();
              continue;
          }
          l = t.call(e, a);
        } catch (e) {
          l = [6, e], r = 0;
        } finally {
          n = i = 0;
        }
        if (5 & l[0]) throw l[1];
        return {
          value: l[0] ? l[1] : void 0,
          done: !0
        };
      };
    }
  },
  lj = function () {
    function e(e) {
      var t = this;
      this._endedCallbacks = [];
      var n = document.createElement("audio");
      this._audioElem = n, n.src = e.src, n.crossOrigin = "anonymous", n.volume = e.volume, n.loop = e.loop, n.load(), this._fadeUtil = new VolumeTween(), n.addEventListener("ended", function () {
        t._endedCallbacks.forEach(function (e) {
          return e();
        });
      });
    }
    return Object.defineProperty(e.prototype, "audioElem", {
      get: function () {
        return this._audioElem;
      },
      enumerable: !1,
      configurable: !0
    }), e.prototype.loaded = function () {
      return Promise.resolve();
    }, e.prototype.play = function () {
      playAudio(this._audioElem, function (e) {
        console.warn(e);
      });
    }, e.prototype.pause = function () {
      this._audioElem.pause();
    }, e.prototype.resetPosition = function () {
      this._audioElem.currentTime = 0;
    }, e.prototype.setVolume = function (e) {
      this._audioElem.volume = e;
    }, e.prototype.fadeIn = function (e) {
      return lk(this, void 0, void 0, function () {
        var t = this;
        return lA(this, function (n) {
          switch (n.label) {
            case 0:
              return [4, this._fadeUtil.fadeIn({
                audio: this._audioElem,
                targetVolume: e.targetVolume,
                duration: e.duration,
                onStart: function () {
                  return t.play();
                }
              })];
            case 1:
              return n.sent(), [2];
          }
        });
      });
    }, e.prototype.fadeOut = function (e) {
      return lk(this, void 0, void 0, function () {
        var t = this;
        return lA(this, function (n) {
          switch (n.label) {
            case 0:
              return [4, this._fadeUtil.fadeOut({
                audio: this._audioElem,
                duration: e.duration,
                onEnd: function () {
                  return t.pause();
                }
              })];
            case 1:
              return n.sent(), [2];
          }
        });
      });
    }, e.prototype.isActuallyPlaying = function () {
      return !this._audioElem.paused;
    }, e.prototype.onEnded = function (e) {
      this._endedCallbacks.push(e);
    }, e;
  }(),
  lC = function () {
    function e(e) {
      var t = this;
      this.source = null, this.buffer = null, this._startContextTime = 0, this._offset = 0, this._isSourcePlaying = !1, this._playGeneration = 0, this._endedCallbacks = [], this.audioCtx = new lt(), this.gainNode = this.audioCtx.createGain(), this.gainNode.connect(this.audioCtx.destination), this._volume = e.volume, this.gainNode.gain.value = e.volume, this._loop = e.loop, this._loadingPromise = ln(this.audioCtx, e.src).then(function (e) {
        t.buffer = e;
      }).catch(function (e) {
        console.warn("[hg/media] Music(WebAudio): failed to load audio", e);
      });
    }
    return e.prototype.loaded = function () {
      return this._loadingPromise;
    }, e.prototype._createSource = function () {
      var e = this;
      if (!this.buffer) return null;
      var t = this.audioCtx.createBufferSource();
      return t.buffer = this.buffer, t.loop = this._loop, t.connect(this.gainNode), t.onended = function () {
        e.source === t && (e._offset = 0, e._isSourcePlaying = !1, e.source = null, e._endedCallbacks.forEach(function (e) {
          return e();
        }));
      }, t;
    }, e.prototype._tryResume = function () {
      return lk(this, void 0, void 0, function () {
        var e;
        return lA(this, function (t) {
          switch (t.label) {
            case 0:
              if ("running" === this.audioCtx.state) return [2, !0];
              if ("closed" === this.audioCtx.state) return [2, !1];
              t.label = 1;
            case 1:
              if (t.trys.push([1, 4,, 5]), void 0 === (e = this.audioCtx.resume())) return [3, 3];
              return [4, e];
            case 2:
              t.sent(), t.label = 3;
            case 3:
              return [2, "running" === this.audioCtx.state];
            case 4:
              return t.sent(), [2, !1];
            case 5:
              return [2];
          }
        });
      });
    }, e.prototype._startSource = function (e) {
      if ("running" === this.audioCtx.state) {
        var t = this._createSource();
        if (t) {
          this.source = t, this._startContextTime = this.audioCtx.currentTime, this._offset = e;
          try {
            t.start(0, e), this._isSourcePlaying = !0;
          } catch (e) {
            this.source = null, this._isSourcePlaying = !1;
            try {
              t.disconnect();
            } catch (e) {}
          }
        }
      }
    }, e.prototype._stopSource = function () {
      if (this.source) {
        var e = this.audioCtx.currentTime - this._startContextTime,
          t = this._offset + e;
        this.buffer && this._loop && (t %= this.buffer.duration), this._offset = t;
        try {
          this.source.onended = null, this.source.stop();
        } catch (e) {}
        try {
          this.source.disconnect();
        } catch (e) {}
        this.source = null, this._isSourcePlaying = !1;
      }
    }, e.prototype.play = function () {
      return lk(this, void 0, void 0, function () {
        var e, t;
        return lA(this, function (n) {
          switch (n.label) {
            case 0:
              if (!this.buffer || this._isSourcePlaying && "running" === this.audioCtx.state) return [2];
              return e = ++this._playGeneration, [4, this._tryResume()];
            case 1:
              if (t = n.sent(), e !== this._playGeneration || !t || this._isSourcePlaying) return [2];
              return this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime), this.gainNode.gain.setValueAtTime(this._volume, this.audioCtx.currentTime), this._startSource(this._offset), [2];
          }
        });
      });
    }, e.prototype.pause = function () {
      this._playGeneration++, this._isSourcePlaying && (this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime), this._stopSource());
    }, e.prototype.resetPosition = function () {
      this._offset = 0;
    }, e.prototype.setVolume = function (e) {
      this._volume = e, this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime), this.gainNode.gain.setValueAtTime(e, this.audioCtx.currentTime);
    }, e.prototype.fadeIn = function (e) {
      return lk(this, void 0, void 0, function () {
        var t, n, r, i, o, a;
        return lA(this, function (s) {
          switch (s.label) {
            case 0:
              return t = e.targetVolume, n = e.duration, r = ++this._playGeneration, [4, this._tryResume()];
            case 1:
              if (i = s.sent(), r !== this._playGeneration || !i || (o = this._isSourcePlaying ? this.gainNode.gain.value : 0, this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime), this.gainNode.gain.setValueAtTime(o, this.audioCtx.currentTime), this._isSourcePlaying || this._startSource(this._offset), !this._isSourcePlaying)) return [2];
              return a = n / 1e3 * Math.abs(t - o), this.gainNode.gain.linearRampToValueAtTime(t, this.audioCtx.currentTime + a), [2];
          }
        });
      });
    }, e.prototype.fadeOut = function (e) {
      return lk(this, void 0, void 0, function () {
        var t, n, r, i;
        return lA(this, function (o) {
          switch (o.label) {
            case 0:
              return t = e.duration, n = ++this._playGeneration, i = t / 1e3 * (r = this.gainNode.gain.value), this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime), this.gainNode.gain.setValueAtTime(r, this.audioCtx.currentTime), this.gainNode.gain.linearRampToValueAtTime(0, this.audioCtx.currentTime + i), [4, new Promise(function (e) {
                return setTimeout(e, 1e3 * i);
              })];
            case 1:
              if (o.sent(), n !== this._playGeneration) return [2];
              return this._stopSource(), [2];
          }
        });
      });
    }, e.prototype.isActuallyPlaying = function () {
      return this._isSourcePlaying && "running" === this.audioCtx.state;
    }, e.prototype.onEnded = function (e) {
      this._endedCallbacks.push(e);
    }, e;
  }(),
  AudioEngine = function (e) {
    function t(t) {
      var n,
        r,
        i,
        o,
        a,
        s = e.call(this) || this;
      s._isPlay = !1, s._touched = !1, s._playSeq = 0, s._listener = [], s._isSuspend = !1, s._isPlayWhenLeave = !1, s._isPausePlaying = !1, s._volume = null != (r = t.volume) ? r : 0.5, s.fade = null != (i = t.fade) && i, s.fadeDuration = null != (o = t.fadeDuration) ? o : 1e3;
      var u = !0 === t.usingWebAudio && !!lt;
      s.usingWebAudio = u;
      var l = {
        src: t.src,
        volume: s._volume,
        loop: null != (a = t.loop) && a
      };
      if (s._player = u ? new lC(l) : new lj(l), s._player.onEnded(function () {
        s._updatePlayStatus();
      }), t.autoPlay) {
        s._player.loaded().then(function () {
          s.play(), setTimeout(function () {
            return s._updatePlayStatus();
          }, 0);
        });
        var c = function () {
          s.play(), null == window || window.removeEventListener("click", c), null == window || window.removeEventListener("touchstart", c);
        };
        null == window || window.addEventListener("click", c), null == window || window.addEventListener("touchstart", c);
      }
      if (t.suspendWhenHidden && document.addEventListener("visibilitychange", function () {
        document.hidden ? s.exit() : s.enter();
      }), t.suspendWhenHiddenInSkland) {
        if (!(0, mediaUtils.yV)().isApp) return s;
        lO("pageDidAppear", s.enter.bind(s)), lO("appWillEnterForeground", s.enter.bind(s)), lO("pageDidDisappear", s.exit.bind(s)), lO("appDidEnterBackground", s.exit.bind(s));
      }
      return n = function (e) {
        var t,
          n = null == (t = null == e ? void 0 : e.detail) ? void 0 : t.type;
        "PAUSE" === n ? s.pause() : "RESUME" === n && s.resume();
      }, window.addEventListener("HG_MEDIA_BGM_EVENT", n), s;
    }
    return lP(t, e), t.prototype.enter = function () {
      !1 !== this._isSuspend && (this._isSuspend = !1, this._isPlayWhenLeave && this.resume());
    }, t.prototype.exit = function () {
      if (!this._isSuspend) if (this._isSuspend = !0, this.isPlaying) {
        this._isPlayWhenLeave = !0;
        var e = this.fade;
        this.fade = !1, this.pause(), this.fade = e;
      } else this._isPlayWhenLeave = !1;
    }, Object.defineProperty(t.prototype, "audioElem", {
      get: function () {
        return this._player instanceof lj ? this._player.audioElem : null;
      },
      enumerable: !1,
      configurable: !0
    }), t.prototype.enable = function () {
      this.isEnable = !0, this._isPausePlaying ? (this.resume(), this._isPausePlaying = !1) : this.play();
    }, t.prototype.disable = function () {
      this.isEnable = !1, this._isPlay && (this._isPausePlaying = !0), this.pause();
    }, Object.defineProperty(t.prototype, "isPlaying", {
      get: function () {
        return this._isPlay;
      },
      enumerable: !1,
      configurable: !0
    }), t.prototype.play = function () {
      return lk(this, void 0, void 0, function () {
        var e;
        return lA(this, function (t) {
          switch (t.label) {
            case 0:
              if (!1 === this.isEnable || this._isPlay && this._player.isActuallyPlaying()) return [2];
              if (e = ++this._playSeq, this._isPlay = !0, this._touched = !0, !this.fade) return [3, 2];
              return [4, this._player.fadeIn({
                targetVolume: this._volume,
                duration: this.fadeDuration
              })];
            case 1:
              return t.sent(), [3, 4];
            case 2:
              return [4, this._player.play()];
            case 3:
              t.sent(), t.label = 4;
            case 4:
              if (e !== this._playSeq) return [2];
              return this._updatePlayStatus(), [2];
          }
        });
      });
    }, t.prototype.pause = function () {
      return lk(this, void 0, void 0, function () {
        return lA(this, function (e) {
          switch (e.label) {
            case 0:
              if (!1 === this._isPlay) return [2];
              if (this._isPlay = !1, !this.fade) return [3, 2];
              return [4, this._player.fadeOut({
                duration: this.fadeDuration
              })];
            case 1:
              return e.sent(), [3, 3];
            case 2:
              this._player.pause(), e.label = 3;
            case 3:
              return this._updatePlayStatus(), [2];
          }
        });
      });
    }, t.prototype.resume = function () {
      return lk(this, void 0, void 0, function () {
        return lA(this, function (e) {
          switch (e.label) {
            case 0:
              if (!1 === this._touched) return [2];
              return [4, this.play()];
            case 1:
              return e.sent(), [2];
          }
        });
      });
    }, t.prototype.toggle = function () {
      return lk(this, void 0, void 0, function () {
        return lA(this, function (e) {
          switch (e.label) {
            case 0:
              if (!this._isPlay) return [3, 2];
              return [4, this.pause()];
            case 1:
              return e.sent(), [3, 4];
            case 2:
              return [4, this.play()];
            case 3:
              e.sent(), e.label = 4;
            case 4:
              return [2];
          }
        });
      });
    }, t.prototype.reset = function () {
      return lk(this, void 0, void 0, function () {
        return lA(this, function (e) {
          switch (e.label) {
            case 0:
              return [4, this.pause()];
            case 1:
              return e.sent(), this._player.resetPosition(), [2];
          }
        });
      });
    }, Object.defineProperty(t.prototype, "volume", {
      get: function () {
        return this._volume;
      },
      set: function (e) {
        var t = Math.max(0, Math.min(e, 1));
        this._volume = t, this._player.setVolume(t);
      },
      enumerable: !1,
      configurable: !0
    }), t.prototype._updatePlayStatus = function () {
      var e = this._player.isActuallyPlaying();
      this._isPlay = e, this._listener.forEach(function (t) {
        return t(e);
      });
    }, t.prototype.onPlayStatusChange = function (e) {
      var t = this;
      return this._listener.push(e), function () {
        t._listener = t._listener.filter(function (t) {
          return t !== e;
        });
      };
    }, t;
  }(u7),
  lR = function () {
    return (lR = Object.assign || function (e) {
      for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e;
    }).apply(this, arguments);
  },
  lM = function (e, t, n, r) {
    return new (n || (n = Promise))(function (i, o) {
      function a(e) {
        try {
          u(r.next(e));
        } catch (e) {
          o(e);
        }
      }
      function s(e) {
        try {
          u(r.throw(e));
        } catch (e) {
          o(e);
        }
      }
      function u(e) {
        var t;
        e.done ? i(e.value) : ((t = e.value) instanceof n ? t : new n(function (e) {
          e(t);
        })).then(a, s);
      }
      u((r = r.apply(e, t || [])).next());
    });
  },
  lD = function (e, t) {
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
        ops: []
      };
    return o = {
      next: s(0),
      throw: s(1),
      return: s(2)
    }, "function" == typeof Symbol && (o[Symbol.iterator] = function () {
      return this;
    }), o;
    function s(s) {
      return function (u) {
        var l = [s, u];
        if (n) throw TypeError("Generator is already executing.");
        for (; o && (o = 0, l[0] && (a = 0)), a;) try {
          if (n = 1, r && (i = 2 & l[0] ? r.return : l[0] ? r.throw || ((i = r.return) && i.call(r), 0) : r.next) && !(i = i.call(r, l[1])).done) return i;
          switch (r = 0, i && (l = [2 & l[0], i.value]), l[0]) {
            case 0:
            case 1:
              i = l;
              break;
            case 4:
              return a.label++, {
                value: l[1],
                done: !1
              };
            case 5:
              a.label++, r = l[1], l = [0];
              continue;
            case 7:
              l = a.ops.pop(), a.trys.pop();
              continue;
            default:
              if (!(i = (i = a.trys).length > 0 && i[i.length - 1]) && (6 === l[0] || 2 === l[0])) {
                a = 0;
                continue;
              }
              if (3 === l[0] && (!i || l[1] > i[0] && l[1] < i[3])) {
                a.label = l[1];
                break;
              }
              if (6 === l[0] && a.label < i[1]) {
                a.label = i[1], i = l;
                break;
              }
              if (i && a.label < i[2]) {
                a.label = i[2], a.ops.push(l);
                break;
              }
              i[2] && a.ops.pop(), a.trys.pop();
              continue;
          }
          l = t.call(e, a);
        } catch (e) {
          l = [6, e], r = 0;
        } finally {
          n = i = 0;
        }
        if (5 & l[0]) throw l[1];
        return {
          value: l[0] ? l[1] : void 0,
          done: !0
        };
      };
    }
  },
  lN = function () {
    function e(e) {
      var t = this;
      this.playbackRate = 1, this.buffer = null, this.source = null, this._isPlay = !1, this._isEnded = !1, this.startTime = 0, this.offset = 0, this.url = e, this.audioCtx = new lt();
      var n = ln(this.audioCtx, this.url).then(function (e) {
        t.buffer = e;
      });
      this._loadingPromise = n;
    }
    return e.prototype.loaded = function () {
      return lM(this, void 0, void 0, function () {
        return lD(this, function (e) {
          return [2, this._loadingPromise];
        });
      });
    }, e.prototype.isPlaying = function () {
      return this._isPlay;
    }, e.prototype.play = function (e) {
      return void 0 === e && (e = {}), lM(this, void 0, void 0, function () {
        var t,
          n,
          r,
          i,
          o = this;
        return lD(this, function (a) {
          if (this._isPlay || !this.buffer) return [2];
          t = this.audioCtx.createBufferSource(), this.source = t, t.buffer = this.buffer, n = [], void 0 !== e.volume && ((r = this.audioCtx.createGain()).gain.value = e.volume, n.push(r)), n.reduce(function (e, t) {
            return e.connect(t), t;
          }, t).connect(this.audioCtx.destination), i = function () {
            o._isEnded = !0, o._isPlay = !1;
            try {
              t.disconnect();
            } catch (e) {}
            n.forEach(function (e) {
              try {
                e.disconnect();
              } catch (e) {}
            }), e.onFail && e.onFail();
          }, t.onended = function () {
            e.onEnd && e.onEnd(), i();
          };
          try {
            this._startPlay();
          } catch (e) {
            i();
          }
          return [2];
        });
      });
    }, e.prototype._startPlay = function () {
      this.source && (this._isEnded = !1, this._isPlay = !0, this.startTime = this.audioCtx.currentTime, this.source.start(0, this.offset));
    }, e.prototype._pausePlay = function () {
      if (this.source) {
        try {
          this.source.onended = null, this.source.stop(0);
        } catch (e) {}
        try {
          this.source.disconnect();
        } catch (e) {}
        this.source = null, this._isPlay = !1;
      }
    }, e.prototype.pause = function () {
      return lM(this, void 0, void 0, function () {
        var e, t;
        return lD(this, function (n) {
          return this._isPlay && this.source && (e = (this.audioCtx.currentTime - this.startTime) * this.playbackRate, this.offset += e, (t = this.getDuration()) > 0 && this.offset > t && (this.offset = t), this._pausePlay()), [2];
        });
      });
    }, e.prototype.seek = function (e, t) {
      return lM(this, void 0, void 0, function () {
        var n;
        return lD(this, function (r) {
          switch (r.label) {
            case 0:
              if (!this.buffer) return [2];
              if (n = Math.max(0, Math.min(e, this.getDuration())), this._isPlay && this.source && this._pausePlay(), this.offset = n, this.startTime = 0, !t) return [3, 2];
              return [4, this.play()];
            case 1:
              r.sent(), r.label = 2;
            case 2:
              return [2];
          }
        });
      });
    }, e.prototype.getDuration = function () {
      return this.buffer ? this.buffer.duration : 0;
    }, e.prototype.getCurrentTime = function () {
      if (!this.buffer) return 0;
      if (this._isEnded) return this.getDuration();
      if (!this._isPlay) return Math.min(this.offset, this.getDuration());
      var e = (this.audioCtx.currentTime - this.startTime) * this.playbackRate;
      return Math.min(this.offset + e, this.buffer.duration);
    }, e.prototype.getProgress = function () {
      return {
        isPlaying: this._isPlay,
        isEnded: this._isEnded,
        current: this.getCurrentTime(),
        duration: this.getDuration()
      };
    }, e;
  }(),
  lI = function () {
    function e(e) {
      this._isPlay = !1, this.audio = new Audio(e);
    }
    return e.prototype.loaded = function () {
      return lM(this, void 0, void 0, function () {
        var e = this;
        return lD(this, function (t) {
          return [2, new Promise(function (t) {
            e.audio.oncanplay = function () {
              t();
            };
          })];
        });
      });
    }, e.prototype.isPlaying = function () {
      return this._isPlay;
    }, e.prototype.play = function (e) {
      return void 0 === e && (e = {}), lM(this, void 0, void 0, function () {
        var t = this;
        return lD(this, function (n) {
          return this._isPlay || (void 0 !== e.volume && (this.audio.volume = e.volume), this._isPlay = !0, this.audio.onended = function () {
            t._isPlay = !1, e.onEnd && e.onEnd();
          }, playAudio(this.audio, function () {
            t._isPlay = !1, e.onFail && e.onFail();
          })), [2];
        });
      });
    }, e.prototype.pause = function () {
      return lM(this, void 0, void 0, function () {
        return lD(this, function (e) {
          return this._isPlay && (this.audio.pause(), this._isPlay = !1), [2];
        });
      });
    }, e.prototype.seek = function (e, t) {
      return lM(this, void 0, void 0, function () {
        return lD(this, function (n) {
          return this.pause(), this.audio.currentTime = e, t && this.play(), [2];
        });
      });
    }, e.prototype.getProgress = function () {
      return {
        isPlaying: this._isPlay,
        isEnded: this.audio.ended,
        current: this.audio.currentTime,
        duration: this.audio.duration
      };
    }, e;
  }();
function lF(e) {
  this._listener = [], this.progressTimer = null;
  var t = !1 !== e.usingWebAudio && !!window.AudioContext;
  this.usingWebAudio = t, this.player = t ? new lN(e.src) : new lI(e.src);
}
function lL(e) {
  this._freeCallback = [], this.video = e.videoElem, this.src = e.src;
}
function recoverTrack(e) {
  let {
    error: error
  } = e;
  return !!error && (resetAudio(e, 2 === error.code ? e.currentTime : 0), !0);
}
function resetAudio(e, t) {
  if (e.load(), t > 0 && Number.isFinite(t)) try {
    e.currentTime = t;
  } catch (e) {}
}
function defineAudioField(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e;
}
lF.prototype.loaded = function () {
  return this.player.loaded();
}, Object.defineProperty(lF.prototype, "isPlaying", {
  get: function () {
    return this.player.isPlaying();
  },
  enumerable: !1,
  configurable: !0
}), lF.prototype.play = function (e) {
  var t = this;
  void 0 === e && (e = {}), this.progressTimer = setInterval(function () {
    t._notifyProgress();
  }, 20), this.player.play(lR(lR({}, e), {
    onEnd: function () {
      t.progressTimer && clearInterval(t.progressTimer), t._notifyProgress();
    },
    onFail: function () {
      t.progressTimer && clearInterval(t.progressTimer), t._notifyProgress();
    }
  }));
}, lF.prototype.pause = function () {
  this.player.pause(), this.progressTimer && clearInterval(this.progressTimer), this._notifyProgress();
}, lF.prototype.seek = function (e, t) {
  void 0 === t && (t = !1), this.player.seek(e, t);
}, lF.prototype.getProgress = function () {
  return this.player.getProgress();
}, lF.prototype._notifyProgress = function () {
  var e = this;
  0 !== this._listener.length && this._listener.forEach(function (t) {
    return t(e.getProgress());
  });
}, lF.prototype.onProgressChange = function (e) {
  var t = this;
  return this._listener.push(e), function () {
    t._listener = t._listener.filter(function (t) {
      return t !== e;
    });
  };
}, Object.defineProperty(lL.prototype, "videoElem", {
  get: function () {
    return this.video;
  },
  enumerable: !1,
  configurable: !0
}), lL.prototype._play = function () {
  var e = this.video;
  e.src = this.src, e.addEventListener("loadedmetadata", function () {
    e.play().catch(lp);
  });
}, lL.prototype._playByHls = function () {
  var e,
    t = this,
    n = this.src,
    r = this.video;
  loadModule.e("930").then(loadModule.bind(loadModule, 5049)).then(function (i) {
    var o = i.default;
    o.isSupported() && ((e = new o()).loadSource(n), e.attachMedia(r), e.on(o.Events.MEDIA_ATTACHED, function () {
      r.play().catch(lp);
    }), t._freeCallback.push(function () {
      e.destroy();
    }));
  });
}, lL.prototype.play = function () {
  var e = this.src,
    t = this.video;
  e.endsWith("mp4") && this._play(), e.endsWith("m3u8") && (t.canPlayType("application/vnd.apple.mpegurl") ? this._play() : this._playByHls());
}, lL.prototype.pause = function () {
  this.video.pause();
}, lL.prototype.destroy = function () {
  this._freeCallback.forEach(function (e) {
    return e();
  }), this._freeCallback = [];
};

export { AudioEngine, asyncHelpers, audioEvents, connectAudio, defineAudioField, devicePlatform, mediaUtils, recoverTrack, resetAudio, resumeAudio, soundEngine };
