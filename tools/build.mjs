import { build as buildVite } from "vite";
import { build as bundle } from "esbuild";
import { readdirSync, mkdirSync, copyFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

// 本地调试和默认构建复用同一 Worker 打包配置，无需部署云端服务。
export async function buildWorker() {
  await bundle({
    entryPoints: ["worker/index.ts"],
    bundle: true,
    loader: { ".html": "text" },
    format: "esm",
    outfile: "dist/worker.js",
  });
}

// 预览只读仓库快照。输出目录与生产包隔离，不携带管理入口或服务绑定。
async function buildPreview() {
  await buildVite({ build: { outDir: "dist/preview" } });
  for (const file of ["_worker.js", "_routes.json"]) rmSync("dist/preview/" + file);
  // Node 22 的 Windows 版本在递归 cpSync 时可能提前退出，逐文件复制并限制类型。
  for (const dir of ["data", "media"]) {
    for (const item of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (!item.isFile() || item.name.startsWith(".")) continue;
      if (
        dir === "data"
          ? !item.name.endsWith(".json")
          : !/\.(png|jpe?g|webp|gif|mp3|ogg|m4a|wav)$/i.test(item.name)
      )
        continue;
      const source = join(item.parentPath, item.name);
      const dest = join("dist/preview", source);
      mkdirSync(dirname(dest), { recursive: true });
      copyFileSync(source, dest);
    }
  }
  writeFileSync("dist/preview/404.html", "<!doctype html><meta charset=utf-8><title>404</title>404");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes("--preview")) await buildPreview();
  else {
    await buildVite();
    await buildWorker();
  }
}
