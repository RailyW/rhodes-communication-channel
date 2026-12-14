// 页面只读取本目录的抓包快照。收藏状态仅在当前页面内存中保留。
const snapshot = fetch('./data/posts.json', { cache: 'no-store' }).then(response => response.json());

window.channel = {
  // 只修改标签页中的对象，刷新后自动清空。图片和文字不写入服务器或浏览器存储。
  async saveLocal(post) {
    const data = await snapshot;
    const index = data.posts.findIndex(item => item.id === post.id);
    if (index < 0) data.posts.unshift(post);
    else data.posts[index] = post;
  },

  // 原版请求全部或收藏列表。返回副本，避免组件更新影响快照。
  async list({ category }) {
    const data = await snapshot;
    const posts = data.posts.filter(post => {
      if (category === 'all') return true;
      if (category === 'favorites') return post.isFavorited;
      return post.categories.some(id => String(id) === String(category));
    });
    return { ...data, posts: structuredClone(posts) };
  },

  // 将本地映射转成原版需要的绝对地址。刷新即可加载新索引。
  async metadata(path) {
    const key = path.endsWith('/categories') ? 'categories' : 'emojis';
    const response = await fetch('./data/' + key + '.json', { cache: 'no-store' });
    const items = await response.json();
    if (key === 'emojis') {
      for (const code of Object.keys(items)) items[code] = new URL(items[code], document.baseURI).href;
    }
    const data = { [key]: items };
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
