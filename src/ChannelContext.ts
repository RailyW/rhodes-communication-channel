import { storeUtils } from "./bridge/runtime";
import React from "react";

// 频道方向和全局状态的上下文，与布局组件分开以避免循环依赖。
const defaultStore = {
    landscape: false,
    toggleOrientation: () => {},
    store: {},
    updateStore: storeUtils.noop,
  },
  ChannelContext = React.createContext(defaultStore);

export { ChannelContext, defaultStore };
