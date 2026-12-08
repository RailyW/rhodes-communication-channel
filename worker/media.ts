import type { Env } from "./data";

export async function media(
  request: Request,
  bucket: Env["MEDIA"],
  key: string,
) {
  if (
    !/^media\/(avatars|emojis|pictures|backgrounds|covers|music)\/[\w-]+\.(png|jpe?g|webp|mp3)$/.test(
      key,
    )
  )
    return new Response(null, { status: 404 });
  const head = await bucket.head(key);
  if (!head) return new Response(null, { status: 404 });
  const headers = new Headers({
    "Accept-Ranges": "bytes",
    ETag: head.httpEtag,
    "Cache-Control": "public, max-age=86400",
    "Content-Type": key.endsWith(".mp3")
      ? "audio/mpeg"
      : "image/" + key.split(".").pop()!.replace("jpg", "jpeg"),
  });
  if (request.headers.get("If-None-Match") === head.httpEtag)
    return new Response(null, { status: 304, headers });
  const range = request.headers.get("Range");
  let start = 0,
    end = head.size - 1;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      start = match[1]
        ? Number(match[1])
        : Math.max(0, head.size - Number(match[2]));
      if (match[1] && match[2]) end = Math.min(end, Number(match[2]));
    }
    if (!match || start > end) {
      headers.set("Content-Range", "bytes */" + head.size);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${head.size}`);
  }
  const length = end - start + 1;
  headers.set("Content-Length", String(length));
  const body =
    request.method === "HEAD"
      ? null
      : (await bucket.get(key, { range: { offset: start, length } }))?.body;
  return new Response(body, { headers, status: range ? 206 : 200 });
}
