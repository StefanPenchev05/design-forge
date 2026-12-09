import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseSync } from "vite";

function imports(file, source) {
  const { program, errors } = parseSync(file, source);
  if (errors.length) throw Error(`Invalid module ${file}: ${errors[0].message}`);
  const result = [];
  function visit(node) {
    if (!node || typeof node !== "object") return;
    if (["ImportDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration"].includes(node.type) && node.source) {
      const typeOnly = node.importKind === "type" || node.exportKind === "type" ||
        (node.specifiers?.length > 0 && node.specifiers.every(s => s.importKind === "type" || s.exportKind === "type"));
      result.push({ target: node.source.value, typeOnly });
    } else if (node.type === "ImportExpression") {
      if (typeof node.source.value !== "string") throw Error(`Use a literal module path in ${file}`);
      result.push({ target: node.source.value, typeOnly: false });
    } else if (node.type === "CallExpression" && node.callee?.name === "require") {
      throw Error(`Use ES module imports in ${file}`);
    }
    for (const child of Object.values(node)) if (typeof child === "object") visit(child);
  }
  visit(program);
  return result;
}

export function check(root) {
  const files = readdirSync(join(root, "src"), { recursive: true })
    .filter(name => /\.tsx?$/.test(name)).map(name => `src/${name}`);
  const graph = new Map(files.map(file => [file, []]));
  for (const file of files) {
    for (const { target, typeOnly } of imports(file, readFileSync(join(root, file), "utf8"))) {
      const local = target.startsWith(".") ? relative(root, resolve(root, dirname(file), target)) : target;
      if (file.startsWith("src/domain/") && !local.startsWith("src/domain/"))
        throw Error(`Domain dependency forbidden: ${file} -> ${target}`);
      if (file.startsWith("src/application/") && !/^src\/(application|domain)\//.test(local))
        throw Error(`Application dependency forbidden: ${file} -> ${target}`);
      if (target.startsWith(".") && !local.startsWith("src/"))
        throw Error(`Client dependency escapes src: ${file} -> ${target}`);
      if (target.startsWith(".") && !local.endsWith(".css") && !graph.has(local))
        throw Error(`Use a resolved source filename: ${file} -> ${target}`);
      if (!typeOnly && graph.has(local)) graph.get(file).push(local);
    }
  }
  const done = new Set();
  function walk(file, trail) {
    if (trail.includes(file)) throw Error(`Runtime cycle: ${[...trail, file].join(" -> ")}`);
    if (done.has(file)) return;
    for (const next of graph.get(file)) walk(next, [...trail, file]);
    done.add(file);
  }
  for (const file of files) walk(file, []);
  return files.length;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  console.log(`Checked ${check(process.cwd())} client modules.`);
