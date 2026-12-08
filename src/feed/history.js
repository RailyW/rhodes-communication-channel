class gC {
  update(e, t) {
    let n = null === t ? null : JSON.stringify([t.uid, t.postId]);
    (this.uid !== e || this.targetKey !== n) &&
      (this.cancel(),
      this.uid !== e && this.completed.clear(),
      (this.uid = e),
      (this.targetKey = n),
      t && n && !this.completed.has(n) && this.attempt(t, n, this.generation, 0));
  }
  cancel() {
    (this.generation++,
      (this.targetKey = null),
      void 0 !== this.timer && clearTimeout(this.timer),
      (this.timer = void 0));
  }
  async attempt(e, t, n, r) {
    try {
      let n = this.pending.get(t);
      n || ((n = Promise.resolve().then(() => this.submit(e.postId))), this.pending.set(t, n));
      try {
        await n;
      } finally {
        this.pending.get(t) === n && this.pending.delete(t);
      }
      this.uid === e.uid && this.completed.add(t);
    } catch (o) {
      if (n !== this.generation) return;
      let i = [1e3, 3e3][r];
      o instanceof dW &&
      ((void 0 !== o.status && o.status >= 500 && o.status < 600) ||
        (void 0 === o.status && -1 === o.code)) &&
      void 0 !== i
        ? (this.timer = setTimeout(() => {
            ((this.timer = void 0), this.attempt(e, t, n, r + 1));
          }, i))
        : this.reportError(o);
    }
  }
  constructor(e, t) {
    (gj(this, "submit", void 0),
      gj(this, "reportError", void 0),
      gj(this, "uid", void 0),
      gj(this, "targetKey", void 0),
      gj(this, "generation", void 0),
      gj(this, "timer", void 0),
      gj(this, "completed", void 0),
      gj(this, "pending", void 0),
      (this.submit = e),
      (this.reportError = t),
      (this.uid = null),
      (this.targetKey = null),
      (this.generation = 0),
      (this.completed = new Set()),
      (this.pending = new Map()));
  }
}
function gT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    ("function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      )),
      r.forEach(function (t) {
        var r;
        ((r = n[t]),
          t in e
            ? Object.defineProperty(e, t, {
                value: r,
                enumerable: !0,
                configurable: !0,
                writable: !0,
              })
            : (e[t] = r));
      }));
  }
  return e;
}
function gR(e, t) {
  return (
    (t = null != t ? t : {}),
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
        }),
    e
  );
}
function gM(e) {
  return {
    selectedCategory: e,
    queryCategory: e,
    phase: "idle",
    entryVersion: 0,
  };
}
function categoryReducer(e, t) {
  switch (t.type) {
    case "select":
      if ("idle" !== e.phase || t.category === e.selectedCategory) return e;
      return gR(gT({}, e), {
        selectedCategory: t.category,
        phase: "leaving",
      });
    case "finishContentExit":
      if ("leaving" !== e.phase) return e;
      return gR(gT({}, e), {
        queryCategory: e.selectedCategory,
        phase: "loading",
      });
    case "finishLoading":
      if ("loading" !== e.phase) return e;
      return gR(gT({}, e), {
        phase: "entering",
      });
    case "refreshComplete":
      if (!t.hasNewPosts || "idle" !== e.phase || t.category !== e.selectedCategory) return e;
      return gR(gT({}, e), {
        phase: "settling",
      });
    case "finishRefreshSettle":
      if ("settling" !== e.phase) return e;
      return gR(gT({}, e), {
        phase: "entering",
        entryVersion: e.entryVersion + 1,
      });
    case "finishEntry":
      if ("entering" !== e.phase) return e;
      return gR(gT({}, e), {
        phase: "idle",
      });
  }
}

