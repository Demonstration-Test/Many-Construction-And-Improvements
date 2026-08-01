import { access, readFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve(process.cwd(), process.env.DIST_DIR ?? "dist");
const expectedBaseRaw = process.env.PUBLIC_BASE_PATH ?? "/";
const expectedBase = expectedBaseRaw === "/" ? "/" : `/${expectedBaseRaw.replace(/^\/+|\/+$/g, "")}/`;
const routeFiles = [
  "index.html",
  "roofing/index.html",
  "improvements/index.html",
  "work/index.html",
  "reviews/index.html",
  "contact/index.html",
  "404.html",
];

for (const routeFile of routeFiles) {
  const filePath = path.join(distDir, ...routeFile.split("/"));
  await access(filePath);
  const html = await readFile(filePath, "utf8");

  if (!/<div id="root"><div class="app-shell"/.test(html)) {
    throw new Error(`${routeFile} has a non-application node before the hydration root content.`);
  }

  for (const required of [
    "data-app-shell",
    "Many Construction And Improvements",
    "tel:+19733927680",
    "Primary navigation",
  ]) {
    if (!html.includes(required)) {
      throw new Error(`${routeFile} is missing required prerendered content: ${required}`);
    }
  }

  const scriptMatch = html.match(/<script[^>]+src="([^"]+)"/);
  if (!scriptMatch || !scriptMatch[1].startsWith(`${expectedBase}assets/`)) {
    throw new Error(`${routeFile} has an invalid base-path script URL: ${scriptMatch?.[1] ?? "missing"}`);
  }
}

console.log(`Static output verified for ${routeFiles.length} documents at base ${expectedBase}`);
