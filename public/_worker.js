// Pages 只把 _routes.json 中的路径交给后台，静态页面和字体由 CDN 直接提供。
export default {
  fetch(request, env) {
    // 分支预览不绑定生产后台。保留原请求，供后台校验 Access 签名和同源写入。
    if (!env.CHANNEL) return new Response(null, { status: 404 });
    return env.CHANNEL.fetch(request);
  },
};
