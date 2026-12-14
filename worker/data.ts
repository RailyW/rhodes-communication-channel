export interface Env {
  DB: D1Database;
  MEDIA: R2Bucket;
  // 正式部署由 Access 签发身份，本地 Miniflare 单独传入开发标记。
  ACCESS_ISSUER?: string;
  ACCESS_AUD?: string;
  LOCAL_DEV?: string;
}

export async function posts(db: D1Database) {
  const { results } = await db
    .prepare("SELECT payload FROM posts ORDER BY sort_order")
    .all<{ payload: string }>();
  // 兼容已导入的旧快照。公共响应和后续合并都不沿用任何账号的点赞。
  return results.map((row) => ({ ...JSON.parse(row.payload), isFavorited: false }));
}
export async function metadata(db: D1Database, key: string) {
  const raw = await db
    .prepare("SELECT value FROM metadata WHERE key=?")
    .bind(key)
    .first<string>("value");
  return raw === null ? null : JSON.parse(raw);
}
