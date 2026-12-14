import { layoutUnits } from "../bridge/runtime";

// 滚动阻尼、下拉阈值和刷新结果。
let nativeScroll = {
  owner: "native-scroll",
  lastY: null,
  rawDistance: 0,
  pendingDelta: 0,
  distance: 0,
  scrollTopAfter: null,
  shouldPreventDefault: false,
};
function pendingScroll(e) {
  return {
    owner: "pending",
    lastY: e,
    rawDistance: 0,
    pendingDelta: 0,
  };
}
function dampDistance(e, t) {
  return e <= 0 || t <= 0 ? 0 : t * (1 - Math.exp(-e / t / 0.5));
}
function rawDistance(e, t) {
  return t <= 0 ? 0 : e <= 0 || e >= t ? t : -t * Math.log(1 - e / t);
}
function updatePull(e, t, n, r, i) {
  let o = arguments.length > 5 && undefined !== arguments[5] ? arguments[5] : i,
    a = arguments.length > 6 && undefined !== arguments[6] ? arguments[6] : 1 / 0,
    s = arguments.length > 7 && undefined !== arguments[7] ? arguments[7] : 0;
  if ("native-scroll" === e.owner) return nativeScroll;
  let u = null === e.lastY ? 0 : t - e.lastY,
    l = Math.min(Math.max(n, 0), a),
    c = u < 0 && l >= a - Math.max(4, s),
    f = u > 0 && !(l <= 4) && l <= s,
    d = 0 === o && l <= 4 && u > 0,
    h = e.pendingDelta;
  if ("pending" === e.owner) {
    if (!r || null === e.lastY || i <= 0 || o < 0) return nativeScroll;
    let n = l <= 4;
    if (((h = n ? h + u : 0), !c && n && h <= -12)) return nativeScroll;
    if (!c && !f && !d && (!n || h < 12))
      return {
        owner: "pending",
        lastY: t,
        rawDistance: 0,
        pendingDelta: h,
        distance: 0,
        scrollTopAfter: null,
        shouldPreventDefault: false,
      };
  }
  let p = ("pending" === e.owner ? (c || f ? u : h) : e.rawDistance + u) - l,
    g = Math.min(Math.max(p, 0), o);
  return {
    owner:
      0 === g && (0 === o || "boundary-scroll" === e.owner || ("pending" === e.owner && (c || f)))
        ? "boundary-scroll"
        : "pull-refresh",
    lastY: t,
    rawDistance: g,
    pendingDelta: h,
    distance: dampDistance(g, i),
    scrollTopAfter: Math.min(Math.max(-p, 0), a),
    shouldPreventDefault: true,
  };
}
function copyPull(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      ));
    r.forEach(function (t) {
      var r;
      r = n[t];
      t in e
        ? Object.defineProperty(e, t, {
            value: r,
            enumerable: true,
            configurable: true,
            writable: true,
          })
        : (e[t] = r);
    });
  }
  return e;
}
function mergePull(e, t) {
  t = null != t ? t : {};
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
      });
  return e;
}
function logPull(e, t) {}
let initialRetry = {
    failures: 0,
    retryAt: 0,
  },
  retryPolicy = {
    freeFailures: 0,
    baseDelayMs: 2e3,
    maxDelayMs: 3e4,
  },
  pageRetryPolicy = {
    freeFailures: 1,
    baseDelayMs: 5e3,
    maxDelayMs: 3e4,
  };
function nextRetry(e, t, n) {
  let r,
    i = e.failures + 1;
  return {
    failures: i,
    retryAt:
      n + ((r = i - t.freeFailures) <= 0 ? 0 : Math.min(t.baseDelayMs * 2 ** (r - 1), t.maxDelayMs)),
  };
}
function copyPagination(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = null != arguments[t] ? arguments[t] : {},
      r = Object.keys(n);
    "function" == typeof Object.getOwnPropertySymbols &&
      (r = r.concat(
        Object.getOwnPropertySymbols(n).filter(function (e) {
          return Object.getOwnPropertyDescriptor(n, e).enumerable;
        }),
      ));
    r.forEach(function (t) {
      var r;
      r = n[t];
      t in e
        ? Object.defineProperty(e, t, {
            value: r,
            enumerable: true,
            configurable: true,
            writable: true,
          })
        : (e[t] = r);
    });
  }
  return e;
}
function mergePagination(e, t) {
  t = null != t ? t : {};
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
      });
  return e;
}
function toRem(e) {
  let t = (0, layoutUnits.q5)(1);
  return t > 0 ? e / t : e;
}
function refreshResult(e) {
  return e
    ? 0 === e.authors.length
      ? {
          type: "latest",
        }
      : {
          type: "updated",
          authors: e.authors,
        }
    : {
        type: "error",
      };
}
async function runRefresh(e) {
  try {
    return refreshResult(await e());
  } catch (e) {
    logPull("refresh", e);
    return refreshResult(null);
  }
}

export {
  copyPagination,
  copyPull,
  dampDistance,
  initialRetry,
  mergePagination,
  mergePull,
  nextRetry,
  pageRetryPolicy,
  pendingScroll,
  rawDistance,
  retryPolicy,
  runRefresh,
  toRem,
  updatePull,
};
