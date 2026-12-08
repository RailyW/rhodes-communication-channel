export interface Env {
  DB: D1Database;
  MEDIA: R2Bucket;
  ADMIN_SECRET?: string;
}

export async function posts(db: D1Database) {
  const { results } = await db
    .prepare("SELECT payload FROM posts ORDER BY sort_order")
    .all<{ payload: string }>();
  return results.map((row) => JSON.parse(row.payload));
}
export async function metadata(db: D1Database, key: string) {
  const raw = await db
    .prepare("SELECT value FROM metadata WHERE key=?")
    .bind(key)
    .first<string>("value");
  return raw === null ? null : JSON.parse(raw);
}
