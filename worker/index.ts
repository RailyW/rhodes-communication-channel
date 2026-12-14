import { admin } from "./admin";
import { metadata, posts, type Env } from "./data";
import { media } from "./media";

export default {
  async fetch(request: Request, env: Env) {
    const path = new URL(request.url).pathname;
    if (path === "/admin" || path.startsWith("/admin/"))
      return admin(request, env);
    if (!["GET", "HEAD"].includes(request.method))
      return new Response(null, { status: 405 });
    if (path.startsWith("/media/"))
      return media(request, env.MEDIA, path.slice(1));
    const key = /^\/data\/(posts|categories|emojis|authors|backgrounds)\.json$/.exec(path)?.[1];
    if (!key) return new Response(null, { status: 404 });
    const data =
      key === "posts"
        ? { posts: await posts(env.DB), nextCursor: null, hasMore: false }
        : await metadata(env.DB, key);
    return Response.json(data, { headers: { "Cache-Control": "no-store" } });
  },
};
