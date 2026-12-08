async function getLocalUser() {
  return {
    uid: "local",
    nickname: "博士",
  };
}
async function hh() {
  var e, t;
  if (hostBridge.Bridge.getPlatform() === hostBridge.Platform.Unknown)
    throw new dW("端外登录受限", {
      code: iN.OUTSIDE_GAME,
    });
  let n =
    null !=
    (e = (function () {
      let e = hi.getExtraParams();
      if ("object" != typeof e || null === e) return null;
      for (let t of ha) {
        let n = hl(e[t]);
        if (n) return n;
      }
      return null;
    })())
      ? e
      : (function () {
          let e = new URLSearchParams(window.location.search);
          for (let t of ha) {
            let n = hl(e.get(t));
            if (n) return n;
          }
          return null;
        })();
  if (!n)
    throw new dW("缺少登录凭证", {
      code: iN.INVALID_U8_TOKEN,
      status: 401,
    });
  try {
    let e = await dB.post(
        "/api/auth/token",
        {
          token: n,
        },
        {
          baseURL: "https://ak-webview.hypergryph.com/sub-server/communication-channel",
          responseType: "json",
          timeout: dU.requestTimeout(),
        },
      ),
      r = e.data;
    if (0 !== r.code)
      throw new dW(null != (t = r.msg) ? t : "登录失败", {
        code: r.code,
        status: e.status,
      });
    return r.data;
  } catch (e) {
    throw (function (e) {
      var t, n, r, i, o;
      if (e instanceof dW) return e;
      if (!dB.isAxiosError(e)) return e instanceof Error ? e : Error("登录失败");
      let a = null == (i = e.response) ? void 0 : i.status,
        s = null == (o = e.response) ? void 0 : o.data;
      return new dW(
        null !=
          (t =
            null !=
            (n = (function (e) {
              var t;
              if (!dV(e)) return null;
              let n = null != (t = e.msg) ? t : e.message;
              return "string" == typeof n && n.trim() ? n : null;
            })(s))
              ? n
              : e.message)
          ? t
          : "登录失败",
        {
          code:
            null !=
            (r = (function (e) {
              if (!dV(e)) return null;
              let t = e.code;
              return "number" == typeof t ? t : null;
            })(s))
              ? r
              : iN.REQUEST_FAILED,
          status: a,
        },
      );
    })(e);
  }
}
let hp = 0;
function hg() {
  0 === (hp = Math.max(0, hp - 1)) && document.body.classList.remove("wait");
}
function hm(e) {
  return "object" == typeof e && null !== e;
}
function hv(e) {
  return hm(e) && "number" == typeof e.code && "data" in e;
}
function hy(e) {
  var t, n;
  return null != (t = null == e || null == (n = e.url) ? void 0 : n.includes("/api/auth/token")) && t;
}
let hb =
  ((M = dB.create({
    baseURL: "https://ak-webview.hypergryph.com/sub-server/communication-channel",
    responseType: "json",
    timeout: 5e3,
  })).interceptors.request.use(
    async (e) => {
      var t;
      if (((hp += 1), document.body.classList.add("wait"), !hy(e))) {
        let t = await hf();
        e.headers.Authorization = "Bearer ".concat(t);
      }
      return (
        "get" === e.method &&
          ["/api/posts", "/api/categories", "/api/emojis"].includes(null != (t = e.url) ? t : "") &&
          (e.timeout = dU.requestTimeout()),
        e
      );
    },
    (e) => (hg(), Promise.reject(e)),
  ),
  M.interceptors.response.use(
    (e) => {
      var t, n;
      if ((hg(), e.config._returnRawResponse)) {
        if (hv(e.data) && 0 !== e.data.code)
          throw new dW(null != (t = e.data.msg) ? t : "请求失败", {
            code: e.data.code,
            status: e.status,
          });
        return e;
      }
      if (!hv(e.data)) return e.data;
      if (0 !== e.data.code)
        throw new dW(null != (n = e.data.msg) ? n : "请求失败", {
          code: e.data.code,
          status: e.status,
        });
      return e.data.data;
    },
    async (e) => {
      var t, n, r, i, o, a, s, u, l, c, f, d;
      hg();
      let h = e.config;
      if ((null == (a = e.response) ? void 0 : a.status) === 401 && h && !h._retry && !hy(h)) {
        ((h._retry = !0), (hs = null));
        try {
          let e = await hc();
          return ((h.headers.Authorization = "Bearer ".concat(e)), M(h));
        } catch (e) {
          return Promise.reject(e);
        }
      }
      if (
        (null == (s = e.response) ? void 0 : s.status) &&
        (null == (u = e.response) ? void 0 : u.status) >= 500
      )
        return Promise.reject(
          new dW("网络错误", {
            code: -1,
            status: e.response.status,
            cause: e,
          }),
        );
      let p = null == (l = e.response) ? void 0 : l.data,
        g =
          null !=
          (t =
            null !=
            (n = (function (e) {
              var t;
              if (!hm(e)) return;
              let n = null != (t = e.code) ? t : e.statusCode;
              return "number" == typeof n ? n : void 0;
            })(p))
              ? n
              : null == (c = e.response)
                ? void 0
                : c.status)
            ? t
            : -1;
      return Promise.reject(
        new dW(
          null !=
            (r =
              null !=
              (i =
                null !=
                (o = (function (e) {
                  var t;
                  if (!hm(e)) return;
                  let n = null != (t = e.msg) ? t : e.message;
                  return "string" == typeof n ? n : void 0;
                })(p))
                  ? o
                  : null == (f = e.response)
                    ? void 0
                    : f.statusText)
                ? i
                : e.message)
            ? r
            : "请求错误",
          {
            code: g,
            status: null == (d = e.response) ? void 0 : d.status,
            cause: e,
          },
        ),
      );
    },
  ),
  M);

