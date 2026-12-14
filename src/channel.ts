import type { Draft, Post, PostPage, Work } from "./posts/types";

// 点赞记录只保存动态的 ID。访客首次打开时忽略快照里的个人点赞，保留原有干员名单。
const favoriteKey = "ricc:favorites:v1";
function readFavorites(): Set<string> {
  try {
    const ids = JSON.parse(localStorage.getItem(favoriteKey) || "[]");
    return new Set(Array.isArray(ids) ? ids : []);
  } catch {
    // 浏览器禁用存储或旧值损坏时，仍可在当前页面使用点赞。
    return new Set();
  }
}

// 上传前只在预览里画一张灰底卡片。它不会出现在候选项，也不能用于发布和下载。
const emptyPicture = {
  url:
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="100%" height="100%" fill="#dde4e5"/></svg>',
    ),
  ratio: 4 / 3,
};

// 将输入转换为频道现有字段。标签使用与频道原文相同的颜色标记，详情和缩略卡片共用正文。
function composeLocal(draft: Draft): Post {
  const {
    name,
    avatar,
    type,
    picture = emptyPicture,
    text,
    tags,
    title,
    dark,
    background,
    liked,
  } = draft;
  const isText = type === "text";
  const preset = draft.useCustomCover
    ? { ...background, backgroundUrl: draft.customCover!, renderedCover: draft.customCover! }
    : background;
  const labels = tags.map((tag) => "#" + tag);
  const content = [text.trim(), labels.length ? "[c=#5e5e5e]" + labels.join(" ") + "[/c]" : ""]
    .filter(Boolean)
    .join("\n");
  return {
    id: "creator-preview",
    type,
    content,
    author: { name: name.trim() || "博士", avatar },
    title: isText ? title : "",
    coverUrl: isText ? preset!.renderedCover : picture.url,
    coverParams: isText ? { ...preset!, type: "text", coordinateText: title } : null,
    coverAspectRatio: isText ? 1308 / 899 : Math.max(0.58, Math.min(picture.ratio, 2.4)),
    displayParams: { authorNameColor: dark ? "#303638" : "#ffffff" },
    assets: isText ? [] : [{ type: "image", url: picture.url }],
    likedBy: [],
    categories: [],
    isFavorited: liked ?? false,
    isNew: false,
  };
}

// 只保存可重新编辑的表单、首次发布时间和发布时的官方首条 ID。
// 图片已在编辑器中转为 data URL，存入 IndexedDB，不把图片或正文写进 localStorage。
const works = new Map<string, Work & { post: Post }>();
const database = new Promise<IDBDatabase>((resolve, reject) => {
  const request = indexedDB.open("ricc-creator", 1);
  request.onupgradeneeded = () => request.result.createObjectStore("works", { keyPath: "id" });
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

// 等待事务真正提交再更新列表。禁用存储时仍可浏览官方动态和导出卡片。
async function readWorks(): Promise<Work[]> {
  const db = await database;
  return new Promise((resolve, reject) => {
    const request = db.transaction("works").objectStore("works").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function writeWork(work: Work): Promise<void> {
  const db = await database;
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("works", "readwrite");
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    transaction.objectStore("works").put(work);
  });
}

// 官方数组本身就是顺序。每组作品插在发布当时所见的第一条官方动态之前，
// 同组内新作品在前。若对应动态已经消失，保留作品并放在列表尾部。
function mergeFeed(official: Post[]) {
  const groups = new Map<string | null, Post[]>();
  const ids = new Set(official.map((post) => post.id));
  const local = [...works.values()].sort((a, b) => b.publishedAt - a.publishedAt);
  for (const work of local) {
    const key = work.beforeId !== null && ids.has(work.beforeId) ? work.beforeId : null;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(work.post);
  }
  const posts: Post[] = [];
  for (const post of official) {
    posts.push(...(groups.get(post.id) || []), post);
  }
  return posts.concat(groups.get(null) || []);
}

function setFavorite(post: Post, favorite: boolean) {
  post.isFavorited = favorite;
  const ids = readFavorites();
  if (favorite) ids.add(post.id);
  else ids.delete(post.id);
  try {
    localStorage.setItem(favoriteKey, JSON.stringify([...ids]));
  } catch {
    // 禁用存储时继续使用本页点赞状态。
  }
}

const snapshot = Promise.all([
  fetch("./data/posts.json", { cache: "no-store" }).then((response): Promise<PostPage> =>
    response.json(),
  ),
  readWorks().catch((error) => {
    console.warn("无法读取本地作品", error.name);
    return [];
  }),
]).then(([data, records]) => {
  const favorites = readFavorites();
  for (const post of data.posts) post.isFavorited = favorites.has(post.id);
  for (const work of records) {
    const post = {
      ...composeLocal(work.draft),
      id: work.id,
      publishedAt: work.publishedAt,
      isFavorited: favorites.has(work.id),
    };
    works.set(work.id, { ...work, post });
  }
  return data;
});

export const channel = {
  composeLocal,
  work(id: string) {
    return works.get(id);
  },

  // 新建时记录位置与时间，之后再次保存始终覆盖同一条记录，不会把旧作品顶到最前面。
  async saveLocal(id: string, draft: Draft) {
    const { posts } = await snapshot;
    const previous = works.get(id);
    const { liked = false, ...fields } = draft;
    const work = {
      id,
      draft: fields,
      beforeId: previous ? previous.beforeId : (posts[0]?.id ?? null),
      publishedAt: previous?.publishedAt ?? Date.now(),
    };
    await writeWork(work);
    const post = { ...composeLocal(fields), id, publishedAt: work.publishedAt, isFavorited: liked };
    works.set(id, { ...work, post });
    if (liked !== (previous?.post.isFavorited ?? false)) setFavorite(post, liked);
  },

  // 先合并再筛选，保持「我的赞」中官方和个人作品的相对顺序。
  async list({ category }: { category: string | number }) {
    const data = await snapshot;
    const posts = mergeFeed(data.posts).filter((post) => {
      if (category === "all") return true;
      if (category === "mine") return works.has(post.id);
      if (category === "favorites") return post.isFavorited;
      return post.categories.some((id) => String(id) === String(category));
    });
    return { ...data, posts: structuredClone(posts) };
  },

  // 将本地映射转成原版需要的绝对地址。刷新即可加载新索引。
  async metadata(path: string) {
    const key = path.endsWith("/categories") ? "categories" : "emojis";
    const response = await fetch("./data/" + key + ".json", { cache: "no-store" });
    const items = await response.json();
    if (key === "emojis") {
      for (const code of Object.keys(items)) items[code] = new URL(items[code], document.baseURI).href;
    }
    const data = { [key]: items };
    return { status: 200, headers: {}, data: { code: 0, data } };
  },

  // 原版点赞队列用 favorited 校验操作结果，列表数据则使用 isFavorited。
  async change(path: string, favorite: boolean) {
    const data = await snapshot;
    // 原版通过同一请求入口报告已读，已读不改变点赞或发布记录。
    if (path === "/api/posts/mark-read") return { ok: true };
    const id = decodeURIComponent(path.split("/")[3]);
    const post = works.get(id)?.post ?? data.posts.find((item) => item.id === id);
    if (!post) throw Error("未找到要点赞的动态");
    setFavorite(post, favorite);
    return { favorited: favorite };
  },
};
