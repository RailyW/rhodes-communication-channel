import html from "./admin.html";
import { metadata, type Env } from "./data";
import { sync } from "./sync";
import { SyncError } from "./upstream";

export async function admin(request: Request, env: Env) {
  const url = new URL(request.url);
  const headers = {
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
  };
  if (!env.ADMIN_SECRET)
    return new Response("未设置 ADMIN_SECRET", { status: 503, headers });
  const expected =
    "Basic " +
    btoa(
      Array.from(
        new TextEncoder().encode("admin:" + env.ADMIN_SECRET),
        (byte) => String.fromCharCode(byte),
      ).join(""),
    );
  if (request.headers.get("Authorization") !== expected)
    return new Response(null, {
      status: 401,
      headers: {
        ...headers,
        "WWW-Authenticate": 'Basic realm="Channel Admin", charset="UTF-8"',
      },
    });
  if (request.method === "GET" && ["/admin", "/admin/"].includes(url.pathname))
    return new Response(html, {
      headers: {
        ...headers,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'",
      },
    });
  if (request.method === "GET" && url.pathname === "/admin/api/status") {
    const status = (await metadata(env.DB, "status")) ?? {
      total: await env.DB.prepare("SELECT count(*) AS n FROM posts").first("n"),
      emojis: Object.keys((await metadata(env.DB, "emojis")) ?? {}).length,
      categories: (await metadata(env.DB, "categories"))?.length ?? 0,
    };
    return Response.json(status, { headers });
  }
  if (request.method !== "POST" || url.pathname !== "/admin/api/sync")
    return new Response(null, { status: 404 });
  if (
    request.headers.get("Origin") !== url.origin ||
    request.headers.get("Content-Type") !== "application/json"
  )
    return new Response(null, { status: 403 });
  try {
    const { id, token } = await request.json<{ id?: string; token: string }>();
    return Response.json(await sync(env, token, id), { headers });
  } catch (err) {
    const error =
      err instanceof SyncError
        ? err.message
        : "频道请求或存储失败，请检查连接与凭据";
    return Response.json({ error }, { status: 502, headers });
  }
}
