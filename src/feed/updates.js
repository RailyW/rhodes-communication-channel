import { loadModule } from "../vendor/runtime";
import { initialRetry, nextRetry, retryPolicy } from "./refresh";
import { isCancelled } from "../vendor/query";

// 记录新增动态、预载启动资源并报告加载进度。
function canRefresh(e) {
  return "favorites" !== e;
}
class FeedUpdates {
  collect(e, t) {
    return this.collectRefresh(e, t).authors;
  }
  collectRefresh(e, t) {
    let n = !(arguments.length > 2) || undefined === arguments[2] || arguments[2],
      r = new Set();
    for (let t of null != e ? e : []) r.add(t.id);
    return this.collectCompared(undefined === e ? undefined : r, t, n);
  }
  collectCompared(e, t) {
    let n = !(arguments.length > 2) || undefined === arguments[2] || arguments[2],
      r = new Set(),
      i = [],
      o = false;
    for (let a of t) {
      let t = n && a.isNew && (undefined === e || !e.has(a.id));
      t && (o = true);
      t &&
        !this.seenIds.has(a.id) &&
        i.length < 2 &&
        !r.has(a.author.id) &&
        (r.add(a.author.id),
        i.push({
          id: a.author.id,
          avatar: a.author.avatar,
        }));
      this.seenIds.add(a.id);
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
            enumerable: true,
            configurable: true,
            writable: true,
          })
        : (e[t] = n);
    })(this, "seenIds", new Set());
  }
}
function defineUpdateField(e, t, n) {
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
function imageListKey(e) {
  return JSON.stringify(e.map((e) => e.sources));
}
class ImagePreloader {
  update(e) {
    if (this.closed) return;
    let t = imageListKey(e);
    if (t !== this.key) {
      for (let n of ((this.key = t), (this.activeKeys = e.map((e) => JSON.stringify(e.sources))), e)) {
        let e = JSON.stringify(n.sources);
        if (this.tasks.has(e)) continue;
        let t = {
          completed: false,
          deadline: Date.now() + 1e4,
          timer: globalThis.setTimeout(() => this.settle(e), 1e4),
        };
        this.tasks.set(e, t);
        this.loadCandidate(e, n.sources, 0);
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
      for (let e of ((this.closed = true), this.tasks.values())) globalThis.clearTimeout(e.timer);
      for (let e of this.requests.values()) e.cancel();
      this.tasks.clear();
      this.requests.clear();
      this.activeKeys = [];
    }
  }
  report() {
    this.closed ||
      this.onProgress({
        key: this.key,
        completed: this.activeKeys.filter((e) => {
          var t;
          return null == (t = this.tasks.get(e)) ? undefined : t.completed;
        }).length,
        total: this.activeKeys.length,
      });
  }
  settle(e) {
    let t = this.tasks.get(e);
    this.closed ||
      !t ||
      t.completed ||
      ((t.completed = true), globalThis.clearTimeout(t.timer), this.report());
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
          let t = false;
          r = (r) => {
            t || ((t = true), (n.onload = null), (n.onerror = null), e(r));
          };
          n.onload = () => r(n.naturalWidth > 0);
          n.onerror = () => r(false);
        }),
        cancel: () => r(false),
      };
    this.requests.set(e, i);
    n.src = e;
    n.complete && r(n.naturalWidth > 0);
    return i;
  }
  constructor(e) {
    defineUpdateField(this, "onProgress", undefined);
    defineUpdateField(this, "requests", undefined);
    defineUpdateField(this, "tasks", undefined);
    defineUpdateField(this, "activeKeys", undefined);
    defineUpdateField(this, "key", undefined);
    defineUpdateField(this, "closed", undefined);
    this.onProgress = e;
    this.requests = new Map();
    this.tasks = new Map();
    this.activeKeys = [];
    this.key = "";
    this.closed = false;
  }
}
let loadingAssets = [loadModule(8438), loadModule(7095), loadModule(5004), loadModule(1883)],
  backgroundAssets = [loadModule(4770), loadModule(7944)],
  initialAssets = [
    ...loadingAssets,
    loadModule(4463),
    loadModule(6119),
    loadModule(3720),
    loadModule(4401),
    loadModule(5894),
    loadModule(507),
    loadModule(2606),
    loadModule(971),
    loadModule(88),
    loadModule(8740),
    loadModule(9038),
  ];
function progressTracker() {
  let e = null,
    t = -1 / 0,
    n = false;
  return {
    start(t) {
      e = t;
    },
    move: (t, n) => null !== e && !(e - t < n) && ((e = null), true),
    end() {
      e = null;
    },
    wheel: (e, r) => (r - t > 240 && (n = false), (t = r), !(e <= 0) && !n && ((n = true), true)),
    consume() {
      e = null;
      n = true;
    },
  };
}
function defineLoaderField(e, t, n) {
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
class AssetLoader {
  get currentStatus() {
    return this.status;
  }
  load(e) {
    var t;
    if ("loading" === this.status || ("failed" === this.status && "auto" === e)) return false;
    let n = this.generation;
    (this.setStatus("loading"), (t = this.streak), this.now() < t.retryAt)
      ? (this.feedbackTimer = setTimeout(() => {
          this.feedbackTimer = null;
          n === this.generation && (this.setStatus("failed"), this.options.onFailure());
        }, 520))
      : this.options.fetchNextPage().then(
          () => {
            n === this.generation && ((this.streak = initialRetry), this.setStatus("idle"));
          },
          (e) => this.handleError(n, e),
        );
    return true;
  }
  reset() {
    this.generation += 1;
    this.clearFeedbackTimer();
    this.streak = initialRetry;
    this.setStatus("idle");
  }
  dispose() {
    this.generation += 1;
    this.clearFeedbackTimer();
  }
  async handleError(e, t) {
    if (e === this.generation) {
      if (isCancelled(t)) return void this.setStatus("idle");
      if (this.options.isCursorExpired(t)) {
        try {
          await this.options.recoverExpiredCursor();
        } catch (t) {
          e === this.generation && this.fail();
          return;
        }
        if (e !== this.generation) return;
        this.streak = initialRetry;
        this.setStatus("idle");
        this.options.onRecovered();
        return;
      }
      this.fail();
    }
  }
  fail() {
    var e;
    this.streak = nextRetry(this.streak, null != (e = this.options.policy) ? e : retryPolicy, this.now());
    this.setStatus("failed");
    this.options.onFailure();
  }
  setStatus(e) {
    this.status !== e && ((this.status = e), this.options.onStatusChange(e));
  }
  clearFeedbackTimer() {
    null !== this.feedbackTimer && clearTimeout(this.feedbackTimer);
    this.feedbackTimer = null;
  }
  now() {
    var e, t, n;
    return null != (e = null == (t = (n = this.options).now) ? undefined : t.call(n)) ? e : Date.now();
  }
  constructor(e) {
    defineLoaderField(this, "options", undefined);
    defineLoaderField(this, "status", undefined);
    defineLoaderField(this, "streak", undefined);
    defineLoaderField(this, "generation", undefined);
    defineLoaderField(this, "feedbackTimer", undefined);
    this.options = e;
    this.status = "idle";
    this.streak = initialRetry;
    this.generation = 0;
    this.feedbackTimer = null;
  }
}

export {
  AssetLoader,
  FeedUpdates,
  ImagePreloader,
  backgroundAssets,
  canRefresh,
  imageListKey,
  initialAssets,
  loadingAssets,
  progressTracker,
};
