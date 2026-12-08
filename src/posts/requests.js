async function requestPosts(e, t) {
  return window.channel.list(t);
}
async function requestMetadata(e) {
  return window.channel.metadata(e);
}
async function addFavorite(e, t) {
  return window.channel.change(e, true);
}
async function removeFavorite(e) {
  return window.channel.change(e, false);
}

