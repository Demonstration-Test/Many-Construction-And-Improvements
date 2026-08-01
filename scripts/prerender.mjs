import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const cwd = process.cwd();
const distDir = path.resolve(cwd, process.env.DIST_DIR ?? "dist");
const serverEntry = path.resolve(cwd, "ssr-dist", "entry-server.js");
const { render, routeMetadata } = await import(pathToFileURL(serverEntry).href);
const template = await readFile(path.join(distDir, "index.html"), "utf8");

const routes = ["/", "/roofing/", "/improvements/", "/work/", "/reviews/", "/contact/"];

function withMetadata(html, route) {
  const metadata = routeMetadata[route] ?? routeMetadata["/404/"];
  return html
    .replace(/<title>.*?<\/title>/s, `<title>${metadata.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
      `<meta name="description" content="${metadata.description}" />`,
    );
}

function placeReactResourcesInHead(htmlTemplate, appHtml) {
  const resourceMatch = appHtml.match(/^((?:<link\b[^>]*\/>)+)/);
  if (!resourceMatch) {
    return htmlTemplate.replace("<!--app-html-->", appHtml);
  }

  const headResources = resourceMatch[1].replaceAll("/>", ">");
  const applicationMarkup = appHtml.slice(resourceMatch[1].length);
  return htmlTemplate
    .replace("</head>", `    ${headResources}\n  </head>`)
    .replace("<!--app-html-->", applicationMarkup);
}

async function writeRoute(route, renderPath = route) {
  const appHtml = render(renderPath);
  const html = withMetadata(placeReactResourcesInHead(template, appHtml), renderPath);
  const outputPath = route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route.slice(1), "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
}

for (const route of routes) {
  await writeRoute(route);
}

const notFoundHtml = withMetadata(placeReactResourcesInHead(template, render("/404/")), "/404/");
await writeFile(path.join(distDir, "404.html"), notFoundHtml, "utf8");
