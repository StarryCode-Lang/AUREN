import { access, readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { test, expect } from "playwright/test";
import { startStaticSiteServer } from "../browser/static-site-server.mjs";

const sitemap = await readFile(join(process.cwd(), "out", "sitemap.xml"), "utf8");
const publicPaths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
let server;

test.describe.configure({ mode: "serial" });
test.beforeAll(async () => { server = await startStaticSiteServer({ port: 4186 }); });
test.afterAll(async () => { if (server) await server.close(); });

test("all sitemap routes load cold in both languages", async ({ page }) => {
  const runtime = [];
  page.on("console", (message) => { if (message.type() === "error") runtime.push(message.text()); });
  page.on("pageerror", (error) => runtime.push(error.message));

  for (const path of publicPaths) {
    for (const lang of ["en", "zh-CN"]) {
      runtime.length = 0;
      const response = await page.goto(`${server.baseURL}${path}?lang=${lang}`, { waitUntil: "domcontentloaded" });
      expect(response?.status(), `${path} ${lang} status`).toBe(200);
      await expect(page.locator("h1").first(), `${path} ${lang} H1`).toBeVisible();
      await page.waitForFunction((expected) => document.documentElement.lang === expected, lang === "en" ? "en" : "zh-CN");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), `${path} ${lang} overflow`).toBe(true);
      expect(await page.evaluate(() => [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.currentSrc || image.src)), `${path} ${lang} broken images`).toEqual([]);
      expect(runtime, `${path} ${lang} runtime errors`).toEqual([]);
    }
  }
});

test("five legacy routes preserve target and language", async ({ page }) => {
  const redirects = {
    "/about": "/company",
    "/habitat": "/services/habitat",
    "/identity": "/services/identity",
    "/infrastructure": "/network/infrastructure",
    "/transit": "/services/transit",
  };
  for (const [legacy, target] of Object.entries(redirects)) {
    for (const lang of ["en", "zh-CN"]) {
      await page.goto(`${server.baseURL}${legacy}?lang=${lang}`, { waitUntil: "domcontentloaded" });
      await page.waitForURL((url) => url.pathname === target && url.searchParams.get("lang") === lang);
      await expect(page.locator("h1").first()).toBeVisible();
    }
  }
});

test("twenty deterministic random cold navigations remain independent", async ({ context }) => {
  let seed = 2040;
  const nextIndex = () => {
    seed = (seed * 48271) % 0x7fffffff;
    return seed % publicPaths.length;
  };
  for (let index = 0; index < 20; index += 1) {
    const page = await context.newPage();
    const path = publicPaths[nextIndex()];
    const response = await page.goto(`${server.baseURL}${path}?lang=${index % 2 ? "zh-CN" : "en"}`, { waitUntil: "domcontentloaded" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    await page.close();
  }
});

test("Sites worker serves clean HTML and RSC text without HTML misdelivery", async () => {
  const worker = (await import("../../dist/server/index.js")).default;
  const assets = {
    fetch: async (request) => {
      const url = new URL(request.url);
      const file = join(process.cwd(), "dist", "client", url.pathname.replace(/^\//, ""));
      try {
        await access(file);
        const body = await readFile(file);
        const type = extname(file) === ".html" ? "text/html; charset=utf-8" : extname(file) === ".txt" ? "text/plain; charset=utf-8" : "application/octet-stream";
        return new Response(body, { status: 200, headers: { "content-type": type } });
      } catch {
        return new Response("Not found", { status: 404 });
      }
    },
  };
  const clean = await worker.fetch(new Request("https://candidate.local/network"), { ASSETS: assets });
  expect(clean.status).toBe(200);
  expect(clean.headers.get("content-type")).toContain("text/html");
  expect(await clean.text()).toContain("<html");

  const rsc = await worker.fetch(new Request("https://candidate.local/network?_rsc=release-check"), { ASSETS: assets });
  expect(rsc.status).toBe(200);
  expect(rsc.headers.get("content-type")).toContain("text/plain");
  expect(await rsc.text()).not.toContain("<html");
});
