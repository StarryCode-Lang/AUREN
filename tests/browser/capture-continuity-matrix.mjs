import { createServer } from "node:http";
import { mkdir, readFile, stat } from "node:fs/promises";
import { extname, join, normalize, relative } from "node:path";
import { chromium } from "playwright";

const outputRoot = normalize(join(process.cwd(), "out"));
const artifactRoot = normalize(join(process.cwd(), "output", process.env.CAPTURE_LABEL ?? "continuity-baseline"));
const port = 4181;
const pages = ["index", "journey", "network", "my-auren"];
const viewports = [
  { label: "1440", width: 1440, height: 1000 },
  { label: "1024", width: 1024, height: 900 },
  { label: "390", width: 390, height: 844 },
];
const themes = ["day", "night"];

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function resolveRequestPath(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, `http://127.0.0.1:${port}`).pathname);
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const candidate = normalize(join(outputRoot, relativePath));
  const traversal = relative(outputRoot, candidate);
  return traversal.startsWith("..") || traversal.includes(":") ? null : candidate;
}

async function readStaticFile(candidate) {
  try {
    const info = await stat(candidate);
    return info.isDirectory() ? readFile(join(candidate, "index.html")) : readFile(candidate);
  } catch {
    if (!extname(candidate)) {
      try {
        return readFile(`${candidate}.html`);
      } catch {
        return null;
      }
    }
    return null;
  }
}

const server = createServer(async (request, response) => {
  const candidate = resolveRequestPath(request.url ?? "/");
  const body = candidate ? await readStaticFile(candidate) : null;
  if (!body) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(200, {
    "cache-control": "no-store",
    "content-type": contentTypes[extname(candidate)] ?? "application/octet-stream",
  });
  response.end(body);
});

await mkdir(artifactRoot, { recursive: true });
await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(port, "127.0.0.1", resolve);
});

const browser = await chromium.launch({ headless: true });
const failures = [];

try {
  for (const viewport of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        reducedMotion: "reduce",
      });
      await context.addInitScript((selectedTheme) => {
        localStorage.setItem("auren-theme", selectedTheme);
      }, theme);
      const page = await context.newPage();
      const runtimeErrors = [];
      page.on("console", (message) => {
        if (message.type() === "error") runtimeErrors.push(`console: ${message.text()}`);
      });
      page.on("pageerror", (error) => runtimeErrors.push(`page: ${error.message}`));

      for (const route of pages) {
        const path = route === "index" ? "/index.html" : `/${route}.html`;
        await page.goto(`http://127.0.0.1:${port}${path}?lang=en`, { waitUntil: "domcontentloaded" });
        await page.locator("main").waitFor();
        await page.evaluate(async () => {
          const height = document.documentElement.scrollHeight;
          for (let y = 0; y < height; y += Math.max(window.innerHeight / 2, 240)) {
            window.scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 40));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForFunction(() => [...document.images].every((image) => image.complete), undefined, { timeout: 10_000 });
        const brokenImages = await page.evaluate(() => [...document.images]
          .filter((image) => image.complete && image.naturalWidth === 0)
          .map((image) => image.currentSrc || image.src));
        failures.push(...brokenImages.map((source) => `${route}/${viewport.label}/${theme}: broken image ${source}`));
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
        if (overflow) failures.push(`${route}/${viewport.label}/${theme}: horizontal overflow`);
        await page.screenshot({
          path: join(artifactRoot, `${route}-${viewport.label}-${theme}.png`),
          fullPage: true,
        });
      }

      failures.push(...runtimeErrors.map((error) => `${viewport.label}/${theme}: ${error}`));
      await context.close();
    }
  }

  if (failures.length > 0) throw new Error(failures.join("\n"));
  process.stdout.write(`Captured ${pages.length * viewports.length * themes.length} Continuity screenshots in ${artifactRoot}.\n`);
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
