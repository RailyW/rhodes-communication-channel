// 本地配置和素材索引缓存的读取、校验与写入。
function getStorage() {
  try {
    return "u" < typeof window ? null : window.localStorage;
  } catch (e) {
    return null;
  }
}
function readSetting(e, t) {
  let n = arguments.length > 2 && undefined !== arguments[2] ? arguments[2] : getStorage();
  if (!n) return null;
  try {
    let r = n.getItem(e);
    if (!r) return null;
    let i = JSON.parse(r);
    if (t(i)) return i;
    n.removeItem(e);
  } catch (e) {}
  return null;
}
function writeSetting(e, t) {
  let n = arguments.length > 2 && undefined !== arguments[2] ? arguments[2] : getStorage();
  if (n)
    try {
      n.setItem(e, JSON.stringify(t));
    } catch (e) {}
}
function readEtag(e) {
  var t;
  if ("object" != typeof e || null === e) return null;
  let n = null != (t = e.etag) ? t : e.ETag;
  return "string" == typeof n && n.length > 0 ? n : null;
}

export { getStorage, readEtag, readSetting, writeSetting };
