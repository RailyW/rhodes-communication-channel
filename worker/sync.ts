import { metadata, posts, type Env } from "./data";
import { channel, clean, copyMedia, SyncError, type Sources } from "./upstream";

type Stage = {
  id: string;
  categories: unknown[];
  emojis: Record<string, string>;
  items: any[];
  sources: Sources;
  cursors: string[];
  more: boolean;
  offset: number;
  uploaded: number;
};
function save(db: D1Database, key: string, value: unknown) {
  return db
    .prepare("INSERT OR REPLACE INTO metadata VALUES (?,?)")
    .bind(key, JSON.stringify(value));
}

async function fetchPage(stage: Stage, token: string) {
  const query = new URLSearchParams({ category: "all", limit: "20" });
  const cursor = stage.cursors.at(-1);
  if (cursor) query.set("cursor", cursor);
  const page = await channel("posts?" + query, token);
  if (!Array.isArray(page.posts) || typeof page.hasMore !== "boolean")
    throw new SyncError("动态列表格式异常");
  for (const post of page.posts) {
    if (
      !post?.id ||
      !post.author?.name ||
      !["text", "music", "pic"].includes(post.type) ||
      typeof post.content !== "string" ||
      !Array.isArray(post.assets) ||
      !Array.isArray(post.categories)
    )
      throw new SyncError("动态字段异常，保留原数据");
    // 个人账户状态不公开，发布时沿用展示站原快照的收藏基准。
    stage.items.push(
      clean({ ...post, isFavorited: false, isNew: false }, stage.sources),
    );
  }
  stage.more = page.hasMore;
  if (stage.more) {
    if (
      typeof page.nextCursor !== "string" ||
      !page.nextCursor ||
      stage.cursors.includes(page.nextCursor)
    )
      throw new SyncError("分页游标缺失或重复");
    stage.cursors.push(page.nextCursor);
  }
}

async function publish(env: Env, stage: Stage) {
  const db = env.DB,
    old = await posts(db);
  const previous = new Map(old.map((p) => [p.id, p]));
  const ordered = new Map<string, any>();
  for (const p of stage.items) {
    p.isFavorited = previous.get(p.id)?.isFavorited ?? false;
    ordered.set(p.id, p);
  }
  let added = 0,
    updated = 0;
  for (const [id, p] of ordered) {
    if (!previous.has(id)) added++;
    else if (JSON.stringify(p) !== JSON.stringify(previous.get(id))) updated++;
  }
  for (const p of old) if (!ordered.has(p.id)) ordered.set(p.id, p);
  const authors: any[] = (await metadata(db, "authors")) ?? [];
  const backgrounds: any[] = (await metadata(db, "backgrounds")) ?? [];
  const music: any[] = (await metadata(db, "music")) ?? [];
  function unique(list: any[], entry: any) {
    if (!list.some((x) => JSON.stringify(x) === JSON.stringify(entry)))
      list.push(entry);
  }
  for (const p of ordered.values()) {
    for (const person of [p.author, ...(p.likedBy ?? [])]) {
      if (!person?.name || !person.avatar) continue;
      let row = authors.find((x) => x.name === person.name);
      if (!row) authors.push((row = { name: person.name, avatars: [] }));
      if (!row.avatars.includes(person.avatar)) row.avatars.push(person.avatar);
    }
    if (p.type === "text") {
      const { coordinateText, type, ...preset } = p.coverParams ?? {};
      unique(backgrounds, { ...preset, renderedCover: p.coverUrl });
    }
    for (const a of p.assets)
      if (a.type === "music")
        unique(music, { ...a, ...p.coverParams, title: p.title });
  }
  const emojis = { ...(await metadata(db, "emojis")), ...stage.emojis };
  const status = {
    time: new Date().toISOString(),
    total: ordered.size,
    added,
    updated,
    uploaded: stage.uploaded,
    emojis: Object.keys(emojis).length,
    categories: stage.categories.length,
  };
  // 所有必需素材就绪后一次发布。分组绑定 JSON，避免逐条消耗 D1 查询次数。
  const rows = [...ordered.values()],
    writes: D1PreparedStatement[] = [];
  for (let i = 0; i < rows.length; i += 30) {
    writes.push(
      db
        .prepare(
          `INSERT OR REPLACE INTO posts(id,sort_order,payload)
      SELECT json_extract(value,'$.id'),key+?,value FROM json_each(?)`,
        )
        .bind(i, JSON.stringify(rows.slice(i, i + 30))),
    );
  }
  await db.batch([
    ...writes,
    save(db, "categories", stage.categories),
    save(db, "emojis", emojis),
    save(db, "authors", authors),
    save(db, "backgrounds", backgrounds),
    save(db, "music", music),
    save(db, "status", status),
    db.prepare("DELETE FROM metadata WHERE key='stage'"),
  ]);
  return { done: true, status };
}

export async function sync(env: Env, token: string, id?: string) {
  let stage: Stage;
  if (!id) {
    const categories = (await channel("categories", token)).categories;
    const emojis = (await channel("emojis", token)).emojis;
    if (
      !Array.isArray(categories) ||
      !emojis ||
      Array.isArray(emojis) ||
      typeof emojis !== "object"
    )
      throw new SyncError("分类或表情格式异常");
    const sources: Sources = {};
    stage = {
      id: crypto.randomUUID(),
      sources,
      categories: clean(categories, sources),
      emojis: clean(emojis, sources),
      items: [],
      more: true,
      cursors: [],
      offset: 0,
      uploaded: 0,
    };
    if (
      Object.values(stage.emojis).some((path) => !Object.hasOwn(sources, path))
    )
      throw new SyncError("表情路径异常");
  } else {
    stage = await metadata(env.DB, "stage");
    if (!stage || stage.id !== id)
      throw new SyncError("同步已被替换，请重新开始");
  }
  if (stage.more) await fetchPage(stage, token);
  else {
    const batch = Object.entries(stage.sources).slice(
      stage.offset,
      stage.offset + 6,
    );
    for (const [key, url] of batch) {
      if (await copyMedia(env.MEDIA, key, url)) stage.uploaded++;
      stage.offset++;
    }
    if (stage.offset === Object.keys(stage.sources).length)
      return publish(env, stage);
  }
  if (token && JSON.stringify(stage).includes(token))
    throw new SyncError("响应含凭据，已停止");
  await save(env.DB, "stage", stage).run();
  return {
    id: stage.id,
    more: stage.more,
    count: stage.items.length,
    offset: stage.offset,
    total: Object.keys(stage.sources).length,
  };
}
