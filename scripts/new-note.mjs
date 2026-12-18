/**
 * Scaffold a page.
 *
 *   npm run note -- "Rebase and the reflog" fixing
 *       -> content/rebase-and-the-reflog.md
 *          module: fixing, next free order in that module, status: draft
 *
 * The module list is read out of scripts/build.mjs, the one place it is
 * defined, so this cannot offer a module the build does not know.
 */

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CONTENT = join(ROOT, "content");

const build = readFileSync(join(ROOT, "scripts", "build.mjs"), "utf8");
const block = build.match(/const MODULES\s*=\s*\[([\s\S]*?)\]\s*;/);
const KNOWN_MODULES = block ? [...block[1].matchAll(/id:\s*["']([^"']+)["']/g)].map((m) => m[1]) : [];
if (!KNOWN_MODULES.length) {
  console.error("could not read MODULES from scripts/build.mjs");
  process.exit(1);
}

const [rawTitle, rawModule] = process.argv.slice(2);
const USAGE = `usage:
  npm run note -- "Title" <module>

modules: ${KNOWN_MODULES.join(", ")}

example:
  npm run note -- "Rebase and the reflog" fixing`;

if (!rawTitle || !rawModule) {
  console.error(USAGE);
  process.exit(1);
}
if (!KNOWN_MODULES.includes(rawModule)) {
  console.error(`unknown module "${rawModule}"\n\n${USAGE}`);
  process.exit(1);
}

const slug = rawTitle
  .toLowerCase()
  .replace(/[^\w\s-]/g, "")
  .trim()
  .replace(/\s+/g, "-")
  .slice(0, 60);

const path = join(CONTENT, `${slug}.md`);
if (existsSync(path)) {
  console.error(`${slug}.md already exists -- edit it instead of recreating it`);
  process.exit(1);
}

// Next free slot in the module.
let maxOrder = 0;
for (const file of readdirSync(CONTENT).filter((f) => f.endsWith(".md"))) {
  const raw = readFileSync(join(CONTENT, file), "utf8");
  const mod = /^module:\s*(\S+)/m.exec(raw)?.[1];
  const ord = Number(/^order:\s*(\d+)/m.exec(raw)?.[1] ?? 0);
  if (mod === rawModule && ord > maxOrder) maxOrder = ord;
}
const order = maxOrder + 1;

writeFileSync(
  path,
  `---
title: ${rawTitle}
slug: ${slug}
module: ${rawModule}
order: ${order}
status: draft
level:
summary: One line describing what this page covers.
---

# ${rawTitle}

> **In one line:** <what is the reader here to learn?>

---

## 1 · The idea

## 2 · Commands

\`\`\`bash
\`\`\`

## 3 · What goes wrong

| Mistake | Symptom | Fix |
|---|---|---|
|  |  |  |
`
);

console.log(`created content/${slug}.md`);
console.log(`  module: ${rawModule}   order: ${order}`);
console.log("");
console.log("  1. write it  (preview: npm run build -- --drafts, then npm run serve)");
console.log("  2. flip  status: draft  ->  status: live");
console.log(`  3. npm run publish -- "notes: ${rawTitle}"`);
