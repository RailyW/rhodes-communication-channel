const api =
  "https://ak-webview.hypergryph.com/sub-server/communication-channel/api/";
const cdn = "https://web.hycdn.cn/arknights/webview/communication_channel/";
const folders = new Map(
  Object.entries({
    "character-avatar": "avatars",
    avatars: "avatars",
    emoji: "emojis",
    "text-cover": "backgrounds",
    "text-cover-render": "covers",
    "post-image": "pictures",
    "post-music": "music",
  }),
);
export class SyncError extends Error {}
export type Sources = Record<string, string>;

export async function channel(endpoint: string, token: string) {
  if (!token || /\s/.test(token))
    throw new SyncError("请填写有效的频道访问令牌");
  const response = await fetch(api + endpoint, {
    headers: { Authorization: "Bearer " + token, Accept: "application/json" },
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok)
    throw new SyncError("频道请求失败，HTTP " + response.status);
  const packet = await response.json<any>();
  if (packet?.code !== 0 || !packet.data)
    throw new SyncError("频道拒绝请求，请检查令牌");
  return packet.data;
}

// 只接受频道 CDN 的公开素材，去掉签名查询串并复用原有宽度变体的文件名。
function local(url: string) {
  if (!url.startsWith(cdn)) return;
  const m =
    /^(?:imports\/)?([\w-]+)\/(?:v\d+\/)?([\w-]+)\.(png|jpe?g|webp|mp3)$/.exec(
      url.slice(cdn.length),
    );
  if (!m || !folders.has(m[1])) return;
  return (
    "media/" + folders.get(m[1]) + "/" + m[2].replace(/-w\d+$/, "") + "." + m[3]
  );
}
export function clean(value: any, sources: Sources): any {
  if (Array.isArray(value)) return value.map((item) => clean(item, sources));
  if (value && typeof value === "object") {
    const entries = Object.entries(value).filter(
      ([key]) =>
        !/(token|cookie|authorization|password|secret|^uid$|^user_?id$)/i.test(
          key,
        ),
    );
    return Object.fromEntries(
      entries.map(([key, v]) => [
        key,
        typeof v === "string" &&
        ["content", "title", "coordinateText"].includes(key)
          ? v
          : clean(v, sources),
      ]),
    );
  }
  if (typeof value !== "string" || !/^https?:\/\//i.test(value)) return value;
  const url = value.split(/[?#]/)[0],
    path = local(url);
  if (!path) throw new SyncError("发现未知素材地址，已停止更新");
  sources[path] = url;
  return path;
}

export async function copyMedia(bucket: R2Bucket, key: string, url: string) {
  if (local(url) !== key) throw new SyncError("素材路径无效");
  if (await bucket.head(key)) return false;
  const widths: Record<string, number> = {
    avatars: 96,
    emojis: 128,
    pictures: 600,
    backgrounds: 600,
  };
  const width = widths[key.split("/")[1]];
  const options = width
    ? [url, url.replace(/\.([^.]+)$/, "-w" + width + ".$1")]
    : [url];
  for (const address of options) {
    try {
      const r = await fetch(address, {
        redirect: "manual",
        signal: AbortSignal.timeout(20000),
      });
      if (!r.ok || Number(r.headers.get("content-length")) > 32 * 1024 * 1024)
        continue;
      const bytes = new Uint8Array(await r.arrayBuffer());
      const sig = String.fromCharCode(...bytes.subarray(0, 4));
      const ok = key.endsWith(".mp3")
        ? sig.startsWith("ID3") || (bytes[0] === 255 && bytes[1] >= 224)
        : sig === "\x89PNG" || sig.startsWith("\xff\xd8") || sig === "RIFF";
      if (!ok) continue;
      await bucket.put(key, bytes);
      return true;
    } catch {
      /* 原图不可用时尝试已有的宽度变体 */
    }
  }
  throw new SyncError("无法补齐素材 " + key);
}
