import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const roots = [path.resolve("src"), path.resolve(process.env.DIST_DIR ?? "dist")];
const textualExtensions = new Set([".html", ".js", ".jsx", ".ts", ".tsx", ".css", ".json", ".txt", ".xml"]);
const denylist = [
  /owner-review/i,
  /mailto:/i,
  /<form\b/i,
  /free estimate/i,
  /fully insured/i,
  /\bemergency\b/i,
  /\btarp(?:ing)?\b/i,
  /same[- ]day/i,
  /\blicensed\b/i,
  /\bcertified\b/i,
  /\bwarrant(?:y|ies)\b/i,
  /\bfinancing\b/i,
  /book now/i,
];

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (textualExtensions.has(path.extname(entry.name)) && !entry.name.includes(".test.")) {
      files.push(fullPath);
    }
  }
  return files;
}

for (const root of roots) {
  const files = await collectFiles(root);
  for (const file of files) {
    const content = await readFile(file, "utf8");
    for (const denied of denylist) {
      if (denied.test(content)) {
        throw new Error(`Public-content boundary violation in ${path.relative(process.cwd(), file)}: ${denied}`);
      }
    }
  }
}

console.log("Public-content boundary verified across source and built textual artifacts.");
