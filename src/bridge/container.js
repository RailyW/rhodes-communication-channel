let dH = new Set(Object.values(iN));
function dV(e) {
  return "object" == typeof e && null !== e;
}
var dz = [
    {
      key: "ui_header",
      convertTo: "boolean",
    },
    {
      key: "ui_nav",
      convertTo: "boolean",
    },
    {
      key: "ui_footer",
      convertTo: "boolean",
    },
    {
      key: "ui_return",
      convertTo: "boolean",
    },
    {
      key: "ui_share",
      convertTo: "boolean",
    },
    {
      key: "ui_theme",
    },
    {
      key: "ui_style",
    },
    {
      key: "ctr_orientation",
    },
    {
      key: "ctr_webview",
      convertTo: "boolean",
    },
    {
      key: "i18n_lang",
    },
    {
      key: "media_audio",
      convertTo: "boolean",
    },
    {
      key: "media_video",
      convertTo: "boolean",
    },
    {
      key: "func_accountSwitch",
      convertTo: "boolean",
    },
    {
      key: "func_downloadGuide",
      convertTo: "boolean",
    },
    {
      key: "source_from",
    },
    {
      key: "source_uid",
    },
    {
      key: "share_type",
    },
    {
      key: "share_by",
    },
    {
      key: "collect_uid",
    },
    {
      key: "collect_phone",
    },
  ],
  d$ = s(9188),
  dG = (s(3063), s(1970)),
  dK = d$.L
    ? /^(https?:\/\/)?([a-zA-Z0-9-]+\.)?(gryphline\.com)/
    : /^(https?:\/\/)?([a-zA-Z0-9-]+\.)?(hypergryph\.com)/,
  dY = lm.lE
    ? function () {
        return (0, lv.sH)(void 0, void 0, void 0, function () {
          return (0, lv.YH)(this, function (e) {
            switch (e.label) {
              case 0:
                if (!lb.A.canIUse("pop", !1)) return [2, !1];
                return (lE.emit("pageDeinit"), [4, (0, dG.cb)(50)]);
              case 1:
                return (e.sent(), lb.A.call("SKPage", "pop"), [2, !0]);
            }
          });
        });
      }
    : function () {
        return (0, lv.sH)(void 0, void 0, void 0, function () {
          return (0, lv.YH)(this, function (e) {
            return (lb.A.canIUse("pop", !1), [2, !1]);
          });
        });
      };
(lm.lE, lm.lE, lm.lE);
var dQ = {
  isInContainer: !1,
  onReturn: function () {},
};
try {
  dQ = {
    isInContainer: (0, lg.yV)().isApp,
    onReturn: dY,
  };
} catch (e) {}
var dX = {
    onReturn: function () {
      dQ.isInContainer && dQ.onReturn();
    },
  },
  dJ = dQ.isInContainer;
