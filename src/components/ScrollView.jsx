import React from "react";
import { copyProps, mergeProps } from "../startup/ChannelBackground";
import { ScrollResizeObserver } from "../vendor/resize";

// 统一处理滚动条、拖动与旋转坐标，向调用者提供滚动容器引用。
let oN;
function getScrollOffset(e, t) {
  return "x" === t ? e.scrollLeft : e.scrollTop;
}
function setScrollOffset(e, t, n) {
  if ("x" === t) {
    e.scrollLeft = n;
    return;
  }
  e.scrollTop = n;
}
function getClientSize(e, t) {
  return "x" === t ? e.clientWidth : e.clientHeight;
}
function getScrollSize(e, t) {
  return "x" === t ? e.scrollWidth : e.scrollHeight;
}
function scrollTransform(e, t) {
  return "x" === e ? "translateX(".concat(t, "px)") : "translateY(".concat(t, "px)");
}
function detectRotation(e) {
  let { rotateDetection, rotateDataset, userAgent, androidOnly: i = true } = e,
    o = rotateDetection && "1" === rotateDataset;
  return i ? o && /android|harmony/i.test(userAgent) : o;
}
function logicalOffset(e) {
  let { rotated, clientX, clientY } = e;
  return rotated
    ? {
        x: clientY,
        y: clientX,
      }
    : {
        x: clientX,
        y: clientY,
      };
}
var Platform =
  (((oN = {})[(oN.Win = 0)] = "Win"),
  (oN[(oN.Apple = 1)] = "Apple"),
  (oN[(oN.Android = 3)] = "Android"),
  oN);
