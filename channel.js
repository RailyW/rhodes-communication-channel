// 页面只读取本目录的抓包快照。收藏状态仅在当前页面内存中保留。
const snapshot = fetch('./posts.json').then(response => response.json());

window.channel = {
  // 原版请求全部或收藏列表。返回副本，避免组件更新影响快照。
  async list({ category }) {
    const data = await snapshot;
    const posts = category === 'all' ? data.posts : data.posts.filter(post => post.isFavorited);
    return { ...data, posts: structuredClone(posts) };
  },

  // 分类与表情请求在抓包中均为缓存响应，先使用原版内置分类和首屏表情。
  metadata(path) {
    const data = path.endsWith('/categories')
      ? { categories: [] }
      : { emojis: { Pwly: new URL('media/Pwly.png', location.href).href } };
    return { status: 200, headers: {}, data: { code: 0, data } };
  },

  // 收藏写入内存，已读通知直接在本地完成。
  async change(path, favorite) {
    const data = await snapshot;
    const post = data.posts.find(item => path === '/api/posts/' + item.id + '/favorite');
    if (post) post.isFavorited = favorite;
    return { ok: true, isFavorited: favorite };
  }
};
