import React from "react";

// 查询客户端上下文，供列表、点赞队列和详情共享缓存。
let tF = React.createContext(void 0),
  tL = React.createContext(!1);
function tB(e, t) {
  return e || (t && "u" > typeof window ? (window.ReactQueryClientContext || (window.ReactQueryClientContext = tF), window.ReactQueryClientContext) : tF);
}
let useQueryClient = ({
    context: e
  } = {}) => {
    let t = React.useContext(tB(e, React.useContext(tL)));
    if (!t) throw Error("No QueryClient set, use QueryClientProvider to set one");
    return t;
  },
  QueryProvider = ({
    client: e,
    children: t,
    context: n = undefined,
    contextSharing: r = !1
  }) => {
    React.useEffect(() => (e.mount(), () => {
      e.unmount();
    }), [e]);
    let i = tB(n, r);
    return React.createElement(tL.Provider, {
      value: !n && r
    }, React.createElement(i.Provider, {
      value: e
    }, t));
  };

export { QueryProvider, useQueryClient };
