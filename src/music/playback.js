function lr(e, t) {
  try {
    var n = e.play();
    void 0 !== n && n.catch(t);
  } catch (e) {
    t(e);
  }
}
function li(e) {
  return e * e;
}
function lo(e) {
  return 1 - Math.pow(1 - e, 2);
}
var la = (function () {
    function e() {
      ((this.timer = null), (this.isEasing = !1));
    }
    return (
      (e.prototype.fadeIn = function (e) {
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
          ease: li,
          onStart: function () {
            ((t.isEasing = !0), null == o || o());
          },
          onUpdate: function (e) {
            n.volume = e;
          },
          onEnd: function () {
            ((n.volume = r), (t.isEasing = !1));
          },
        });
      }),
      (e.prototype.fadeOut = function (e) {
        var t = this;
        this.isEasing && this.timer && clearInterval(this.timer);
        var n = e.audio,
          r = e.duration,
          i = e.onEnd;
        return this.easing({
          startValue: n.volume,
          endValue: 0,
          duration: r,
          ease: lo,
          onStart: function () {
            t.isEasing = !0;
          },
          onUpdate: function (e) {
            n.volume = e;
          },
          onEnd: function () {
            ((n.volume = 0), (t.isEasing = !1), null == i || i());
          },
        });
      }),
      (e.prototype.easing = function (e) {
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
          (null == a || a(),
            (t.timer = setInterval(function () {
              c >= l
                ? (t.timer && clearInterval(t.timer), null == u || u(), e())
                : (s(n + (r - n) * o(c / l)), (c = Date.now() - i));
            }, 10)));
        });
      }),
      e
    );
  })(),
  ls =
    ((q = function (e, t) {
      return (q =
        Object.setPrototypeOf ||
        ({
          __proto__: [],
        } instanceof Array &&
          function (e, t) {
            e.__proto__ = t;
          }) ||
        function (e, t) {
          for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
        })(e, t);
    }),
    function (e, t) {
      if ("function" != typeof t && null !== t)
        throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
      function n() {
        this.constructor = e;
      }
      (q(e, t), (e.prototype = null === t ? Object.create(t) : ((n.prototype = t.prototype), new n())));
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
  ll = function (e) {
    var t = "function" == typeof Symbol && Symbol.iterator,
      n = t && e[t],
      r = 0;
    if (n) return n.call(e);
    if (e && "number" == typeof e.length)
      return {
        next: function () {
          return (
            e && r >= e.length && (e = void 0),
            {
              value: e && e[r++],
              done: !e,
            }
          );
        },
      };
    throw TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.");
  },
  lc = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA",
  lf = (function () {
    function e(e) {
      ((this._pool = []), (this._allBulletReady = !1));
      for (var t = e.poolSize, n = void 0 === t ? 10 : t, r = 0; r < n; r++) {
        var i = document.createElement("audio");
        (i.setAttribute("src", lc), i.load(), this._pool.push(i));
      }
    }
    return (
      (e.prototype._loadAllBullet = function () {
        var e, t;
        if (!this._allBulletReady) {
          try {
            for (var n = ll(this._pool), r = n.next(); !r.done; r = n.next()) {
              var i = r.value;
              lr(i, function (e) {
                return console.warn(e);
              });
            }
          } catch (t) {
            e = {
              error: t,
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
      }),
      (e.prototype.play = function (e, t) {
        var n = this,
          r = this._pool.pop();
        r &&
          ((r.volume = (t || {}).volume),
          r.setAttribute("src", e),
          r.load(),
          (r.onended = function () {
            (r.setAttribute("src", lc), r.load(), n._pool.push(r));
          }),
          lr(r, function (e) {
            (console.warn(e), n._pool.push(r));
          }),
          this._loadAllBullet());
      }),
      e
    );
  })(),
  ld = (function () {
    function e() {
      ((this.bufferCache = new Map()), (this.audioCtx = new lt()));
    }
    return (
      (e.prototype.loadAudioBuffer = function (e) {
        var t = this,
          n = this.bufferCache.get(e);
        if (n) return n;
        var r = ln(this.audioCtx, e);
        return (
          this.bufferCache.set(e, r),
          r.catch(function () {
            return t.bufferCache.delete(e);
          }),
          r
        );
      }),
      (e.prototype.play = function (e, t) {
        var n, r, i, o;
        return (
          (n = this),
          (r = void 0),
          (i = void 0),
          (o = function () {
            var n, r, i, o, a;
            return lu(this, function (s) {
              switch (s.label) {
                case 0:
                  return [4, this.loadAudioBuffer(e)];
                case 1:
                  ((n = s.sent()),
                    ((r = this.audioCtx.createBufferSource()).buffer = n),
                    (i = []),
                    void 0 !== t.volume &&
                      (((o = this.audioCtx.createGain()).gain.value = t.volume), i.push(o)),
                    i
                      .reduce(function (e, t) {
                        return (e.connect(t), t);
                      }, r)
                      .connect(this.audioCtx.destination),
                    (a = function () {
                      try {
                        r.disconnect();
                      } catch (e) {}
                      i.forEach(function (e) {
                        try {
                          e.disconnect();
                        } catch (e) {}
                      });
                    }),
                    (r.onended = function () {
                      a();
                    }));
                  try {
                    r.start();
                  } catch (e) {
                    throw (a(), e);
                  }
                  return [2];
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
      }),
      e
    );
  })();
function lh(e) {
  var t,
    n,
    r = u7.call(this) || this;
  ((r._defaultVolume = null != (t = e.volume) ? t : 0.5),
    (r._effectsDict = null != (n = e.effectsDict) ? n : {}));
  var i = !1 !== e.usingWebAudio && !!window.AudioContext;
  return (
    (r.usingWebAudio = i),
    (r._player = i
      ? new ld()
      : new lf({
          poolSize: e.poolSize,
        })),
    r
  );
}
(ls(lh, u7),
  (lh.prototype.enable = function () {
    this.isEnable = !0;
  }),
  (lh.prototype.disable = function () {
    this.isEnable = !1;
  }),
  (lh.prototype.play = function (e, t) {
    if (!1 !== this.isEnable) {
      var n = this._effectsDict[e] || e;
      if (!n) return void console.warn("[hg/media] sound effect not found");
      var r = {
        volume: (null == t ? void 0 : t.volume) || this._defaultVolume,
      };
      this._player.play(n, r);
    }
  }));
var lp = function () {},
  lg = s(6558),
  lm = s(5565),
  lv = s(5959);
function ly(e) {
  return {
    all: (e = e || new Map()),
    on: function (t, n) {
      var r = e.get(t);
      (r && r.push(n)) || e.set(t, [n]);
    },
    off: function (t, n) {
      var r = e.get(t);
      r && r.splice(r.indexOf(n) >>> 0, 1);
    },
    emit: function (t, n) {
      ((e.get(t) || []).slice().map(function (e) {
        e(n);
      }),
        (e.get("*") || []).slice().map(function (e) {
          e(t, n);
        }));
    },
  };
}
var lb = s(6410),
  lw = !0,
  l_ = new Promise(function (e) {
    setTimeout(function () {
      e(!0);
    }, 1e3);
  }),
  lE = ly(),
  lS = function (e) {
    if (e) {
      var t = e.type;
      lE.emit(t);
    }
  },
  lx = ly(),
  lO = lm.z2
    ? function (e, t) {
        var n = e;
        return (
          "pageDidAppear" === e
            ? (n = "appWillEnterForeground")
            : "pageDidDisappear" === e && (n = "appDidEnterBackground"),
          hostBridge.Bridge.addEventListener(n, t),
          !0
        );
      }
    : lm.lE
      ? function (e, t) {
          return (
            !!lb.A.canIUse("onLifecycle", !0) &&
            (lw && ((lw = !1), lb.A.call("SKPage", "lifeCycle", lS)), lE.on(e, t), !0)
          );
        }
      : function (e, t) {
          return (lb.A.canIUse("onLifecycle", !1), !1);
        };
(lm.z2 || lm.lE, lm.lE, lm.lE, lm.lE);
var lP =
    ((W = function (e, t) {
      return (W =
        Object.setPrototypeOf ||
        ({
          __proto__: [],
        } instanceof Array &&
          function (e, t) {
            e.__proto__ = t;
          }) ||
        function (e, t) {
          for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
        })(e, t);
    }),
    function (e, t) {
      if ("function" != typeof t && null !== t)
        throw TypeError("Class extends value " + String(t) + " is not a constructor or null");
      function n() {
        this.constructor = e;
      }
      (W(e, t), (e.prototype = null === t ? Object.create(t) : ((n.prototype = t.prototype), new n())));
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
        e.done
          ? i(e.value)
          : ((t = e.value) instanceof n
              ? t
              : new n(function (e) {
                  e(t);
                })
            ).then(a, s);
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
  lj = (function () {
    function e(e) {
      var t = this;
      this._endedCallbacks = [];
      var n = document.createElement("audio");
      ((this._audioElem = n),
        (n.src = e.src),
        (n.crossOrigin = "anonymous"),
        (n.volume = e.volume),
        (n.loop = e.loop),
        n.load(),
        (this._fadeUtil = new la()),
        n.addEventListener("ended", function () {
          t._endedCallbacks.forEach(function (e) {
            return e();
          });
        }));
    }
    return (
      Object.defineProperty(e.prototype, "audioElem", {
        get: function () {
          return this._audioElem;
        },
        enumerable: !1,
        configurable: !0,
      }),
      (e.prototype.loaded = function () {
        return Promise.resolve();
      }),
      (e.prototype.play = function () {
        lr(this._audioElem, function (e) {
          console.warn(e);
        });
      }),
      (e.prototype.pause = function () {
        this._audioElem.pause();
      }),
      (e.prototype.resetPosition = function () {
        this._audioElem.currentTime = 0;
      }),
      (e.prototype.setVolume = function (e) {
        this._audioElem.volume = e;
      }),
      (e.prototype.fadeIn = function (e) {
        return lk(this, void 0, void 0, function () {
          var t = this;
          return lA(this, function (n) {
            switch (n.label) {
              case 0:
                return [
                  4,
                  this._fadeUtil.fadeIn({
                    audio: this._audioElem,
                    targetVolume: e.targetVolume,
                    duration: e.duration,
                    onStart: function () {
                      return t.play();
                    },
                  }),
                ];
              case 1:
                return (n.sent(), [2]);
            }
          });
        });
      }),
      (e.prototype.fadeOut = function (e) {
        return lk(this, void 0, void 0, function () {
          var t = this;
          return lA(this, function (n) {
            switch (n.label) {
              case 0:
                return [
                  4,
                  this._fadeUtil.fadeOut({
                    audio: this._audioElem,
                    duration: e.duration,
                    onEnd: function () {
                      return t.pause();
                    },
                  }),
                ];
              case 1:
                return (n.sent(), [2]);
            }
          });
        });
      }),
      (e.prototype.isActuallyPlaying = function () {
        return !this._audioElem.paused;
      }),
      (e.prototype.onEnded = function (e) {
        this._endedCallbacks.push(e);
      }),
      e
    );
  })(),
  lC = (function () {
    function e(e) {
      var t = this;
      ((this.source = null),
        (this.buffer = null),
        (this._startContextTime = 0),
        (this._offset = 0),
        (this._isSourcePlaying = !1),
        (this._playGeneration = 0),
        (this._endedCallbacks = []),
        (this.audioCtx = new lt()),
        (this.gainNode = this.audioCtx.createGain()),
        this.gainNode.connect(this.audioCtx.destination),
        (this._volume = e.volume),
        (this.gainNode.gain.value = e.volume),
        (this._loop = e.loop),
        (this._loadingPromise = ln(this.audioCtx, e.src)
          .then(function (e) {
            t.buffer = e;
          })
          .catch(function (e) {
            console.warn("[hg/media] Music(WebAudio): failed to load audio", e);
          })));
    }
    return (
      (e.prototype.loaded = function () {
        return this._loadingPromise;
      }),
      (e.prototype._createSource = function () {
        var e = this;
        if (!this.buffer) return null;
        var t = this.audioCtx.createBufferSource();
        return (
          (t.buffer = this.buffer),
          (t.loop = this._loop),
          t.connect(this.gainNode),
          (t.onended = function () {
            e.source === t &&
              ((e._offset = 0),
              (e._isSourcePlaying = !1),
              (e.source = null),
              e._endedCallbacks.forEach(function (e) {
                return e();
              }));
          }),
          t
        );
      }),
      (e.prototype._tryResume = function () {
        return lk(this, void 0, void 0, function () {
          var e;
          return lA(this, function (t) {
            switch (t.label) {
              case 0:
                if ("running" === this.audioCtx.state) return [2, !0];
                if ("closed" === this.audioCtx.state) return [2, !1];
                t.label = 1;
              case 1:
                if ((t.trys.push([1, 4, , 5]), void 0 === (e = this.audioCtx.resume()))) return [3, 3];
                return [4, e];
              case 2:
                (t.sent(), (t.label = 3));
              case 3:
                return [2, "running" === this.audioCtx.state];
              case 4:
                return (t.sent(), [2, !1]);
              case 5:
                return [2];
            }
          });
        });
      }),
      (e.prototype._startSource = function (e) {
        if ("running" === this.audioCtx.state) {
          var t = this._createSource();
          if (t) {
            ((this.source = t), (this._startContextTime = this.audioCtx.currentTime), (this._offset = e));
            try {
              (t.start(0, e), (this._isSourcePlaying = !0));
            } catch (e) {
              ((this.source = null), (this._isSourcePlaying = !1));
              try {
                t.disconnect();
              } catch (e) {}
            }
          }
        }
      }),
      (e.prototype._stopSource = function () {
        if (this.source) {
          var e = this.audioCtx.currentTime - this._startContextTime,
            t = this._offset + e;
          (this.buffer && this._loop && (t %= this.buffer.duration), (this._offset = t));
          try {
            ((this.source.onended = null), this.source.stop());
          } catch (e) {}
          try {
            this.source.disconnect();
          } catch (e) {}
          ((this.source = null), (this._isSourcePlaying = !1));
        }
      }),
      (e.prototype.play = function () {
        return lk(this, void 0, void 0, function () {
          var e, t;
          return lA(this, function (n) {
            switch (n.label) {
              case 0:
                if (!this.buffer || (this._isSourcePlaying && "running" === this.audioCtx.state)) return [2];
                return ((e = ++this._playGeneration), [4, this._tryResume()]);
              case 1:
                if (((t = n.sent()), e !== this._playGeneration || !t || this._isSourcePlaying)) return [2];
                return (
                  this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime),
                  this.gainNode.gain.setValueAtTime(this._volume, this.audioCtx.currentTime),
                  this._startSource(this._offset),
                  [2]
                );
            }
          });
        });
      }),
      (e.prototype.pause = function () {
        (this._playGeneration++,
          this._isSourcePlaying &&
            (this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime), this._stopSource()));
      }),
      (e.prototype.resetPosition = function () {
        this._offset = 0;
      }),
      (e.prototype.setVolume = function (e) {
        ((this._volume = e),
          this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime),
          this.gainNode.gain.setValueAtTime(e, this.audioCtx.currentTime));
      }),
      (e.prototype.fadeIn = function (e) {
        return lk(this, void 0, void 0, function () {
          var t, n, r, i, o, a;
          return lA(this, function (s) {
            switch (s.label) {
              case 0:
                return (
                  (t = e.targetVolume),
                  (n = e.duration),
                  (r = ++this._playGeneration),
                  [4, this._tryResume()]
                );
              case 1:
                if (
                  ((i = s.sent()),
                  r !== this._playGeneration ||
                    !i ||
                    ((o = this._isSourcePlaying ? this.gainNode.gain.value : 0),
                    this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime),
                    this.gainNode.gain.setValueAtTime(o, this.audioCtx.currentTime),
                    this._isSourcePlaying || this._startSource(this._offset),
                    !this._isSourcePlaying))
                )
                  return [2];
                return (
                  (a = (n / 1e3) * Math.abs(t - o)),
                  this.gainNode.gain.linearRampToValueAtTime(t, this.audioCtx.currentTime + a),
                  [2]
                );
            }
          });
        });
      }),
      (e.prototype.fadeOut = function (e) {
        return lk(this, void 0, void 0, function () {
          var t, n, r, i;
          return lA(this, function (o) {
            switch (o.label) {
              case 0:
                return (
                  (t = e.duration),
                  (n = ++this._playGeneration),
                  (i = (t / 1e3) * (r = this.gainNode.gain.value)),
                  this.gainNode.gain.cancelScheduledValues(this.audioCtx.currentTime),
                  this.gainNode.gain.setValueAtTime(r, this.audioCtx.currentTime),
                  this.gainNode.gain.linearRampToValueAtTime(0, this.audioCtx.currentTime + i),
                  [
                    4,
                    new Promise(function (e) {
                      return setTimeout(e, 1e3 * i);
                    }),
                  ]
                );
              case 1:
                if ((o.sent(), n !== this._playGeneration)) return [2];
                return (this._stopSource(), [2]);
            }
          });
        });
      }),
      (e.prototype.isActuallyPlaying = function () {
        return this._isSourcePlaying && "running" === this.audioCtx.state;
      }),
      (e.prototype.onEnded = function (e) {
        this._endedCallbacks.push(e);
      }),
      e
    );
  })(),
  lT = (function (e) {
    function t(t) {
      var n,
        r,
        i,
        o,
        a,
        s = e.call(this) || this;
      ((s._isPlay = !1),
        (s._touched = !1),
        (s._playSeq = 0),
        (s._listener = []),
        (s._isSuspend = !1),
        (s._isPlayWhenLeave = !1),
        (s._isPausePlaying = !1),
        (s._volume = null != (r = t.volume) ? r : 0.5),
        (s.fade = null != (i = t.fade) && i),
        (s.fadeDuration = null != (o = t.fadeDuration) ? o : 1e3));
      var u = !0 === t.usingWebAudio && !!lt;
      s.usingWebAudio = u;
      var l = {
        src: t.src,
        volume: s._volume,
        loop: null != (a = t.loop) && a,
      };
      if (
        ((s._player = u ? new lC(l) : new lj(l)),
        s._player.onEnded(function () {
          s._updatePlayStatus();
        }),
        t.autoPlay)
      ) {
        s._player.loaded().then(function () {
          (s.play(),
            setTimeout(function () {
              return s._updatePlayStatus();
            }, 0));
        });
        var c = function () {
          (s.play(),
            null == window || window.removeEventListener("click", c),
            null == window || window.removeEventListener("touchstart", c));
        };
        (null == window || window.addEventListener("click", c),
          null == window || window.addEventListener("touchstart", c));
      }
      if (
        (t.suspendWhenHidden &&
          document.addEventListener("visibilitychange", function () {
            document.hidden ? s.exit() : s.enter();
          }),
        t.suspendWhenHiddenInSkland)
      ) {
        if (!(0, lg.yV)().isApp) return s;
        (lO("pageDidAppear", s.enter.bind(s)),
          lO("appWillEnterForeground", s.enter.bind(s)),
          lO("pageDidDisappear", s.exit.bind(s)),
          lO("appDidEnterBackground", s.exit.bind(s)));
      }
      return (
        (n = function (e) {
          var t,
            n = null == (t = null == e ? void 0 : e.detail) ? void 0 : t.type;
          "PAUSE" === n ? s.pause() : "RESUME" === n && s.resume();
        }),
        window.addEventListener("HG_MEDIA_BGM_EVENT", n),
        s
      );
    }
    return (
      lP(t, e),
      (t.prototype.enter = function () {
        !1 !== this._isSuspend && ((this._isSuspend = !1), this._isPlayWhenLeave && this.resume());
      }),
      (t.prototype.exit = function () {
        if (!this._isSuspend)
          if (((this._isSuspend = !0), this.isPlaying)) {
            this._isPlayWhenLeave = !0;
            var e = this.fade;
            ((this.fade = !1), this.pause(), (this.fade = e));
          } else this._isPlayWhenLeave = !1;
      }),
      Object.defineProperty(t.prototype, "audioElem", {
        get: function () {
          return this._player instanceof lj ? this._player.audioElem : null;
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.enable = function () {
        ((this.isEnable = !0),
          this._isPausePlaying ? (this.resume(), (this._isPausePlaying = !1)) : this.play());
      }),
      (t.prototype.disable = function () {
        ((this.isEnable = !1), this._isPlay && (this._isPausePlaying = !0), this.pause());
      }),
      Object.defineProperty(t.prototype, "isPlaying", {
        get: function () {
          return this._isPlay;
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype.play = function () {
        return lk(this, void 0, void 0, function () {
          var e;
          return lA(this, function (t) {
            switch (t.label) {
              case 0:
                if (!1 === this.isEnable || (this._isPlay && this._player.isActuallyPlaying())) return [2];
                if (((e = ++this._playSeq), (this._isPlay = !0), (this._touched = !0), !this.fade))
                  return [3, 2];
                return [
                  4,
                  this._player.fadeIn({
                    targetVolume: this._volume,
                    duration: this.fadeDuration,
                  }),
                ];
              case 1:
                return (t.sent(), [3, 4]);
              case 2:
                return [4, this._player.play()];
              case 3:
                (t.sent(), (t.label = 4));
              case 4:
                if (e !== this._playSeq) return [2];
                return (this._updatePlayStatus(), [2]);
            }
          });
        });
      }),
      (t.prototype.pause = function () {
        return lk(this, void 0, void 0, function () {
          return lA(this, function (e) {
            switch (e.label) {
              case 0:
                if (!1 === this._isPlay) return [2];
                if (((this._isPlay = !1), !this.fade)) return [3, 2];
                return [
                  4,
                  this._player.fadeOut({
                    duration: this.fadeDuration,
                  }),
                ];
              case 1:
                return (e.sent(), [3, 3]);
              case 2:
                (this._player.pause(), (e.label = 3));
              case 3:
                return (this._updatePlayStatus(), [2]);
            }
          });
        });
      }),
      (t.prototype.resume = function () {
        return lk(this, void 0, void 0, function () {
          return lA(this, function (e) {
            switch (e.label) {
              case 0:
                if (!1 === this._touched) return [2];
                return [4, this.play()];
              case 1:
                return (e.sent(), [2]);
            }
          });
        });
      }),
      (t.prototype.toggle = function () {
        return lk(this, void 0, void 0, function () {
          return lA(this, function (e) {
            switch (e.label) {
              case 0:
                if (!this._isPlay) return [3, 2];
                return [4, this.pause()];
              case 1:
                return (e.sent(), [3, 4]);
              case 2:
                return [4, this.play()];
              case 3:
                (e.sent(), (e.label = 4));
              case 4:
                return [2];
            }
          });
        });
      }),
      (t.prototype.reset = function () {
        return lk(this, void 0, void 0, function () {
          return lA(this, function (e) {
            switch (e.label) {
              case 0:
                return [4, this.pause()];
              case 1:
                return (e.sent(), this._player.resetPosition(), [2]);
            }
          });
        });
      }),
      Object.defineProperty(t.prototype, "volume", {
        get: function () {
          return this._volume;
        },
        set: function (e) {
          var t = Math.max(0, Math.min(e, 1));
          ((this._volume = t), this._player.setVolume(t));
        },
        enumerable: !1,
        configurable: !0,
      }),
      (t.prototype._updatePlayStatus = function () {
        var e = this._player.isActuallyPlaying();
        ((this._isPlay = e),
          this._listener.forEach(function (t) {
            return t(e);
          }));
      }),
      (t.prototype.onPlayStatusChange = function (e) {
        var t = this;
        return (
          this._listener.push(e),
          function () {
            t._listener = t._listener.filter(function (t) {
              return t !== e;
            });
          }
        );
      }),
      t
    );
  })(u7),
  lR = function () {
    return (lR =
      Object.assign ||
      function (e) {
        for (var t, n = 1, r = arguments.length; n < r; n++)
          for (var i in (t = arguments[n])) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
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
        e.done
          ? i(e.value)
          : ((t = e.value) instanceof n
              ? t
              : new n(function (e) {
                  e(t);
                })
            ).then(a, s);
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
  lN = (function () {
    function e(e) {
      var t = this;
      ((this.playbackRate = 1),
        (this.buffer = null),
        (this.source = null),
        (this._isPlay = !1),
        (this._isEnded = !1),
        (this.startTime = 0),
        (this.offset = 0),
        (this.url = e),
        (this.audioCtx = new lt()));
      var n = ln(this.audioCtx, this.url).then(function (e) {
        t.buffer = e;
      });
      this._loadingPromise = n;
    }
    return (
      (e.prototype.loaded = function () {
        return lM(this, void 0, void 0, function () {
          return lD(this, function (e) {
            return [2, this._loadingPromise];
          });
        });
      }),
      (e.prototype.isPlaying = function () {
        return this._isPlay;
      }),
      (e.prototype.play = function (e) {
        return (
          void 0 === e && (e = {}),
          lM(this, void 0, void 0, function () {
            var t,
              n,
              r,
              i,
              o = this;
            return lD(this, function (a) {
              if (this._isPlay || !this.buffer) return [2];
              ((t = this.audioCtx.createBufferSource()),
                (this.source = t),
                (t.buffer = this.buffer),
                (n = []),
                void 0 !== e.volume && (((r = this.audioCtx.createGain()).gain.value = e.volume), n.push(r)),
                n
                  .reduce(function (e, t) {
                    return (e.connect(t), t);
                  }, t)
                  .connect(this.audioCtx.destination),
                (i = function () {
                  ((o._isEnded = !0), (o._isPlay = !1));
                  try {
                    t.disconnect();
                  } catch (e) {}
                  (n.forEach(function (e) {
                    try {
                      e.disconnect();
                    } catch (e) {}
                  }),
                    e.onFail && e.onFail());
                }),
                (t.onended = function () {
                  (e.onEnd && e.onEnd(), i());
                }));
              try {
                this._startPlay();
              } catch (e) {
                i();
              }
              return [2];
            });
          })
        );
      }),
      (e.prototype._startPlay = function () {
        this.source &&
          ((this._isEnded = !1),
          (this._isPlay = !0),
          (this.startTime = this.audioCtx.currentTime),
          this.source.start(0, this.offset));
      }),
      (e.prototype._pausePlay = function () {
        if (this.source) {
          try {
            ((this.source.onended = null), this.source.stop(0));
          } catch (e) {}
          try {
            this.source.disconnect();
          } catch (e) {}
          ((this.source = null), (this._isPlay = !1));
        }
      }),
      (e.prototype.pause = function () {
        return lM(this, void 0, void 0, function () {
          var e, t;
          return lD(this, function (n) {
            return (
              this._isPlay &&
                this.source &&
                ((e = (this.audioCtx.currentTime - this.startTime) * this.playbackRate),
                (this.offset += e),
                (t = this.getDuration()) > 0 && this.offset > t && (this.offset = t),
                this._pausePlay()),
              [2]
            );
          });
        });
      }),
      (e.prototype.seek = function (e, t) {
        return lM(this, void 0, void 0, function () {
          var n;
          return lD(this, function (r) {
            switch (r.label) {
              case 0:
                if (!this.buffer) return [2];
                if (
                  ((n = Math.max(0, Math.min(e, this.getDuration()))),
                  this._isPlay && this.source && this._pausePlay(),
                  (this.offset = n),
                  (this.startTime = 0),
                  !t)
                )
                  return [3, 2];
                return [4, this.play()];
              case 1:
                (r.sent(), (r.label = 2));
              case 2:
                return [2];
            }
          });
        });
      }),
      (e.prototype.getDuration = function () {
        return this.buffer ? this.buffer.duration : 0;
      }),
      (e.prototype.getCurrentTime = function () {
        if (!this.buffer) return 0;
        if (this._isEnded) return this.getDuration();
        if (!this._isPlay) return Math.min(this.offset, this.getDuration());
        var e = (this.audioCtx.currentTime - this.startTime) * this.playbackRate;
        return Math.min(this.offset + e, this.buffer.duration);
      }),
      (e.prototype.getProgress = function () {
        return {
          isPlaying: this._isPlay,
          isEnded: this._isEnded,
          current: this.getCurrentTime(),
          duration: this.getDuration(),
        };
      }),
      e
    );
  })(),
  lI = (function () {
    function e(e) {
      ((this._isPlay = !1), (this.audio = new Audio(e)));
    }
    return (
      (e.prototype.loaded = function () {
        return lM(this, void 0, void 0, function () {
          var e = this;
          return lD(this, function (t) {
            return [
              2,
              new Promise(function (t) {
                e.audio.oncanplay = function () {
                  t();
                };
              }),
            ];
          });
        });
      }),
      (e.prototype.isPlaying = function () {
        return this._isPlay;
      }),
      (e.prototype.play = function (e) {
        return (
          void 0 === e && (e = {}),
          lM(this, void 0, void 0, function () {
            var t = this;
            return lD(this, function (n) {
              return (
                this._isPlay ||
                  (void 0 !== e.volume && (this.audio.volume = e.volume),
                  (this._isPlay = !0),
                  (this.audio.onended = function () {
                    ((t._isPlay = !1), e.onEnd && e.onEnd());
                  }),
                  lr(this.audio, function () {
                    ((t._isPlay = !1), e.onFail && e.onFail());
                  })),
                [2]
              );
            });
          })
        );
      }),
      (e.prototype.pause = function () {
        return lM(this, void 0, void 0, function () {
          return lD(this, function (e) {
            return (this._isPlay && (this.audio.pause(), (this._isPlay = !1)), [2]);
          });
        });
      }),
      (e.prototype.seek = function (e, t) {
        return lM(this, void 0, void 0, function () {
          return lD(this, function (n) {
            return (this.pause(), (this.audio.currentTime = e), t && this.play(), [2]);
          });
        });
      }),
      (e.prototype.getProgress = function () {
        return {
          isPlaying: this._isPlay,
          isEnded: this.audio.ended,
          current: this.audio.currentTime,
          duration: this.audio.duration,
        };
      }),
      e
    );
  })();
function lF(e) {
  ((this._listener = []), (this.progressTimer = null));
  var t = !1 !== e.usingWebAudio && !!window.AudioContext;
  ((this.usingWebAudio = t), (this.player = t ? new lN(e.src) : new lI(e.src)));
}
function lL(e) {
  ((this._freeCallback = []), (this.video = e.videoElem), (this.src = e.src));
}
function lB(e) {
  let { error: error } = e;
  return !!error && (lU(e, 2 === error.code ? e.currentTime : 0), !0);
}
function lU(e, t) {
  if ((e.load(), t > 0 && Number.isFinite(t)))
    try {
      e.currentTime = t;
    } catch (e) {}
}
function lq(e, t, n) {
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
((lF.prototype.loaded = function () {
  return this.player.loaded();
}),
  Object.defineProperty(lF.prototype, "isPlaying", {
    get: function () {
      return this.player.isPlaying();
    },
    enumerable: !1,
    configurable: !0,
  }),
  (lF.prototype.play = function (e) {
    var t = this;
    (void 0 === e && (e = {}),
      (this.progressTimer = setInterval(function () {
        t._notifyProgress();
      }, 20)),
      this.player.play(
        lR(lR({}, e), {
          onEnd: function () {
            (t.progressTimer && clearInterval(t.progressTimer), t._notifyProgress());
          },
          onFail: function () {
            (t.progressTimer && clearInterval(t.progressTimer), t._notifyProgress());
          },
        }),
      ));
  }),
  (lF.prototype.pause = function () {
    (this.player.pause(), this.progressTimer && clearInterval(this.progressTimer), this._notifyProgress());
  }),
  (lF.prototype.seek = function (e, t) {
    (void 0 === t && (t = !1), this.player.seek(e, t));
  }),
  (lF.prototype.getProgress = function () {
    return this.player.getProgress();
  }),
  (lF.prototype._notifyProgress = function () {
    var e = this;
    0 !== this._listener.length &&
      this._listener.forEach(function (t) {
        return t(e.getProgress());
      });
  }),
  (lF.prototype.onProgressChange = function (e) {
    var t = this;
    return (
      this._listener.push(e),
      function () {
        t._listener = t._listener.filter(function (t) {
          return t !== e;
        });
      }
    );
  }),
  Object.defineProperty(lL.prototype, "videoElem", {
    get: function () {
      return this.video;
    },
    enumerable: !1,
    configurable: !0,
  }),
  (lL.prototype._play = function () {
    var e = this.video;
    ((e.src = this.src),
      e.addEventListener("loadedmetadata", function () {
        e.play().catch(lp);
      }));
  }),
  (lL.prototype._playByHls = function () {
    var e,
      t = this,
      n = this.src,
      r = this.video;
    s.e("930")
      .then(s.bind(s, 5049))
      .then(function (i) {
        var o = i.default;
        o.isSupported() &&
          ((e = new o()).loadSource(n),
          e.attachMedia(r),
          e.on(o.Events.MEDIA_ATTACHED, function () {
            r.play().catch(lp);
          }),
          t._freeCallback.push(function () {
            e.destroy();
          }));
      });
  }),
  (lL.prototype.play = function () {
    var e = this.src,
      t = this.video;
    (e.endsWith("mp4") && this._play(),
      e.endsWith("m3u8") &&
        (t.canPlayType("application/vnd.apple.mpegurl") ? this._play() : this._playByHls()));
  }),
  (lL.prototype.pause = function () {
    this.video.pause();
  }),
  (lL.prototype.destroy = function () {
    (this._freeCallback.forEach(function (e) {
      return e();
    }),
      (this._freeCallback = []));
  }));
class lW {
  get targetVolume() {
    return this.target;
  }
  async ensureRunning() {
    return !this.disposed;
  }
  setVolume(e) {
    ((this.target = Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1),
      this.disposed || this.fadingOut || (this.cancelRamp(), (this.element.volume = this.target)));
  }
  mute() {
    (this.cancelRamp(), this.disposed || (this.element.volume = 0));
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
    ((this.disposed = !0), this.cancelRamp());
  }
  cancelRamp() {
    var e;
    (null !== this.timer && clearTimeout(this.timer),
      (this.timer = null),
      (this.fadingOut = !1),
      null == (e = this.finishRamp) || e.call(this),
      (this.finishRamp = null));
  }
  constructor(e) {
    (lq(this, "element", void 0),
      lq(this, "target", void 0),
      lq(this, "timer", void 0),
      lq(this, "finishRamp", void 0),
      lq(this, "fadingOut", void 0),
      lq(this, "disposed", void 0),
      (this.element = e),
      (this.timer = null),
      (this.finishRamp = null),
      (this.fadingOut = !1),
      (this.disposed = !1),
      (this.target = e.volume));
  }
}
function lH(e, t, n) {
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
class lV {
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
      return (
        t && n.mute(),
        !!(await n.ensureRunning()) &&
          e === this.generation &&
          ((await this.music.play(), e !== this.generation)
            ? (this.stopElement(), !1)
            : !!this.isPlaying && (t && n.rampTo(n.targetVolume, 1e3), !0))
      );
    });
  }
  pause() {
    return this.hasStarted
      ? this.enqueue(async () => {
          let e = this.gain;
          (this.music.isPlaying && (await e.rampTo(0, 1e3)), await this.music.pause());
        })
      : (this.pauseImmediately(), Promise.resolve());
  }
  pauseImmediately() {
    ((this.generation += 1), this.stopElement());
  }
  setVolume(e) {
    this.gain.setVolume(e);
  }
  dispose() {
    this.gain.dispose();
  }
  async startEntry() {
    let e = ++this.generation;
    (this.recoverFailedLoad(), this.gain.mute());
    let [t] = await Promise.all([this.gain.ensureRunning(), this.music.play()]);
    return e !== this.generation
      ? this.isPlaying
      : t && this.mediaPlaying
        ? ((this.hasStarted = !0), this.gain.rampTo(this.gain.targetVolume, 2e3), !0)
        : (this.stopElement(), !1);
  }
  recoverFailedLoad() {
    let e = this.element;
    (null == e ? void 0 : e.error) && (e.paused || e.pause(), lB(e));
  }
  stopElement() {
    this.music.pause();
    let e = this.element;
    e && !e.paused && e.pause();
  }
  enqueue(e) {
    let t = this.transition.then(e, e);
    return ((this.transition = t), t);
  }
  constructor(e, t, n) {
    (lH(this, "music", void 0),
      lH(this, "element", void 0),
      lH(this, "transition", void 0),
      lH(this, "gain", void 0),
      lH(this, "hasStarted", void 0),
      lH(this, "generation", void 0),
      (this.music = e),
      (this.element = n),
      (this.transition = Promise.resolve()),
      (this.hasStarted = !1),
      (this.generation = 0),
      (this.gain = null != t ? t : new lW(e)));
  }
}
function lz(e, t, n) {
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
class l$ {
  get isPlaying() {
    return !this.audio.paused;
  }
  async play() {
    if (this.disposed) return !1;
    let e = ++this.operationId,
      t = this.audio.paused;
    ((this.pausing = null), t && this.volumeGain.mute());
    try {
      if ((this.gain && !(await this.gain.ensureRunning())) || e !== this.operationId) return !1;
      lB(this.audio);
      let t = this.audio.play();
      if ((t && (await t), e !== this.operationId || this.audio.paused)) return !1;
      return (this.volumeGain.rampTo(this.volumeGain.targetVolume, 1e3), !0);
    } catch (t) {
      return (e !== this.operationId || this.audio.paused || this.audio.pause(), !1);
    }
  }
  pause() {
    if (this.pausing) return this.pausing;
    let e = ++this.operationId;
    if (this.audio.paused) return Promise.resolve();
    let t = this.volumeGain.rampTo(0, 1e3).then(() => {
      (e === this.operationId && this.audio.pause(), this.pausing === t && (this.pausing = null));
    });
    return ((this.pausing = t), t);
  }
  pauseImmediately() {
    !this.disposed &&
      ((this.operationId += 1), (this.pausing = null), this.audio.paused || this.audio.pause());
  }
  setVolume(e) {
    this.volumeGain.setVolume(e);
  }
  dispose() {
    ((this.disposed = !0), (this.operationId += 1), this.audio.pause(), this.volumeGain.dispose());
  }
  constructor(e, t) {
    (lz(this, "audio", void 0),
      lz(this, "gain", void 0),
      lz(this, "operationId", void 0),
      lz(this, "volumeGain", void 0),
      lz(this, "pausing", void 0),
      lz(this, "disposed", void 0),
      (this.audio = e),
      (this.gain = t),
      (this.operationId = 0),
      (this.pausing = null),
      (this.disposed = !1),
      (this.volumeGain = null != t ? t : new lW(e)));
  }
}
let lG = (0, React.createContext)(null);
function lK() {
  let e = (0, React.useContext)(lG);
  if (!e) throw Error("useAudioManager must be used within AudioManagerProvider");
  return e;
}
function lY(e) {
  let { children: children } = e,
    n = om(),
    r = (0, React.useRef)(null),
    i = (0, React.useMemo)(
      () => ({
        openDetail: (e) => {
          var t, n;
          return null != (t = null == (n = r.current) ? void 0 : n.openDetail(e)) ? t : Promise.resolve();
        },
        closeDetail: () => {
          var e, t;
          return null != (e = null == (t = r.current) ? void 0 : t.closeDetail()) ? e : Promise.resolve();
        },
        playPost: (e, t) => {
          var n, i;
          return null != (n = null == (i = r.current) ? void 0 : i.playPost(e, t)) ? n : Promise.resolve(!1);
        },
        pausePost: (e, t) => {
          var n, i;
          return null != (n = null == (i = r.current) ? void 0 : i.pausePost(e, t)) ? n : Promise.resolve();
        },
        releasePost: (e) => {
          var t;
          return null == (t = r.current) ? void 0 : t.releasePostPlayer(e);
        },
      }),
      [],
    );
  return (
    (0, React.useEffect)(() => {
      if (
        !n ||
        !(startupController.isReady() || hostBridge.Bridge.getPlatform() === hostBridge.Platform.Unknown)
      )
        return;
      let e = !1,
        t = null;
      return (
        (!u1 &&
          (u1 = new Promise((e) => {
            let t;
            try {
              (t = document.createElement("audio")).volume = 0.25;
            } catch (t) {
              e(!1);
              return;
            }
            let n = () => 0.001 > Math.abs(t.volume - 0.25);
            n() ? globalThis.setTimeout(() => e(n()), 50) : e(!1);
          })),
        u1).then((n) => {
          var i;
          let o, a, s, u, l, c, f, d, h, p, g, m;
          e ||
            ((a = uX(null != (o = hostBridge.Bridge.getENV().volume) ? o : {})),
            (l = new BackgroundMusic(
              ((i = a.musicVolume),
              (u = (s = new lT({
                src: uz,
                volume: i,
                loop: !0,
                autoPlay: !1,
                fade: !1,
                fadeDuration: 1e3,
                usingWebAudio: !1,
              })).audioElem),
              new lV(s, u ? u8(u, i, n) : null, u)),
              {
                createPostPlayer: (e) => new l$(e, u8(e, a.musicVolume, n)),
              },
            )).syncGameVolumes(a),
            (r.current = l),
            (c = (e) => {
              u3();
              let t = hostBridge.Bridge.getENV().volume,
                n = uX(null != t ? t : {});
              l.syncGameVolumes(n);
            }),
            (f = () => c("focus")),
            (d = () => {
              document.hidden || c("visibility");
            }),
            (h = () => {
              (u3(), l.start());
            }),
            window.addEventListener("pointerdown", h),
            window.addEventListener("touchstart", h, {
              capture: !0,
              passive: !0,
            }),
            window.addEventListener("touchend", h, {
              passive: !0,
            }),
            window.addEventListener("keydown", h),
            window.addEventListener("focus", f),
            document.addEventListener("visibilitychange", d),
            (p = hostBridge.Bridge.addEventListener("pageFocus", () => c("pageFocus"))),
            (g = hostBridge.Bridge.addEventListener("appWillEnterForeground", () => c("foreground"))),
            (m = (0, u$.h)({
              blurDelayMs: hostBridge.Bridge.getPlatform() === hostBridge.Platform.Qt ? u$.q : null,
              onBackground: () => l.suspend(),
              onForeground: () => {
                (u3(), l.resume());
              },
            })),
            h(),
            (t = () => {
              (window.removeEventListener("pointerdown", h),
                window.removeEventListener("touchstart", h, {
                  capture: !0,
                }),
                window.removeEventListener("touchend", h),
                window.removeEventListener("keydown", h),
                window.removeEventListener("focus", f),
                document.removeEventListener("visibilitychange", d),
                p(),
                g(),
                m(),
                (r.current = null),
                l.dispose());
            }));
        }),
        () => {
          ((e = !0), null == t || t());
        }
      );
    }, [n]),
    (0, jsxRuntime.jsx)(lG.Provider, {
      value: i,
      children: children,
    })
  );
}
let lQ = ["play", "pause", "ended", "waiting", "playing", "error", "loadedmetadata", "timeupdate"];
function lX(e, t, n) {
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
class lJ {
  get armed() {
    return null !== this.timer;
  }
  arm() {
    null === this.timer &&
      (this.timer = setTimeout(() => {
        ((this.timer = null), this.onTimeout());
      }, this.timeoutMs));
  }
  disarm() {
    null !== this.timer && (clearTimeout(this.timer), (this.timer = null));
  }
  constructor(e, t = 1e4) {
    (lX(this, "onTimeout", void 0),
      lX(this, "timeoutMs", void 0),
      lX(this, "timer", void 0),
      (this.onTimeout = e),
      (this.timeoutMs = t),
      (this.timer = null));
  }
}
function lZ(e) {
  return {
    currentTime: e.currentTime,
    duration: e.duration,
  };
}
let l0 = "u" < typeof window || "Deno" in window;

