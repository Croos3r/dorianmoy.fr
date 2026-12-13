import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const ssrDir = resolve("dist-ssr");
const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);

const indexPath = resolve(dist, "index.html");
const template = await readFile(indexPath, "utf-8");
const placeholder = '<div id="app"></div>';
if (!template.includes(placeholder)) throw new Error("#app placeholder not found in dist/index.html");

const html = await render();
await writeFile(indexPath, template.replace(placeholder, `<div id="app">${html}</div>`));
await rm(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${html.length} chars into dist/index.html`);
