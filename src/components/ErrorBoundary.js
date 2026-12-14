import { loadModule } from "../vendor/runtime";
import React from "react";
import {
  captureException,
  diagnosticsLogger,
  getClient,
  isErrorLike,
  showReportDialog,
  withScope,
} from "../vendor/diagnostics";

// 隔离子树异常并显示原版回退界面。
loadModule(6679);
loadModule(4674);
let debugEnabled = "u" < typeof __SENTRY_DEBUG__ || __SENTRY_DEBUG__,
  initialErrorState = {
    componentStack: null,
    error: null,
    eventId: null,
  };
class ErrorBoundary extends React.Component {
  constructor(e) {
    super(e);
    ErrorBoundary.prototype.__init.call(this);
    this.state = initialErrorState;
    this._openFallbackReportDialog = true;
    const t = getClient();
    t &&
      t.on &&
      e.showDialog &&
      ((this._openFallbackReportDialog = false),
      t.on("afterSendEvent", (t) => {
        t.type ||
          t.event_id !== this._lastEventId ||
          showReportDialog({
            ...e.dialogOptions,
            eventId: this._lastEventId,
          });
      }));
  }
  componentDidCatch(e, { componentStack: t }) {
    let { beforeCapture, onError, showDialog, dialogOptions } = this.props;
    withScope((a) => {
      let s;
      if (null !== (s = React.version.match(/^([^.]+)/)) && parseInt(s[0]) >= 17 && isErrorLike(e)) {
        let n,
          r = Error(e.message);
        r.name = `React ErrorBoundary ${e.name}`;
        r.stack = t;
        n = new WeakMap();
        (function e(t, r) {
          if (!n.has(t)) {
            if (t.cause) return (n.set(t, true), e(t.cause, r));
            t.cause = r;
          }
        })(e, r);
      }
      beforeCapture && beforeCapture(a, e, t);
      let u = captureException(e, {
        captureContext: {
          contexts: {
            react: {
              componentStack: t,
            },
          },
        },
        mechanism: {
          handled: !!this.props.fallback,
        },
      });
      onError && onError(e, t, u);
      showDialog &&
        ((this._lastEventId = u),
        this._openFallbackReportDialog &&
          showReportDialog({
            ...dialogOptions,
            eventId: u,
          }));
      this.setState({
        error: e,
        componentStack: t,
        eventId: u,
      });
    });
  }
  componentDidMount() {
    let { onMount } = this.props;
    onMount && onMount();
  }
  componentWillUnmount() {
    let { error, componentStack, eventId } = this.state,
      { onUnmount } = this.props;
    onUnmount && onUnmount(error, componentStack, eventId);
  }
  __init() {
    this.resetErrorBoundary = () => {
      let { onReset } = this.props,
        { error, componentStack, eventId } = this.state;
      onReset && onReset(error, componentStack, eventId);
      this.setState(initialErrorState);
    };
  }
  render() {
    let { fallback, children } = this.props,
      n = this.state;
    if (n.error) {
      let t;
      return ((t =
        "function" == typeof fallback
          ? fallback({
              error: n.error,
              componentStack: n.componentStack,
              resetError: this.resetErrorBoundary,
              eventId: n.eventId,
            })
          : fallback),
      React.isValidElement(t))
        ? t
        : (fallback &&
            debugEnabled &&
            diagnosticsLogger.warn("fallback did not produce a valid ReactElement"),
          null);
    }
    return "function" == typeof children ? children() : children;
  }
}
var noticeClass = "qDXYAt";

export { ErrorBoundary, noticeClass };
