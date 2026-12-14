// 浏览器只保存公开动态的 ID。访客首次打开时忽略快照里的个人点赞，保留原有干员名单。
const favoriteKey = 'ricc:favorites:v1';
function readFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
    return new Set(Array.isArray(ids) ? ids : []);
  } catch {
    // 浏览器禁用存储或旧值损坏时，仍可在当前页面使用点赞。
    return new Set();
  }
}

const snapshot = fetch('./data/posts.json', { cache: 'no-store' })
  .then(response => response.json())
  .then(data => {
    const favorites = readFavorites();
    for (const post of data.posts) post.isFavorited = favorites.has(post.id);
    return data;
  });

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

  // 原版点赞队列用 favorited 校验操作结果，列表数据则使用 isFavorited。
  async change(path, favorite) {
    const data = await snapshot;
    const post = data.posts.find(item => path === '/api/posts/' + encodeURIComponent(item.id) + '/favorite');
    if (!post) throw Error('未找到要点赞的动态');
    post.isFavorited = favorite;

    // 自创动态与其点赞随页面释放。公开动态在写入前读取最新集合，保留其他标签页的操作。
    if (!post.id.startsWith('local-')) {
      const ids = readFavorites();
      if (favorite) ids.add(post.id);
      else ids.delete(post.id);
      try {
        localStorage.setItem(favoriteKey, JSON.stringify([...ids]));
      } catch {
        // 禁用存储或空间不足时继续使用本页快照，避免原版队列回滚本次点赞。
      }
    }
    return { favorited: favorite };
  }
};
