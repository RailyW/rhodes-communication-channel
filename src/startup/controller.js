import { loadModule } from "../vendor/runtime";
import React from "react";

// 初始化宿主、等待资源及首帧，发布启动状态。
var deviceUtils = loadModule(6658);
function defineValue(e, t, n) {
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
let startupController = new (class {
  async start(e) {
    let { notifyReady, onReadyError, waitForFrames, waitForTimeout } = e;
    if (!this.started) {
      this.started = true;
      await Promise.race([this.waitForBackground(), waitForTimeout(3e3)]);
      try {
        await notifyReady();
        this.ready = true;
      } catch (e) {
        onReadyError(e);
      }
      await waitForFrames(2, 300);
      this.markShown();
    }
  }
  waitForBackground() {
    return this.backgroundPrepared
      ? Promise.resolve()
      : new Promise((e) => {
          this.releaseBackgroundWait = e;
        });
  }
  markShown() {
    if (!this.shown) for (let e of ((this.shown = true), this.listeners)) e();
  }
  constructor() {
    defineValue(this, "shown", false);
    defineValue(this, "ready", false);
    defineValue(this, "started", false);
    defineValue(this, "backgroundPrepared", false);
    defineValue(this, "releaseBackgroundWait", null);
    defineValue(this, "listeners", new Set());
    defineValue(this, "isShown", () => this.shown);
    defineValue(this, "isReady", () => this.ready);
    defineValue(this, "subscribe", (e) => (this.listeners.add(e), () => this.listeners.delete(e)));
    defineValue(this, "markBackgroundPrepared", () => {
      var e;
      this.backgroundPrepared ||
        ((this.backgroundPrepared = true),
        null == (e = this.releaseBackgroundWait) || e.call(this),
        (this.releaseBackgroundWait = null));
    });
  }
})();
function useStartupShown() {
  return React.useSyncExternalStore(
    startupController.subscribe,
    startupController.isShown,
    startupController.isShown,
  );
}

export { deviceUtils, startupController, useStartupShown };
