import { pathToFileURL } from "node:url";
import { buildSync } from "esbuild";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

export function build() {
  mkdirSync("dist/pages", { recursive: true });
  cpSync("public", "dist/pages", { recursive: true });
  cpSync("index.html", "dist/pages/index.html");
  for (const file of ["style.css", "channel.js"])
    cpSync("src/" + file, "dist/pages/" + file);
  // 保留原包闭包及初始化顺序，不再压缩、摇树或改写 JSX 调用。
  const read = (file) => readFileSync("src/" + file, "utf8");
  const source = JSON.parse(read("order.json"))
    .map((name) => read(name + ".js"))
    .join("\n");
  const script = read("vendor/runtime.js").replace(
    "/* CHANNEL_SOURCE */",
    () => source,
  );
  writeFileSync("dist/pages/app.js", script);
  buildSync({
    entryPoints: ["worker/index.ts"],
    bundle: true,
    loader: { ".html": "text" },
    format: "esm",
    outfile: "dist/worker.js",
  });
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) build();