function dZ(e) {
  return "0" === e || 0 === e || !1 === e || "false" === e;
}
function d0() {
  var e = [];
  return (
    new URL(location.href).searchParams.forEach(function (t, n) {
      e.push({
        key: n,
        value: t,
      });
    }),
    e
  );
}
function d1(e) {
  var t = "object" == typeof e,
    n = (t && e.storeKey) || "hg-adapt-sdk-store",
    r = (t && e.storeType) || "sessionStorage";
  if (r && !1 === ["localStorage", "sessionStorage"].includes(r))
    throw Error("adapt sdk's [storeType] should be localStorage or sessionStorage, please check it");
  return {
    storeKey: n,
    storeType: r,
  };
}
var d2 = [
    {
      enable: dJ,
      modifiers: [
        {
          key: "ui_return",
          when: function (e) {
            return dZ(e.header);
          },
          to: !0,
        },
      ],
    },
  ],
  d5 = [
    {
      ua: "HgWebview",
      modifiers: [
        {
          key: "ui_header",
          to: !1,
        },
        {
          key: "ctr_webview",
          to: 1,
        },
      ],
    },
  ],
  d3 = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "lang", {
        get: function () {
          return this.adapter.getStore().i18n_lang;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  d4 = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "header", {
        get: function () {
          return this.adapter.getStore().ui_header;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "nav", {
        get: function () {
          return this.adapter.getStore().ui_nav;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "footer", {
        get: function () {
          return this.adapter.getStore().ui_footer;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "returnButton", {
        get: function () {
          var e = this.adapter.getStore(),
            t = e.ui_return,
            n = e.header;
          return void 0 !== t ? t : !!(dJ && dZ(n)) || void 0;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "onReturn", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e;
          !0 !== this.returnButton
            ? console.warn("should not use onReturn when returnButton is false")
            : null == (e = dX.onReturn) || e.call(dX);
        },
      }),
      Object.defineProperty(e.prototype, "share", {
        get: function () {
          return this.adapter.getStore().ui_share;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "theme", {
        get: function () {
          var e = this.adapter.getStore().ui_theme;
          if ("string" != typeof e || !1 !== ["normal", "light", "dark"].includes(e)) return e;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "style", {
        get: function () {
          return this.adapter.getStore().ui_style;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  d6 = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "audio", {
        get: function () {
          return this.adapter.getStore().media_audio;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "video", {
        get: function () {
          return this.adapter.getStore().media_video;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  d8 = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "accountSwitch", {
        get: function () {
          return this.adapter.getStore().func_accountSwitch;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "downloadGuide", {
        get: function () {
          return this.adapter.getStore().func_downloadGuide;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  d9 = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "from", {
        get: function () {
          return this.adapter.getStore().source_from;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "uid", {
        get: function () {
          return this.adapter.getStore().source_uid;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  d7 = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "type", {
        get: function () {
          return this.adapter.getStore().share_type;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "by", {
        get: function () {
          return this.adapter.getStore().share_by;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  he = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "webview", {
        get: function () {
          return this.adapter.getStore().ctr_webview;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "orientation", {
        get: function () {
          var e = this.adapter.getStore().ctr_orientation;
          if ("string" != typeof e || !1 !== ["landscape", "portrait", "auto"].includes(e)) return e;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  ht = function (e) {},
  hn = (function () {
    function e(e) {
      (Object.defineProperty(this, "adapter", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: void 0,
      }),
        (this.adapter = e.adapter));
    }
    return (
      Object.defineProperty(e.prototype, "uid", {
        get: function () {
          return this.adapter.getStore().collect_uid;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "phone", {
        get: function () {
          return this.adapter.getStore().collect_phone;
        },
        enumerable: !1,
        configurable: !0,
      }),
      e
    );
  })(),
  hr = function (e, t, n) {
    if (n || 2 == arguments.length)
      for (var r, i = 0, o = t.length; i < o; i++)
        (!r && i in t) || (r || (r = Array.prototype.slice.call(t, 0, i)), (r[i] = t[i]));
    return e.concat(r || Array.prototype.slice.call(t));
  },
  hi = new ((function () {
    function e() {
      (Object.defineProperty(this, "store", {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: {},
      }),
        Object.defineProperty(this, "hideParamsInUrl", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "ignoreKeys", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: [],
        }),
        Object.defineProperty(this, "ignoreUserAgent", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "modifiers", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: d2,
        }),
        Object.defineProperty(this, "userAgentModifiers", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: d5,
        }),
        Object.defineProperty(this, "params", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: dz,
        }),
        Object.defineProperty(this, "extraParams", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "isInitialized", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: !1,
        }),
        Object.defineProperty(this, "ui", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "i18n", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "media", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "func", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "source", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "share", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "container", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "account", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }),
        Object.defineProperty(this, "collect", {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: void 0,
        }));
    }
    return (
      Object.defineProperty(e.prototype, "init", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          if (this.isInitialized) return void console.warn("adapter has already initialized");
          var t = e || {},
            n = t.hideParamsInUrl,
            r = t.ignoreKeys,
            i = t.ignoreUserAgent,
            o = t.extraParams,
            a = void 0 === o ? [] : o;
          ((this.hideParamsInUrl = n),
            (this.ignoreUserAgent = void 0 !== i && i),
            (this.extraParams = a),
            (this.params = hr(hr([], this.params, !0), a, !0)),
            (this.ignoreKeys = r || []),
            (this.userAgentModifiers = hr([], this.userAgentModifiers, !0)),
            (this.ui = new d4({
              adapter: this,
            })),
            (this.i18n = new d3({
              adapter: this,
            })),
            (this.media = new d6({
              adapter: this,
            })),
            (this.func = new d8({
              adapter: this,
            })),
            (this.source = new d9({
              adapter: this,
            })),
            (this.share = new d7({
              adapter: this,
            })),
            (this.container = new he({
              adapter: this,
            })),
            (this.account = new ht({
              adapter: this,
            })),
            (this.collect = new hn({
              adapter: this,
            })),
            !1 === this.ignoreUserAgent && this.checkUA(),
            this.checkModifiers(),
            this.save(),
            this.hideParamsInUrl && this.clearQueries(),
            (this.isInitialized = !0));
        },
      }),
      Object.defineProperty(e.prototype, "isEmpty", {
        get: function () {
          return 0 === Object.keys(this.store).length;
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "validValues", {
        get: function () {
          var e = this;
          return d0().filter(function (t) {
            var n = t.key;
            return (
              !e.ignoreKeys.includes(n) &&
              !1 !==
                e.params.some(function (e) {
                  return e.key === n;
                })
            );
          });
        },
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(e.prototype, "getStore", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = this;
          return (
            this.isEmpty && (this.store = this.getDataFromStorage()),
            this.params.forEach(function (t) {
              var n = t.key,
                r = t.convertTo;
              r &&
                void 0 !== e.store[n] &&
                (e.store[n] = (function (e, t) {
                  switch (e) {
                    case "boolean":
                      if (void 0 === t) return;
                      if ("1" === t || 1 === t || !0 === t || "true" === t) return !0;
                      if (dZ(t)) return !1;
                      return;
                    case "number":
                      if (void 0 === t || isNaN(+t)) return;
                      return +t;
                    default:
                      return t + "";
                  }
                })(r, e.store[n]));
            }),
            this.store
          );
        },
      }),
      Object.defineProperty(e.prototype, "clearAll", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          ((this.store = {}), this.clearStorage());
        },
      }),
      Object.defineProperty(e.prototype, "clearQueries", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = "object" == typeof this.hideParamsInUrl ? this.hideParamsInUrl.replaceFunc : void 0,
            t = this.validValues.map(function (e) {
              return e.key;
            }),
            n = new URL(location.href);
          (t.forEach(function (e) {
            n.searchParams.delete(e);
          }),
          e)
            ? e(n.href)
            : window.history.replaceState({}, "", n.href);
        },
      }),
      Object.defineProperty(e.prototype, "getExtraParams", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = this;
          return this.extraParams.reduce(function (t, n) {
            return ((t[n.key] = e.getStore()[n.key]), t);
          }, {});
        },
      }),
      Object.defineProperty(e.prototype, "setParam", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e, t) {
          if (
            !1 ===
            this.params
              .map(function (e) {
                return e.key;
              })
              .includes(e)
          )
            return void console.warn(
              "setParam's 1st parameter [key] is not in default params or extraParams when init",
            );
          var n = new URL(location.href);
          (n.searchParams.has(e) ? n.searchParams.set(e, t + "") : n.searchParams.append(e, t + ""),
            window.history.replaceState({}, "", n.href),
            (this.store[e] = t),
            this.saveToStorage(this.store),
            this.hideParamsInUrl && this.clearQueries());
        },
      }),
      Object.defineProperty(e.prototype, "save", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = this;
          (this.validValues.forEach(function (t) {
            var n = t.key,
              r = t.value;
            e.store[n] = r;
          }),
            !1 === this.isEmpty && this.saveToStorage(this.store));
        },
      }),
      Object.defineProperty(e.prototype, "getDataFromStorage", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          if (!this.hideParamsInUrl) return {};
          var e = d1(this.hideParamsInUrl),
            t = e.storeKey,
            n = e.storeType,
            r = window[n].getItem(t);
          if (!r) return {};
          try {
            return JSON.parse(r);
          } catch (e) {
            return (this.clearStorage(), {});
          }
        },
      }),
      Object.defineProperty(e.prototype, "saveToStorage", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function (e) {
          if (!e || !this.hideParamsInUrl) return !1;
          var t = d1(this.hideParamsInUrl),
            n = t.storeKey,
            r = t.storeType;
          return (window[r].setItem(n, JSON.stringify(e)), !0);
        },
      }),
      Object.defineProperty(e.prototype, "clearStorage", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          if (this.hideParamsInUrl) {
            var e = d1(this.hideParamsInUrl),
              t = e.storeKey,
              n = e.storeType;
            window[n].removeItem(t);
          }
        },
      }),
      Object.defineProperty(e.prototype, "checkModifiers", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = this,
            t = d0().reduce(function (e, t) {
              return ((e[t.key] = t.value), e);
            }, {});
          this.modifiers.forEach(function (n) {
            var r = n.enable,
              i = n.modifiers;
            r &&
              i.forEach(function (n) {
                var r = n.key,
                  i = n.to,
                  o = n.when;
                (o && !1 === o(t)) || (e.store[r] = i);
              });
          });
        },
      }),
      Object.defineProperty(e.prototype, "checkUA", {
        enumerable: !1,
        configurable: !0,
        writable: !0,
        value: function () {
          var e = this;
          this.userAgentModifiers.forEach(function (t) {
            var n = t.ua,
              r = t.modifiers;
            navigator.userAgent.includes(n) &&
              r.forEach(function (t) {
                var n = t.key,
                  r = t.to;
                e.store[n] = r;
              });
          });
        },
      }),
      e
    );
  })())(),
  ho = (function (e) {
    void 0 === e && (e = 16);
    for (
      var t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", n = t.length, r = "", i = 0;
      i < e;
      i++
    )
      r += t[Math.floor(Math.random() * n)];
    return r;
  })(16);
(hi.init(),
  (H = {
    etl: {
      domain: "arknights",
      sub_domain: "webview",
      pageProperties: {
        language: document.documentElement.lang,
        source: hi.source.from || "",
        share_type: hi.share.type || "",
        share_by: hi.share.by ? window.atob(hi.share.by) : "",
      },
    },
  }),
  "u" > typeof window && (window._HG_WEB_SDK_INIT_OPTIONS = H),
  Object.assign(
    function e(t) {
      return (0, lv.sH)(this, void 0, void 0, function () {
        var n = this;
        return (0, lv.YH)(this, function (r) {
          return [
            2,
            new Promise(function (r, i) {
              var o = window.HG_SDK;
              if (o) {
                (null == t || t(o), r(o));
                return;
              }
              ((window._HG_SDK_CALLBACK_QUEUE = window._HG_SDK_CALLBACK_QUEUE || []),
                window._HG_SDK_CALLBACK_QUEUE.push(function () {
                  return (0, lv.sH)(n, void 0, void 0, function () {
                    var n;
                    return (0, lv.YH)(this, function (i) {
                      switch (i.label) {
                        case 0:
                          return ((n = r), [4, e(t)]);
                        case 1:
                          return (n.apply(void 0, [i.sent()]), [2]);
                      }
                    });
                  });
                }));
              var a = window.document.getElementById(ho);
              (a ||
                (((a = window.document.createElement("script")).defer = !0),
                (a.src = "https://web.hycdn.cn/hg_web_sdk/lib/sdk.entry.js" + "?ts=".concat(Date.now())),
                (a.id = ho),
                window.document.head.appendChild(a)),
                a.addEventListener("error", i));
            }),
          ];
        });
      });
    },
    {
      SDK_TYPE: "HG",
    },
  ));
let ha = ["u8_token", "u8Token", "token"],
  hs = null,
  hu = null;
function hl(e) {
  return "string" == typeof e && e.trim() ? e.trim() : null;
}
async function hc() {
  return (
    hu ||
    (hu = hh()
      .then(
        (e) => (
          (hs = {
            accessToken: e.accessToken,
            expiresAt: Date.now() + 1e3 * e.expiresIn,
            user: {
              uid: e.uid,
              nickname: e.nickname,
            },
          }),
          e.accessToken
        ),
      )
      .finally(() => {
        hu = null;
      }))
  );
}
async function hf() {
  return hs && hs.expiresAt - 6e4 > Date.now() ? hs.accessToken : hc();
}

