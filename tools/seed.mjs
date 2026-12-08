import { readFileSync, readdirSync } from "node:fs";

export async function seed(runtime) {
  const db = await runtime.getD1Database("DB");
  await db.exec(readFileSync("worker/schema.sql", "utf8").trim());
  if (await db.prepare("SELECT 1 FROM metadata WHERE key='emojis'").first())
    return;
  const bucket = await runtime.getR2Bucket("MEDIA");
  for (const path of readdirSync("media", { recursive: true }).filter(
    (p) => p.includes("/") || p.includes("\\"),
  )) {
    const key = "media/" + path.replaceAll("\\", "/");
    await bucket.put(key, readFileSync(key));
  }
  const read = (name) =>
    JSON.parse(readFileSync("data/" + name + ".json", "utf8"));
  await db.batch([
    ...read("posts").posts.map((post, i) =>
      db
        .prepare("INSERT INTO posts VALUES (?,?,?)")
        .bind(post.id, i, JSON.stringify(post)),
    ),
    ...["authors", "backgrounds", "music", "categories", "emojis"].map((key) =>
      db
        .prepare("INSERT INTO metadata VALUES (?,?)")
        .bind(key, JSON.stringify(read(key))),
    ),
  ]);
  console.log("本地快照已导入 D1 和 R2");
}
