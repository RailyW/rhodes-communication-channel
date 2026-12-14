import { pathToFileURL } from "node:url";
import { buildSync } from "esbuild";
import { dirname, join, relative } from "node:path";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

// Windows 上用 cpSync 递归覆盖已有目录时，Node 22.21.1 可能直接退出。
// 按原目录结构逐文件复制，确保重复构建和开发期间刷新都能正常执行。
function copyPublic(pages) {
  const entries = readdirSync("public", { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    // 只保留 public 下的相对路径，避免输出目录多出一层 public。
    const source = join(entry.parentPath, entry.name);
    const target = join(pages, relative("public", source));
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(source, target);
  }
}

// 每次启动和源码变更时都生成静态页面与 Worker 包。
// 开发服务使用独立目录，避免文件监听重新构建时覆盖 Wrangler 正在上传的资源。
export function build(output = "dist") {
  const pages = join(output, "pages");
  mkdirSync(pages, { recursive: true });
  copyPublic(pages);
  copyFileSync("index.html", join(pages, "index.html"));
  for (const file of ["style.css", "channel.js"])
    copyFileSync("src/" + file, join(pages, file));
  // 保留原包闭包及初始化顺序，不再压缩、摇树或改写 JSX 调用。
  const read = (file) => readFileSync("src/" + file, "utf8");
  // 将创作面板编译到原有闭包中，直接使用同一份 React、卡片组件和数据模型。
  const creator = buildSync({
    entryPoints: ["src/creator/index.jsx"],
    bundle: true,
    format: "iife",
    globalName: "ChannelCreator",
    write: false,
  }).outputFiles[0].text;
  copyFileSync("src/creator/style.css", join(pages, "creator.css"));
  const source = creator + "\n" + JSON.parse(read("order.json"))
    .map((name) => read(name + ".js"))
    .join("\n");
  const script = read("vendor/runtime.js").replace(
    "/* CHANNEL_SOURCE */",
    () => source,
  );
  writeFileSync(join(pages, "app.js"), script);
  buildSync({
    entryPoints: ["worker/index.ts"],
    bundle: true,
    loader: { ".html": "text" },
    format: "esm",
    outfile: join(output, "worker.js"),
  });
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) build();
