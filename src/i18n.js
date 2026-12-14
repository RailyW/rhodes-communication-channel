import { loadModule } from "./vendor/runtime";

// 频道文案与错误码。缺失的翻译沿用中文回退。
let w, oR;
var messages = JSON.parse(
  '{"app.empty":"此分类暂时没有内容","categoryPicker.all":"全部","categoryPicker.favorites":"我的赞","noteCard.likeCountText":"{count}人点赞了此帖","noteCard.favoriteEmptyText":"点赞","noteCard.likedUsersOnlyText":"{users}点赞了此帖","noteCard.favoritedSuffix":"点赞了此帖","noteCard.selfUsernameFallback":"博士","noteCard.compactCountText":"{count}人点赞","noteCard.compactOverflowText":"{users}等{count}人点赞","noteCard.compactOverflowSuffixText":"等{count}人点赞","loading.networkError":"网络异常，请您检查当前网络环境是否正常\\n错误码：{code}","loading.endMessage":"- 已经到底啦 -","noteDetail.loading":"加载中...","noteDetail.unavailable":"该帖子已删除或暂不可用","noteDetail.loadFailed":"详情加载失败，请稍后重试","noteDetail.musicLoadFailed":"连接动态频道失败","pullRefresh.updated":"更新了帖文","pullRefresh.latest":"已经是最新啦","pullRefresh.failed":"连接动态频道失败"}',
);
loadModule(522);
loadModule(512);
let messageKeys = [
  "app.empty",
  "categoryPicker.all",
  "categoryPicker.favorites",
  "noteCard.likeCountText",
  "noteCard.favoriteEmptyText",
  "noteCard.likedUsersOnlyText",
  "noteCard.favoritedSuffix",
  "noteCard.selfUsernameFallback",
  "noteCard.compactCountText",
  "noteCard.compactOverflowText",
  "noteCard.compactOverflowSuffixText",
  "loading.networkError",
  "loading.endMessage",
  "noteDetail.loading",
  "noteDetail.unavailable",
  "noteDetail.loadFailed",
  "noteDetail.musicLoadFailed",
  "pullRefresh.updated",
  "pullRefresh.latest",
  "pullRefresh.failed",
];
var messageTree = JSON.parse(
  '{"app":{"empty":"此分类暂时没有内容"},"categoryPicker":{"all":"全部","favorites":"我的赞","mine":"我发布的"},"preview":{"badge":"预览","loadFailed":"草稿预览加载失败，请返回管理端重新打开"},"noteCard":{"likeCountText":"{count}人点赞了此帖","favoriteEmptyText":"点赞","likedUsersOnlyText":"{users}点赞了此帖","favoritedSuffix":"点赞了此帖","selfFavoritedName":"Dr.{username}","selfUsernameFallback":"博士","compactCountText":"{count}人点赞","compactOverflowText":"{users}等{count}人点赞","compactOverflowSuffixText":"等{count}人点赞"},"loading":{"initialLabel":"Loading","networkError":"网络异常，请您检查当前网络环境是否正常\\n错误码：{code}","placeholderLine1":"LINK UP AND LIVE REAL.","placeholderLine2":"INTRODUCING THE RHODES ISLAND COMMUNICATION CHANNEL (RICC): THE ULTIMATE SOLUTION TO OUR OPERATORS\' DEMAND FOR SOCIAL CONNECTION.","placeholderLine3":"ACCESS NOW","endMessage":"- 已经到底啦 -"},"noteDetail":{"loading":"加载中...","unavailable":"该帖子已删除或暂不可用","loadFailed":"详情加载失败，请稍后重试","musicLoadFailed":"连接动态频道失败"},"pullRefresh":{"updated":"更新了帖文","latest":"已经是最新啦","failed":"连接动态频道失败"},"mock":{"categories":{"pic":"图片","text":"文字","music":"音乐"},"author":"阿米娅","reader":"博士","content":"本地测试帖子，用于检查列表、详情转场、媒体加载和点赞状态。加载中与加载失败场景使用真实的媒体请求。","scenes":{"portrait":"图片 \xb7 竖图正常加载","text":"文字 \xb7 正常封面","music":"音乐 \xb7 正常播放","gallery":"图片 \xb7 横图与多图切换","longText":"文字 \xb7 这是一条用于检查长标题换行与详情交接的测试帖子","musicVariant":"音乐 \xb7 另一种流体封面","loading":"图片 \xb7 持续加载中（120 秒超时）","failed":"图片 \xb7 加载失败","slow":"图片 \xb7 慢速加载（3 秒）","textFailed":"文字 \xb7 背景加载失败","musicFailed":"音乐 \xb7 音频加载失败","musicLoading":"音乐 \xb7 音频加载中"}}}',
);
function lookupMessage(e, t) {
  let n = null == e ? undefined : e[t];
  return "string" == typeof n && n.trim() ? n : undefined;
}
let translations =
    ((oR = {
      "zh-cn": messages,
      "zh-tw": {},
      "en-us": {},
      "ja-jp": {},
      "ko-kr": {},
    }),
    (w = "zh-cn"),
    {
      setLanguage(e) {
        w = e;
      },
      get(e, t) {
        var n;
        let r = messageKeys.some((t) => t === e)
            ? null != (n = lookupMessage(oR[w], e))
              ? n
              : lookupMessage(oR["zh-cn"], e)
            : undefined,
          i =
            null != r
              ? r
              : (function (e) {
                  let t = messageTree;
                  for (let n of e.split(".")) {
                    if ("object" != typeof t || null === t) return e;
                    let r = Object.getOwnPropertyDescriptor(t, n);
                    t = null == r ? undefined : r.value;
                  }
                  return "string" == typeof t ? t : e;
                })(e);
        return t
          ? i.replace(/\{(\w+)\}/g, (e, n) =>
              Object.getOwnPropertyDescriptor(t, n) ? String(t[n]) : "{".concat(n, "}"),
            )
          : i;
      },
    }),
  ErrorCode = {
    INVALID_U8_TOKEN: 1001,
    REQUIRED_STAGE_NOT_CLEARED: 1002,
    PROGRESS_UNAVAILABLE: 1003,
    REQUEST_FAILED: 1004,
    OUTSIDE_GAME: 1005,
  };

export { ErrorCode, translations };
