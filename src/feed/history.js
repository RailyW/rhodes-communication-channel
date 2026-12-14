import { ChannelError } from "../vendor/http";

// 记录详情历史，控制分类切换的进入和退出。
class DetailHistory {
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
    this.generation++;
    this.targetKey = null;
    undefined !== this.timer && clearTimeout(this.timer);
    this.timer = undefined;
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
      o instanceof ChannelError &&
      ((undefined !== o.status && o.status >= 500 && o.status < 600) ||
        (undefined === o.status && -1 === o.code)) &&
      undefined !== i
        ? (this.timer = setTimeout(() => {
            this.timer = undefined;
            this.attempt(e, t, n, r + 1);
          }, i))
        : this.reportError(o);
    }
  }
  constructor(submit, reportError) {
    this.submit = submit;
    this.reportError = reportError;
    this.timer = undefined;
    this.uid = null;
    this.targetKey = null;
    this.generation = 0;
    this.completed = new Set();
    this.pending = new Map();
  }
}
// 选中分类先变化，待原列表退出后再切换查询，防止新卡片套用离场动画。
function initialCategory(category) {
  return {
    selectedCategory: category,
    queryCategory: category,
    phase: "idle",
    entryVersion: 0,
  };
}
function categoryReducer(state, action) {
  switch (action.type) {
    case "select":
      if ("idle" !== state.phase || action.category === state.selectedCategory) return state;
      return { ...state, selectedCategory: action.category, phase: "leaving" };
    case "finishContentExit":
      if ("leaving" !== state.phase) return state;
      return { ...state, queryCategory: state.selectedCategory, phase: "loading" };
    case "finishLoading":
      if ("loading" !== state.phase) return state;
      return { ...state, phase: "entering" };
    case "refreshComplete":
      if (!action.hasNewPosts || "idle" !== state.phase || action.category !== state.selectedCategory)
        return state;
      return { ...state, phase: "settling" };
    case "finishRefreshSettle":
      if ("settling" !== state.phase) return state;
      return { ...state, phase: "entering", entryVersion: state.entryVersion + 1 };
    case "finishEntry":
      if ("entering" !== state.phase) return state;
      return { ...state, phase: "idle" };
  }
}

export { DetailHistory, categoryReducer, initialCategory };
