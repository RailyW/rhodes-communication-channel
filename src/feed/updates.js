function p3(e) {
  return "favorites" !== e;
}
class p4 {
  collect(e, t) {
    return this.collectRefresh(e, t).authors;
  }
  collectRefresh(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
      r = new Set();
    for (let t of null != e ? e : []) r.add(t.id);
    return this.collectCompared(void 0 === e ? void 0 : r, t, n);
  }
  collectCompared(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
      r = new Set(),
      i = [],
      o = !1;
    for (let a of t) {
      let t = n && a.isNew && (void 0 === e || !e.has(a.id));
      (t && (o = !0),
        t &&
          !this.seenIds.has(a.id) &&
          i.length < 2 &&
          !r.has(a.author.id) &&
          (r.add(a.author.id),
          i.push({
            id: a.author.id,
            avatar: a.author.avatar,
          })),
        this.seenIds.add(a.id));
    }
    return {
      hasNewPosts: o,
      authors: i,
    };
  }
  constructor() {
    !(function (e, t, n) {
      t in e
        ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (e[t] = n);
    })(this, "seenIds", new Set());
  }
}
function p6(e, t, n) {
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
function p8(e) {
  return JSON.stringify(e.map((e) => e.sources));
}
class p9 {
  update(e) {
    if (this.closed) return;
    let t = p8(e);
    if (t !== this.key) {
      for (let n of ((this.key = t), (this.activeKeys = e.map((e) => JSON.stringify(e.sources))), e)) {
        let e = JSON.stringify(n.sources);
        if (this.tasks.has(e)) continue;
        let t = {
          completed: !1,
          deadline: Date.now() + 1e4,
          timer: globalThis.setTimeout(() => this.settle(e), 1e4),
        };
        (this.tasks.set(e, t), this.loadCandidate(e, n.sources, 0));
      }
      this.report();
    }
  }
  checkDeadline() {
    if (this.closed) return;
    let e = Date.now();
    for (let [t, n] of this.tasks) !n.completed && e >= n.deadline && this.settle(t);
  }
  dispose() {
    if (!this.closed) {
      for (let e of ((this.closed = !0), this.tasks.values())) globalThis.clearTimeout(e.timer);
      for (let e of this.requests.values()) e.cancel();
      (this.tasks.clear(), this.requests.clear(), (this.activeKeys = []));
    }
  }
  report() {
    this.closed ||
      this.onProgress({
        key: this.key,
        completed: this.activeKeys.filter((e) => {
          var t;
          return null == (t = this.tasks.get(e)) ? void 0 : t.completed;
        }).length,
        total: this.activeKeys.length,
      });
  }
  settle(e) {
    let t = this.tasks.get(e);
    this.closed || !t || t.completed || ((t.completed = !0), globalThis.clearTimeout(t.timer), this.report());
  }
  loadCandidate(e, t, n) {
    let r = this.tasks.get(e);
    if (this.closed || !r || r.completed) return;
    let i = t[n];
    !i || Date.now() >= r.deadline
      ? this.settle(e)
      : this.request(i).result.then((r) => {
          r ? this.settle(e) : this.loadCandidate(e, t, n + 1);
        });
  }
  request(e) {
    let t = this.requests.get(e);
    if (t) return t;
    let n = new Image(),
      r = () => {},
      i = {
        result: new Promise((e) => {
          let t = !1;
          ((r = (r) => {
            t || ((t = !0), (n.onload = null), (n.onerror = null), e(r));
          }),
            (n.onload = () => r(n.naturalWidth > 0)),
            (n.onerror = () => r(!1)));
        }),
        cancel: () => r(!1),
      };
    return (this.requests.set(e, i), (n.src = e), n.complete && r(n.naturalWidth > 0), i);
  }
  constructor(e) {
    (p6(this, "onProgress", void 0),
      p6(this, "requests", void 0),
      p6(this, "tasks", void 0),
      p6(this, "activeKeys", void 0),
      p6(this, "key", void 0),
      p6(this, "closed", void 0),
      (this.onProgress = e),
      (this.requests = new Map()),
      (this.tasks = new Map()),
      (this.activeKeys = []),
      (this.key = ""),
      (this.closed = !1));
  }
}
let p7 = [s(8438), s(7095), s(5004), s(1883)],
  ge = [s(4770), s(7944)],
  gt = [...p7, s(4463), s(6119), s(3720), s(4401), s(5894), s(507), s(2606), s(971), s(88), s(8740), s(9038)];
function gn() {
  let e = null,
    t = -1 / 0,
    n = !1;
  return {
    start(t) {
      e = t;
    },
    move: (t, n) => null !== e && !(e - t < n) && ((e = null), !0),
    end() {
      e = null;
    },
    wheel: (e, r) => (r - t > 240 && (n = !1), (t = r), !(e <= 0) && !n && ((n = !0), !0)),
    consume() {
      ((e = null), (n = !0));
    },
  };
}
function gr(e, t, n) {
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
class gi {
  get currentStatus() {
    return this.status;
  }
  load(e) {
    var t;
    if ("loading" === this.status || ("failed" === this.status && "auto" === e)) return !1;
    let n = this.generation;
    return (
      (this.setStatus("loading"), (t = this.streak), this.now() < t.retryAt)
        ? (this.feedbackTimer = setTimeout(() => {
            ((this.feedbackTimer = null),
              n === this.generation && (this.setStatus("failed"), this.options.onFailure()));
          }, 520))
        : this.options.fetchNextPage().then(
            () => {
              n === this.generation && ((this.streak = pE), this.setStatus("idle"));
            },
            (e) => this.handleError(n, e),
          ),
      !0
    );
  }
  reset() {
    ((this.generation += 1), this.clearFeedbackTimer(), (this.streak = pE), this.setStatus("idle"));
  }
  dispose() {
    ((this.generation += 1), this.clearFeedbackTimer());
  }
  async handleError(e, t) {
    if (e === this.generation) {
      if (cv(t)) return void this.setStatus("idle");
      if (this.options.isCursorExpired(t)) {
        try {
          await this.options.recoverExpiredCursor();
        } catch (t) {
          e === this.generation && this.fail();
          return;
        }
        if (e !== this.generation) return;
        ((this.streak = pE), this.setStatus("idle"), this.options.onRecovered());
        return;
      }
      this.fail();
    }
  }
  fail() {
    var e;
    ((this.streak = pO(this.streak, null != (e = this.options.policy) ? e : pS, this.now())),
      this.setStatus("failed"),
      this.options.onFailure());
  }
  setStatus(e) {
    this.status !== e && ((this.status = e), this.options.onStatusChange(e));
  }
  clearFeedbackTimer() {
    (null !== this.feedbackTimer && clearTimeout(this.feedbackTimer), (this.feedbackTimer = null));
  }
  now() {
    var e, t, n;
    return null != (e = null == (t = (n = this.options).now) ? void 0 : t.call(n)) ? e : Date.now();
  }
  constructor(e) {
    (gr(this, "options", void 0),
      gr(this, "status", void 0),
      gr(this, "streak", void 0),
      gr(this, "generation", void 0),
      gr(this, "feedbackTimer", void 0),
      (this.options = e),
      (this.status = "idle"),
      (this.streak = pE),
      (this.generation = 0),
      (this.feedbackTimer = null));
  }
}
let go = ["auth", "current-user"],
  ga = "ricc:category-cache:v1";
function gs(e) {
  return "object" == typeof e && null !== e;
}
function gu(e) {
  return (
    gs(e) &&
    Number.isSafeInteger(e.id) &&
    Number(e.id) > 0 &&
    "string" == typeof e.name &&
    Number.isFinite(e.sortOrder)
  );
}
function gl(e) {
  return Array.isArray(e) && e.every(gu);
}
function gc(e) {
  return gs(e) && 1 === e.version && (null === e.etag || "string" == typeof e.etag) && gl(e.categories);
}
async function gf() {
  let e = oe(ga, gc, void 0);
  try {
    var t, n;
    let r = await requestMetadata("/api/categories", {
      acceptedStatuses: [304],
      headers: (null == e ? void 0 : e.etag)
        ? {
            "If-None-Match": e.etag,
          }
        : void 0,
    });
    if (304 === r.status) {
      if (e)
        return {
          categories: e.categories,
        };
      throw Error("Category endpoint returned 304 without a local cache");
    }
    if (((t = r.data), !(gs(t) && 0 === t.code && gs(t.data) && gl(t.data.categories))))
      throw Error("Category endpoint returned an invalid response");
    let i = r.data.data;
    return (
      (n = {
        version: 1,
        etag: on(r.headers),
        categories: i.categories,
      }),
      ot(ga, n, void 0),
      i
    );
  } catch (t) {
    if (e)
      return {
        categories: e.categories,
      };
    throw t;
  }
}
let gd = ["categories"],
  gh = "ricc:emoji-cache:v1",
  gp = /^[a-zA-Z0-9_-]{2,32}$/;
function gg(e) {
  return "object" == typeof e && null !== e;
}
function gm(e) {
  return (
    !!gg(e) &&
    Object.entries(e).every((e) => {
      let [t, n] = e;
      return (
        gp.test(t) &&
        (function (e) {
          if ("string" != typeof e || 0 === e.length) return !1;
          try {
            let t = new URL(e);
            return "https:" === t.protocol || "http:" === t.protocol;
          } catch (e) {
            return !1;
          }
        })(n)
      );
    })
  );
}
function gv(e) {
  return gg(e) && 1 === e.version && (null === e.etag || "string" == typeof e.etag) && gm(e.emojis);
}
async function gy() {
  let e = oe(gh, gv, void 0);
  try {
    var t, n;
    let r = await requestMetadata("/api/emojis", {
      acceptedStatuses: [304],
      headers: (null == e ? void 0 : e.etag)
        ? {
            "If-None-Match": e.etag,
          }
        : void 0,
    });
    if (304 === r.status) {
      if (e) return e.emojis;
      throw Error("Emoji endpoint returned 304 without a local cache");
    }
    if (((t = r.data), !(gg(t) && 0 === t.code && gg(t.data) && gm(t.data.emojis))))
      throw Error("Emoji endpoint returned an invalid response");
    let i = r.data.data.emojis;
    return (
      (n = {
        version: 1,
        etag: on(r.headers),
        emojis: i,
      }),
      ot(gh, n, void 0),
      i
    );
  } catch (t) {
    if (e) return e.emojis;
    throw t;
  }
}
let gb = ["emojis"],
  gw = /^[a-zA-Z0-9_-]{1,21}$/,
  g_ = /^(?:[a-z0-9-]+\.)*(?:hypergryph\.(?:com|net)|gryphline\.(?:com|net))$/i,
  gE = /^\d{1,12}\.[0-9a-f]{64}$/,
  gS = /^[a-zA-Z0-9_-]{2,32}$/;
function gx(e) {
  return "object" == typeof e && null !== e;
}
function gO(e) {
  return (
    gx(e) &&
    Number.isSafeInteger(e.id) &&
    Number(e.id) > 0 &&
    "string" == typeof e.name &&
    Number.isFinite(e.sortOrder)
  );
}
async function gP(e) {
  var t, n, r, i, o;
  let a = await dB.get(
    "".concat(e.adminOrigin, "/admin/preview/posts/").concat(encodeURIComponent(e.postId)),
    {
      headers: {
        "x-preview-token": e.token,
      },
      responseType: "json",
      timeout: 5e3,
      withCredentials: !1,
    },
  );
  if (
    !(gx((t = a.data)) && "code" in t && "number" == typeof t.code && "data" in t) ||
    0 !== a.data.code ||
    !(gx((n = a.data.data)) && gx(n.item) && "string" == typeof n.item.id)
  )
    throw Error(null != (r = null == (i = a.data) ? void 0 : i.msg) ? r : "Preview response is invalid");
  let s = a.data.data,
    u = Array.isArray((o = s.categories)) ? o.filter(gO) : [],
    l = s.item;
  return {
    item: hR(l, u),
    detail: hM(l, u),
    emojis: (function (e) {
      if (!gx(e)) return {};
      let t = {};
      for (let [n, r] of Object.entries(e))
        gS.test(n) &&
          (function (e) {
            if ("string" != typeof e || 0 === e.length) return !1;
            try {
              let t = new URL(e);
              return "https:" === t.protocol || "http:" === t.protocol;
            } catch (e) {
              return !1;
            }
          })(r) &&
          (t[n] = r);
      return t;
    })(s.emojis),
    categories: u,
  };
}
let gk = /#\d+$/,
  gA = {};
function gj(e, t, n) {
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

