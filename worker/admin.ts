import { createRemoteJWKSet, jwtVerify } from "jose";
import html from "./admin.html";
import { metadata, type Env } from "./data";
import { sync } from "./sync";
import { SyncError } from "./upstream";

// 同一个 Worker 实例复用 Cloudflare 公钥，密钥轮换时由 jose 自动重新获取。
let keys: ReturnType<typeof createRemoteJWKSet> | undefined;

// 管理页面、状态查询和写入共用此校验。只信任本站 Access 应用签发的有效身份，
// 不根据请求头中可自行填写的邮箱决定权限，邮箱白名单由 Access 管理。
async function authorized(request: Request, env: Env, url: URL) {
  if (env.LOCAL_DEV === "1")
    return url.protocol === "http:" && ["127.0.0.1", "localhost"].includes(url.hostname);
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  const { ACCESS_ISSUER: issuer, ACCESS_AUD: audience } = env;
  if (!token || !issuer || !audience) return false;
  try {
    keys ??= createRemoteJWKSet(new URL("/cdn-cgi/access/certs", issuer));
    await jwtVerify(token, keys, {
      issuer, audience, algorithms: ["RS256"], requiredClaims: ["exp", "email"],
    });
    return true;
  } catch {
    // 签名无效、登录到期或暂时无法取得公钥时，都不执行管理操作。
    return false;
  }
}

export async function admin(request: Request, env: Env) {
  const url = new URL(request.url);
  const headers = {
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
  };
  if (!(await authorized(request, env, url)))
    return new Response("请通过 Cloudflare Access 登录管理页", { status: 403, headers });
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
