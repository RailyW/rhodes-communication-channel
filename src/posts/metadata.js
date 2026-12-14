import { readEtag, readSetting, writeSetting } from "../startup/settings";
import { requestMetadata } from "./requests";

// 读取分类与表情，校验本地缓存。
let userQueryKey = ["auth", "current-user"],
  categoryCacheKey = "ricc:category-cache:v1";
function isCategoryObject(e) {
  return "object" == typeof e && null !== e;
}
function isCategory(e) {
  return (
    isCategoryObject(e) &&
    Number.isSafeInteger(e.id) &&
    Number(e.id) > 0 &&
    "string" == typeof e.name &&
    Number.isFinite(e.sortOrder)
  );
}
function isCategoryList(e) {
  return Array.isArray(e) && e.every(isCategory);
}
function isCategoryCache(e) {
  return (
    isCategoryObject(e) &&
    1 === e.version &&
    (null === e.etag || "string" == typeof e.etag) &&
    isCategoryList(e.categories)
  );
}
async function loadCategories() {
  let e = readSetting(categoryCacheKey, isCategoryCache, undefined);
  try {
    var t, n;
    let r = await requestMetadata("/api/categories", {
      acceptedStatuses: [304],
      headers: (null == e ? undefined : e.etag)
        ? {
            "If-None-Match": e.etag,
          }
        : undefined,
    });
    if (304 === r.status) {
      if (e)
        return {
          categories: e.categories,
        };
      throw Error("Category endpoint returned 304 without a local cache");
    }
    if (
      ((t = r.data),
      !(
        isCategoryObject(t) &&
        0 === t.code &&
        isCategoryObject(t.data) &&
        isCategoryList(t.data.categories)
      ))
    )
      throw Error("Category endpoint returned an invalid response");
    let i = r.data.data;
    n = {
      version: 1,
      etag: readEtag(r.headers),
      categories: i.categories,
    };
    writeSetting(categoryCacheKey, n, undefined);
    return i;
  } catch (t) {
    if (e)
      return {
        categories: e.categories,
      };
    throw t;
  }
}
let categoryQueryKey = ["categories"],
  emojiCacheKey = "ricc:emoji-cache:v1",
  emojiCode = /^[a-zA-Z0-9_-]{2,32}$/;
function isEmojiObject(e) {
  return "object" == typeof e && null !== e;
}
function isEmojiList(e) {
  return (
    !!isEmojiObject(e) &&
    Object.entries(e).every((e) => {
      let [t, n] = e;
      return (
        emojiCode.test(t) &&
        (function (e) {
          if ("string" != typeof e || 0 === e.length) return false;
          try {
            let t = new URL(e);
            return "https:" === t.protocol || "http:" === t.protocol;
          } catch (e) {
            return false;
          }
        })(n)
      );
    })
  );
}
function isEmojiCache(e) {
  return (
    isEmojiObject(e) &&
    1 === e.version &&
    (null === e.etag || "string" == typeof e.etag) &&
    isEmojiList(e.emojis)
  );
}
async function loadEmojis() {
  let e = readSetting(emojiCacheKey, isEmojiCache, undefined);
  try {
    var t, n;
    let r = await requestMetadata("/api/emojis", {
      acceptedStatuses: [304],
      headers: (null == e ? undefined : e.etag)
        ? {
            "If-None-Match": e.etag,
          }
        : undefined,
    });
    if (304 === r.status) {
      if (e) return e.emojis;
      throw Error("Emoji endpoint returned 304 without a local cache");
    }
    if (
      ((t = r.data),
      !(isEmojiObject(t) && 0 === t.code && isEmojiObject(t.data) && isEmojiList(t.data.emojis)))
    )
      throw Error("Emoji endpoint returned an invalid response");
    let i = r.data.data.emojis;
    n = {
      version: 1,
      etag: readEtag(r.headers),
      emojis: i,
    };
    writeSetting(emojiCacheKey, n, undefined);
    return i;
  } catch (t) {
    if (e) return e.emojis;
    throw t;
  }
}
const emojiQueryKey = ["emojis"];
const nicknameSuffix = /#\d+$/,
  defaultOptions = {};
export {
  categoryCacheKey,
  categoryQueryKey,
  defaultOptions,
  emojiCacheKey,
  emojiQueryKey,
  isCategoryCache,
  isEmojiCache,
  loadCategories,
  loadEmojis,
  nicknameSuffix,
  userQueryKey,
};