function detectPlatform() {
  let e = window.navigator.userAgent;
  return -1 !== e.indexOf("Windows") ? 0 : -1 !== e.indexOf("Android") ? 3 : 1;
}
let scrollClasses = function () {
  for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
  return t.filter(Boolean).join(" ");
};
var hiddenScrollClass = "UzJt8V";
let ScrollView = React.forwardRef((e, t) => {
  var n;
  let r,
    i,
    o,
    a,
    s,
    u,
    l,
    c,
    f,
    d,
    h,
    p,
    g,
    {
      direction,
      height,
      width,
      maskStartPadding,
      maskSize: w = "10%",
      disableScroll: _ = false,
      scrollBar: E = false,
      autoHideScrollBar: S = true,
      className,
      scrollBarClassName,
      thumbClassName,
      rotateDetection: k = false,
      scrollByDrag: A = false,
      friction: j = 0.8,
      inertiaFactor: C = 2,
      overscrollBehavior,
      onScroll,
      children,
    } = e,
    D = React.useRef(null),
    N = React.useRef(null),
    I = React.useRef(null),
    F = React.useRef(null),
    L = React.useRef(null),
    B = React.useCallback(
      (e) => {
        ((N.current = e), "function" == typeof t) ? t(e) : t && (t.current = e);
      },
      [t],
    ),
    U = React.useCallback(() => {
      var e;
      return {
        viewport: (e = {
          viewportRef: N,
          innerRef: I,
          scrollBarRef: F,
          thumbRef: L,
        }).viewportRef.current,
        inner: e.innerRef.current,
        scrollBar: e.scrollBarRef.current,
        thumb: e.thumbRef.current,
      };
    }, []),
    q = React.useMemo(() => ("string" == typeof w ? w.trim() : "".concat(w, "px")), [w]),
    [W, H] = React.useState({
      dragging: false,
      pos: 0,
    }),
    [V, z] = React.useState(false),
    $ = React.useRef(0),
    K = React.useCallback(() => {
      S && ($.current && clearTimeout($.current), z(true));
    }, [S]),
    Y = React.useCallback(() => {
      S &&
        ($.current = window.setTimeout(() => {
          z(false);
        }, 2e3));
    }, [S]),
    Q = React.useCallback(() => {
      let { viewport, scrollBar, thumb } = U();
      if (!viewport || !scrollBar || !thumb) return;
      let r = getClientSize(viewport, direction),
        i = getScrollSize(viewport, direction);
      if (r === i) return void scrollBar.classList.add(hiddenScrollClass);
      scrollBar.classList.remove(hiddenScrollClass);
      let o = "y" === direction ? scrollBar.clientHeight : scrollBar.clientWidth,
        a = Math.ceil((r / i) * o);
      if (
        ("y" === direction
          ? (thumb.style.height = "".concat(a, "px"))
          : (thumb.style.width = "".concat(a, "px")),
        !W.dragging)
      ) {
        let t = i - r,
          s = getScrollOffset(viewport, direction);
        thumb.style.transform = scrollTransform(direction, 0 === t ? 0 : (s / t) * (o - a));
      }
    }, [direction, W.dragging, U]),
    X = React.useMemo(() => {
      let e = ["transparent"];
      if (maskStartPadding) {
        let t =
          "number" == typeof maskStartPadding ? "".concat(maskStartPadding, "px") : maskStartPadding;
        e.push("transparent ".concat(t));
      }
      e.push(" #fff ".concat(q));
      return e.join(",");
    }, [q, maskStartPadding]),
    J = React.useMemo(() => "#fff calc(100% - ".concat(q, "), transparent 100%"), [q]),
    Z = React.useCallback(
      (e) => {
        let t = [],
          n = getScrollOffset(e, direction),
          r = getClientSize(e, direction),
          i = getScrollSize(e, direction);
        return i <= r
          ? "none"
          : (t.push("y" === direction ? "to bottom" : "to right"),
            n > 1 && t.push(X),
            n < i - r - 1 && t.push(J),
            "0px" === q ? "" : "linear-gradient(".concat(t, ")"));
      },
      [direction, q, J, X],
    ),
    ee = React.useCallback(() => {
      let { viewport } = U();
      if (!viewport) return;
      let t = Z(viewport);
      viewport.style.mask = t;
      viewport.style.webkitMask = t;
    }, [Z, U]),
    et = React.useCallback(
      function () {
        let e = !(arguments.length > 0) || undefined === arguments[0] || arguments[0];
        return detectRotation({
          rotateDetection: k,
          rotateDataset: document.body.dataset.rotate,
          userAgent: navigator.userAgent,
          androidOnly: e,
        });
      },
      [k],
    ),
    en = React.useCallback(
      (e) => {
        (e.stopPropagation(), et())
          ? e.preventDefault()
          : (ee(), Q(), K(), Y(), null == onScroll || onScroll(e));
      },
      [et, ee, Q, K, Y, onScroll],
    ),
    er = React.useCallback(
      (e) => {
        let { viewport, scrollBar, thumb } = U();
        if (!viewport || !scrollBar || !thumb) return null;
        let i =
            "y" === direction
              ? scrollBar.clientHeight - thumb.clientHeight
              : scrollBar.clientWidth - thumb.clientWidth,
          o = Math.max(0, Math.min(e, i));
        thumb.style.transform = scrollTransform(direction, o);
        let a = 0 === i ? 0 : o / i,
          s = getScrollSize(viewport, direction) - getClientSize(viewport, direction);
        setScrollOffset(viewport, direction, a * s);
        return o;
      },
      [direction, U],
    ),
    ei = React.useCallback(
      (e) => {
        let t,
          { dragging, pos } = W;
        dragging &&
          (er((t = "y" === direction ? pos + e.movementY : pos + e.movementX)),
          H(
            copyProps(mergeProps({}, W), {
              pos: t,
            }),
          ));
      },
      [W, direction, er],
    ),
    eo = React.useCallback(
      (e) => {
        let { dragging } = W;
        if (!dragging) return;
        e.preventDefault();
        let { movementX, movementY } = e;
        et(false) && ([movementX, movementY] = [movementY, -movementX]);
        ei({
          movementX,
          movementY,
        });
      },
      [W, ei, et],
    ),
    [ea, es] = React.useState({
      x: 0,
      y: 0,
    }),
    eu = React.useCallback(
      (e) => {
        let { dragging } = W;
        if (!dragging) return;
        e.preventDefault();
        let { clientX, clientY } = e.touches[0],
          i = clientX - ea.x,
          o = clientY - ea.y;
        et(false) && ([i, o] = [o, -i]);
        es({
          x: clientX,
          y: clientY,
        });
        ei({
          movementX: i,
          movementY: o,
        });
      },
      [W, ei, et, ea.x, ea.y],
    ),
    el = React.useCallback(
      (e) => {
        if (_) return;
        let { scrollBar, thumb } = U();
        if (!scrollBar || !thumb) return;
        let r = scrollBar.getBoundingClientRect(),
          i = thumb.getBoundingClientRect(),
          o = et(false);
        "y" === direction
          ? H({
              dragging: true,
              pos: o ? r.right - i.right : i.top - r.top,
            })
          : H({
              dragging: true,
              pos: o ? i.top - r.top : i.left - r.left,
            });
        document.body.style.cursor = "pointer";
        e &&
          es({
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          });
      },
      [direction, _, U, et],
    ),
    ec = React.useCallback(() => {
      H({
        dragging: false,
        pos: 0,
      });
      document.body.style.cursor = "";
    }, []),
    ef = React.useCallback(() => {
      if (!D.current || !N.current || !I.current) return;
      let e = D.current,
        t = N.current,
        n = I.current;
      "y" === direction
        ? detectPlatform() === Platform.Win
          ? ((t.style.width = "calc(".concat(e.clientWidth, "px + 30px)")),
            (n.style.width = "".concat(e.clientWidth, "px")))
          : ((t.style.width = "100%"), (n.style.width = "100%"))
        : detectPlatform() === Platform.Win
          ? ((t.style.height = "calc(".concat(e.clientHeight, "px + 30px)")),
            (n.style.height = "".concat(e.clientHeight, "px")))
          : ((t.style.height = "100%"), (n.style.height = "100%"));
      ee();
    }, [direction, ee]),
    ed = React.useCallback(() => {
      Q();
      ef();
    }, [ef, Q]),
    eh = React.useCallback(() => {
      window.requestAnimationFrame(() => {
        ed();
      });
    }, [ed]);
  React.useEffect(() => eh(), [eh]);
  React.useEffect(() => {
    let e = new ScrollResizeObserver(eh),
      t = I.current;
    t && e.observe(t);
    window.addEventListener("resize", eh);
    return () => {
      window.removeEventListener("resize", eh);
      null == e || e.disconnect();
    };
  }, [eh]);
  React.useEffect(
    () => (
      document.addEventListener("mousemove", eo),
      document.addEventListener("mouseup", ec),
      document.addEventListener("touchmove", eu, {
        passive: false,
      }),
      document.addEventListener("touchend", ec),
      document.addEventListener("touchcancel", ec),
      () => {
        document.removeEventListener("mousemove", eo);
        document.removeEventListener("mouseup", ec);
        document.removeEventListener("touchmove", eu);
        document.removeEventListener("touchend", ec);
        document.removeEventListener("touchcancel", ec);
      }
    ),
    [ec, eo, eu],
  );
  React.useEffect(
    () => () => {
      $.current && clearTimeout($.current);
      document.body.style.cursor = "";
    },
    [],
  );
  let ep =
    ((n = React.useCallback(() => {
      ee();
      Q();
    }, [ee, Q])),
    (r = React.useRef({
      active: false,
      startAt: NaN,
      lastAt: NaN,
      lastTime: NaN,
      speed: NaN,
      animationFrameId: NaN,
      manualOnScroll: false,
      mockScroll: false,
      pointerRotated: false,
      rotated: false,
    })),
    (i = React.useRef(null)),
    (o = React.useRef(null)),
    (a = React.useCallback(() => N.current, [N])),
    (s = React.useCallback(
      function () {
        let e = !(arguments.length > 0) || undefined === arguments[0] || arguments[0];
        return detectRotation({
          rotateDetection: k,
          rotateDataset: document.body.dataset.rotate,
          userAgent: navigator.userAgent,
          androidOnly: e,
        });
      },
      [k],
    )),
    (u = React.useCallback(() => "1" === document.body.dataset.mockScroll, [])),
    (l = React.useCallback(
      (e, t, i, o) => {
        let s = r.current;
        if (!s.active) return;
        let u = a();
        if (!u) return;
        let l = "touches" in e,
          { manualOnScroll, mockScroll, rotated } = s,
          h = "x" === direction ? t : i,
          p = h - s.lastAt || 0;
        (function (e) {
          let { axis, rotated: n, dragScroll, mockScroll: i, isTouch } = e;
          return (!!n && "x" === axis) || ((!n || (!isTouch && !i)) && (!!i || (dragScroll && !isTouch)));
        })({
          axis: direction,
          rotated,
          dragScroll: A,
          mockScroll,
          isTouch: l,
        }) && (p = -p);
        Math.abs(h - s.startAt) > 50 && (e.preventDefault(), e.stopPropagation());
        setScrollOffset(u, direction, getScrollOffset(u, direction) + p);
        let g = (o || Date.now()) - (s.lastTime || Date.now()),
          v = g ? -(p / g) : 0;
        if (((s.lastAt = h), (s.lastTime = o), (s.speed = v), 0 !== p && (n(), manualOnScroll))) {
          let e = new UIEvent("scroll");
          null == onScroll ||
            onScroll(
              copyProps(mergeProps({}, e), {
                currentTarget: u,
                target: u,
              }),
            );
        }
      },
      [a, direction, A, n, onScroll],
    )),
    (c = React.useCallback(
      (e) => {
        let { touches, timeStamp } = e,
          { x: i, y: o } = logicalOffset({
            rotated: r.current.pointerRotated,
            clientX: touches[0].clientX,
            clientY: touches[0].clientY,
          });
        l(e, i, o, timeStamp);
      },
      [l],
    )),
    (f = React.useCallback(
      (e) => {
        let { clientX, clientY, timeStamp } = e,
          { x: o, y: a } = logicalOffset({
            rotated: r.current.pointerRotated,
            clientX,
            clientY,
          });
        l(e, o, a, timeStamp);
      },
      [l],
    )),
    (d = React.useCallback(
      function () {
        let e = arguments.length > 0 && undefined !== arguments[0] && arguments[0],
          t,
          i = r.current;
        if (!i.active) return;
        let { lastAt, startAt } = i;
        if (((i.startAt = NaN), (i.active = false), !e && 2 >= Math.abs(lastAt - startAt))) return;
        let u = (e) => {
          if ((t || (t = e), i.speed)) {
            let r = e - t;
            t = e;
            let o = a();
            if (o) {
              let e = 10 * i.speed * C * (r / 16);
              setScrollOffset(o, direction, getScrollOffset(o, direction) - e);
            }
            let s = i.speed - 0.05 * j * Math.sign(i.speed);
            Math.sign(s) === Math.sign(i.speed)
              ? ((i.speed = s), (i.animationFrameId = window.requestAnimationFrame(u)))
              : (i.speed = 0);
            n();
          }
        };
        i.animationFrameId = window.requestAnimationFrame(u);
      },
      [a, direction, j, C, n],
    )),
    (h = React.useCallback(
      (e, t, n, i) => {
        let o = r.current;
        o.animationFrameId && window.cancelAnimationFrame(o.animationFrameId);
        o.active = true;
        o.startAt = "x" === direction ? e : t;
        o.lastAt = o.startAt;
        o.lastTime = n;
        o.speed = NaN;
        o.manualOnScroll = i.manualOnScroll;
        o.mockScroll = i.mockScroll;
        o.pointerRotated = i.pointerRotated;
        o.rotated = i.rotated;
      },
      [direction],
    )),
    (p = React.useCallback(
      (e) => {
        var t;
        let n = u(),
          r = s();
        if (_ || (!n && !r)) return;
        let o = n ? s(false) : r,
          { x: a, y: l } = logicalOffset({
            rotated: o,
            clientX: e.touches[0].clientX,
            clientY: e.touches[0].clientY,
          });
        h(a, l, e.timeStamp, {
          manualOnScroll: r,
          mockScroll: n,
          pointerRotated: o,
          rotated: o,
        });
        let f = () => {
            var e;
            d(true);
            null == (e = i.current) || e.call(i);
          },
          p = () => {
            document.removeEventListener("touchmove", c);
            document.removeEventListener("touchend", f);
            document.removeEventListener("touchcancel", f);
            i.current === p && (i.current = null);
          };
        null == (t = i.current) || t.call(i);
        i.current = p;
        n
          ? document.addEventListener("touchmove", c, {
              passive: false,
            })
          : document.addEventListener("touchmove", c);
        document.addEventListener("touchend", f);
        document.addEventListener("touchcancel", f);
      },
      [_, d, c, u, s, h],
    )),
    (g = React.useCallback(
      (e) => {
        var t;
        let n = u();
        if (_ || (!A && !n)) return;
        let a = s(false),
          l = n && a,
          { x: c, y: p } = logicalOffset({
            rotated: l,
            clientX: e.clientX,
            clientY: e.clientY,
          });
        h(c, p, e.timeStamp, {
          manualOnScroll: s(),
          mockScroll: n,
          pointerRotated: l,
          rotated: a,
        });
        let g = () => {
            var e, t;
            let n = r.current;
            if (Math.abs(n.lastAt - n.startAt) > 2) {
              let e = (e) => {
                e.preventDefault();
                e.stopPropagation();
                o.current = null;
              };
              null == (t = o.current) || t.call(o);
              document.addEventListener("click", e, {
                once: true,
                capture: true,
              });
              o.current = () => {
                document.removeEventListener("click", e, true);
                o.current = null;
              };
            }
            d(false);
            null == (e = i.current) || e.call(i);
          },
          m = () => {
            document.removeEventListener("mousemove", f);
            document.removeEventListener("mouseup", g);
            i.current === m && (i.current = null);
          };
        null == (t = i.current) || t.call(i);
        i.current = m;
        document.addEventListener("mousemove", f);
        document.addEventListener("mouseup", g);
      },
      [A, _, h, f, d, u, s],
    )),
    React.useEffect(
      () => () => {
        var e, t;
        let n = r.current;
        n.active = false;
        n.animationFrameId && window.cancelAnimationFrame(n.animationFrameId);
        null == (e = i.current) || e.call(i);
        null == (t = o.current) || t.call(o);
      },
      [],
    ),
    {
      onTouchStart: p,
      onMouseDown: g,
    });
  return (
    <div className={scrollClasses("PLmCDL", className)} data-direction={direction}>
      <div
        ref={D}
        className="ryLr2A"
        style={{
          height: "y" === direction ? height : undefined,
          width: "x" === direction ? width : undefined,
        }}
      >
        <div
          ref={B}
          className={scrollClasses("jQLmyF", "0px" === q && "Gk8brG")}
          onScroll={en}
          onMouseDown={ep.onMouseDown}
          onTouchStart={ep.onTouchStart}
          style={{
            overflow: _ ? "hidden" : undefined,
            overscrollBehavior,
          }}
        >
          <div ref={I} className="kxOdg5">
            {children}
          </div>
        </div>
      </div>
      {E ? (
        <div
          ref={F}
          data-testid="scrollbar"
          className={scrollClasses(
            "MYv8Sn",
            W.dragging && "Vgjc9z",
            V && "MOgPNi",
            S && "HBFlWy",
            scrollBarClassName,
          )}
          onMouseEnter={K}
          onMouseLeave={Y}
        >
          <div
            ref={L}
            data-testid="thumb"
            className={scrollClasses("XOcuJG", thumbClassName)}
            onMouseDown={() => el()}
            onTouchStart={el}
          />
        </div>
      ) : null}
    </div>
  );
});
ScrollView.displayName = "Scroll";

export { ScrollView };
