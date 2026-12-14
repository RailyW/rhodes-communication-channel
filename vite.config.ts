import { defineConfig } from "vite";

// 保留原版 CSS 规则顺序和资源名。独立的原包资源注册表按需加载背景与音乐代码块。
export default defineConfig({
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/.dev.vars*",
        "**/.wrangler/**",
        "**/.local/**",
      ],
    },
  },
  esbuild: { jsx: "automatic" },
  build: {
    target: "es2022",
    outDir: "dist/pages",
    cssMinify: false,
    // 第三方媒体库和原版资源表本身体积较大，与业务代码分开缓存。
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/react") || id.includes("/node_modules/scheduler/"))
            return "react";
          if (id.endsWith("/vendor/runtime.js")) return "resources";
          if (id.endsWith("/vendor/diagnostics.js")) return "diagnostics";
        },
      },
    },
  },
});
