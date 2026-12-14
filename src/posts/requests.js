import { channel } from "../channel";

// 读写同源快照和本地点赞，保留原查询层的返回结构。
async function requestPosts(e, t) {
  return channel.list(t);
}
async function requestMetadata(e) {
  return channel.metadata(e);
}
async function addFavorite(e, t) {
  return channel.change(e, true);
}
async function removeFavorite(e) {
  return channel.change(e, false);
}

export { addFavorite, removeFavorite, requestMetadata, requestPosts };
