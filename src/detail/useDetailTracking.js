import React from "react";
import { notificationApi } from "../bridge/runtime";
// 跟踪详情阶段，打开完成后才记录曝光及滚动。
export function useDetailTracking(options) {
  let {
      selection: selection,
      detail,
      phase,
      isPreview,
      isPlaceholderData: isPlaceholderData,
      tracking: tracking,
    } = options,
    notifications = (0, notificationApi.v$)();
  React.useEffect(() => {
    notifications &&
      (null == notifications ||
        notifications.recordEvent(
          notificationApi.E4.TransitionPhase,
          {
            measuring: 0,
            moving: 1,
            handoff: 2,
            open: 4,
            unsettling: 5,
            handback: 6,
            returning: 7,
            exited: 8,
          }[phase],
        ));
  }, [phase, notifications]);
  let [trackingReady, l] = React.useState(false),
    c = React.useRef(null);
  React.useEffect(() => {
    isPreview ||
      trackingReady ||
      "open" !== phase ||
      !detail ||
      isPlaceholderData ||
      (tracking.enterDetail(detail), l(true));
  }, [detail, isPlaceholderData, isPreview, phase, tracking, trackingReady]);
  let f = React.useCallback(() => {
    tracking.markFullTextRead(selection.id);
  }, [selection.id, tracking]);
  React.useEffect(() => {
    if (!trackingReady) return;
    let e = window.requestAnimationFrame(() => {
      let e = c.current;
      e && e.scrollHeight <= e.clientHeight + 1 && f();
    });
    return () => window.cancelAnimationFrame(e);
  }, [f, trackingReady]);
  let handleDetailScroll = React.useCallback(
      (e) => {
        null == notifications || notifications.recordScroll(1);
        let t = e.currentTarget;
        t.scrollTop + t.clientHeight >= t.scrollHeight - 1 && f();
      },
      [f, notifications],
    ),
    handleAudioStart = React.useCallback(
      (e, n) => {
        null == notifications || notifications.recordEvent(notificationApi.E4.AudioStart);
        isPreview || tracking.trackAudioStart(selection.id, e, n);
      },
      [isPreview, selection.id, tracking, notifications],
    ),
    p = React.useCallback(
      (e, n) => {
        null == notifications || notifications.recordEvent(notificationApi.E4.AudioEnd);
        isPreview || tracking.trackAudioEnd(selection.id, e, n);
      },
      [isPreview, selection.id, tracking, notifications],
    ),
    handleAudioToggle = React.useCallback(
      (e) => {
        isPreview || tracking.trackAudioClick(selection.id, e);
      },
      [isPreview, selection.id, tracking],
    ),
    handleImageExposed = React.useCallback(
      (e) => {
        null == notifications || notifications.recordEvent(notificationApi.E4.ImageChange, e);
        isPreview || tracking.exposePicture(selection.id, e);
      },
      [isPreview, selection.id, tracking, notifications],
    ),
    handleImageClick = React.useCallback(
      (e) => {
        isPreview || tracking.trackPictureClick(selection.id, e);
      },
      [isPreview, selection.id, tracking],
    ),
    trackFavorite = React.useCallback(
      (e) => {
        !isPreview && detail && tracking.trackFavorite(detail, e);
      },
      [detail, isPreview, tracking],
    );
  return {
    detailScrollRef: c,
    finishDetailTracking: React.useCallback(() => {
      trackingReady && detail && (tracking.exitDetail(detail), l(false));
    }, [detail, tracking, trackingReady]),
    handleAudioEnd: p,
    handleAudioStart: handleAudioStart,
    handleAudioToggle: handleAudioToggle,
    handleDetailScroll: handleDetailScroll,
    handleImageClick: handleImageClick,
    handleImageExposed: handleImageExposed,
    trackingReady: trackingReady,
    trackFavorite: trackFavorite,
  };
}
