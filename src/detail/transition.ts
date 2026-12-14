// 详情开合状态机。交接时由过渡层和真实内容轮流接管画面。
export type DetailPhase =
  "measuring" | "moving" | "handoff" | "open" | "unsettling" | "handback" | "returning" | "exited";
export type DetailAction =
  | "START_MOVE"
  | "FINISH_MOVE"
  | "FINISH_HANDOFF"
  | "REQUEST_CLOSE"
  | "START_HANDBACK"
  | "START_RETURN"
  | "FINISH_RETURN"
  | "OPEN_IMMEDIATELY"
  | "EXIT_IMMEDIATELY";

function isDetailClosing(phase: DetailPhase) {
  return "unsettling" === phase || "handback" === phase || "returning" === phase || "exited" === phase;
}
// 只接受当前阶段允许的事件，重复到达的 transitionend 不应倒退画面。
function detailTransitionReducer(phase: DetailPhase, action: { type: DetailAction }): DetailPhase {
  switch (action.type) {
    case "START_MOVE":
      return "measuring" === phase ? "moving" : phase;
    case "FINISH_MOVE":
      return "moving" === phase ? "handoff" : phase;
    case "FINISH_HANDOFF":
      return "handoff" === phase ? "open" : phase;
    case "REQUEST_CLOSE":
      return "open" === phase ? "unsettling" : phase;
    case "START_HANDBACK":
      return "unsettling" === phase ? "handback" : phase;
    case "START_RETURN":
      return "handback" === phase ? "returning" : phase;
    case "FINISH_RETURN":
      return "returning" === phase ? "exited" : phase;
    case "OPEN_IMMEDIATELY":
      return isDetailClosing(phase) ? phase : "open";
    case "EXIT_IMMEDIATELY":
      return "exited";
  }
}

export { detailTransitionReducer, isDetailClosing };
