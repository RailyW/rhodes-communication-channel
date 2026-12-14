// 在本机对比两份公开静态包，只读取文件，不执行包中的代码，也不替换本地实现。
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, basename, sep } from "node:path";
import ts from "typescript";
import anchors from "./upstream-map.json" with { type: "json" };

const [before, after] = process.argv.slice(2);
if (!before || !after) {
  console.error("用法 npm run compare -- 旧版目录 新版目录（也可指定两个 JS 文件）");
  process.exit(1);
}
const hash = (data) => createHash("sha256").update(data).digest("hex");

// 保留属性、字符串和数字，降低压缩器重命名局部变量对定位的干扰。
// 只对包含已知标记的最近一层函数计算摘要。结果只作提示，不判断语义等价。
function fingerprint(node, source) {
  const tokens = [];
  function visit(part) {
    // 外层打包函数可能包含整个应用，嵌套函数单独匹配，避免误报其他模块。
    if (part !== node && ts.isFunctionLike(part)) tokens.push("function");
    else if (ts.isIdentifier(part) && !ts.isPropertyAccessExpression(part.parent) && !ts.isPropertyAssignment(part.parent)) tokens.push("_");
    else if (ts.isStringLiteral(part)) tokens.push(JSON.stringify(part.text));
    else if (part.getChildCount(source) === 0) tokens.push(part.getText(source));
    else for (const child of part.getChildren(source)) visit(child);
  }
  visit(node);
  return hash(tokens.join(" "));
}

// 同一标记可能同时出现在渲染函数和测量逻辑里，保留每一个命中。
function inspect(file, text, hits) {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  if (source.parseDiagnostics.length) throw Error("无法解析 " + file + "，请使用解压后的 JS");
  const memo = new Map();
  function visit(node) {
    if (ts.isStringLiteral(node) && hits.has(node.text)) {
      const owner = ts.findAncestor(node, ts.isFunctionLike) ?? source;
      if (!memo.has(owner)) memo.set(owner, fingerprint(owner, source));
      const { line, character } = source.getLineAndCharacterOfPosition(node.getStart(source));
      hits.get(node.text).push({ hash: memo.get(owner), at: `${file}:${line + 1}:${character + 1}` });
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

// 相对路径和内容分别比较，资源仅改名时显示对应关系，避免把整包当作新增。
function snapshot(root) {
  const files = new Map();
  const hits = new Map(
    Object.values(anchors)
      .flat()
      .map((key) => [key, []]),
  );
  const single = statSync(root).isFile();
  const paths = single
    ? [root]
    : readdirSync(root, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name));
  for (const path of paths) {
    const file = single ? basename(path) : relative(root, path).split(sep).join("/");
    if (
      /(^|\/)(\.|node_modules\/)/.test(file) ||
      !/\.(m?js|css|html|woff2?|ttf|otf|png|jpg|webp|svg|glb|mp3)$/i.test(file)
    )
      continue;
    const bytes = readFileSync(path);
    files.set(file, hash(bytes));
    if (/\.m?js$/i.test(file)) inspect(file, bytes.toString("utf8"), hits);
  }
  if (!files.size) throw Error("没有可比较的静态文件 " + root);
  return { files, hits };
}

// 对内容相同且路径也相同的文件先配对，再从新增文件查找改名候选。
const oldPack = snapshot(before);
const newPack = snapshot(after);
const added = new Map([...newPack.files].filter(([file]) => !oldPack.files.has(file)));
let changes = 0;
function report(...args) {
  changes++;
  console.log(...args);
}
for (const [file, digest] of oldPack.files) {
  if (newPack.files.has(file)) {
    if (newPack.files.get(file) !== digest) report("修改", file);
    continue;
  }
  const renamed = [...added].find(([, value]) => value === digest);
  if (renamed) {
    report("改名", file, "→", renamed[0]);
    added.delete(renamed[0]);
  } else report("移除", file);
}
for (const file of added.keys()) report("新增", file);
console.log("文件变更", changes, "项");

// 将变动标记映射回 React 文件并输出新版行列，方便定位压缩包中的片段。
let matched = 0;
const signature = (entries) =>
  entries
    .map((entry) => entry.hash)
    .sort()
    .join(",");
for (const [component, keys] of Object.entries(anchors)) {
  let found = false;
  for (const key of keys) {
    const previous = oldPack.hits.get(key),
      current = newPack.hits.get(key);
    found ||= current.length > 0;
    if (signature(previous) === signature(current)) continue;
    console.log("复核", component, key, current.map((item) => item.at).join(", ") || "新版未找到");
  }
  if (found) matched++;
}
console.log(
  "新版命中",
  matched,
  "/",
  Object.keys(anchors).length,
  "组定位标记。新增功能、资源及样式仍需人工核对。",
);
