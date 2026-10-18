import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, relative } from "node:path";
import { chromium } from "playwright";

const outputRoot = normalize(join(process.cwd(), "out"));
const storageKey = "auren-continuity-v1";
const port = 4179;

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const draftSession = {
  schemaVersion: 1,
  sessionId: "session-browser-smoke",
  scenarioId: null,
  status: "draft",
  parameters: null,
  confirmations: { simulationBoundary: false },
  currentStageId: null,
  steps: ["prepare", "depart", "transit", "arrive", "live"].map((stageId) => ({
    stageId,
    status: "pending",
    completedAt: null,
  })),
  plan: null,
  result: null,
  eventLog: [{
    type: "SESSION_CREATED",
    eventId: "event-browser-smoke",
    sessionId: "session-browser-smoke",
    occurredAt: "2040-06-01T00:00:00.000Z",
  }],
};

const validEnvelope = JSON.stringify({
  schemaVersion: 1,
  sessions: [draftSession],
  activeSessionId: draftSession.sessionId,
  updatedAt: "2040-06-01T00:00:00.000Z",
});

function resolveRequestPath(requestUrl) {
  const pathname = decodeURIComponent(new URL(requestUrl, `http://127.0.0.1:${port}`).pathname);
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const candidate = normalize(join(outputRoot, relativePath));
  const traversal = relative(outputRoot, candidate);
  return traversal.startsWith("..") || traversal.includes(":" ) ? null : candidate;
}

async function readStaticFile(candidate) {
  try {
    const info = await stat(candidate);
    if (info.isDirectory()) return readFile(join(candidate, "index.html"));
    return readFile(candidate);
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

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(port, "127.0.0.1", resolve);
});

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const runtimeErrors = [];
page.on("console", (message) => {
  if (message.type() === "error") runtimeErrors.push(`console: ${message.text()}`);
});
page.on("pageerror", (error) => runtimeErrors.push(`page: ${error.message}`));

try {
  const url = `http://127.0.0.1:${port}/journey.html?lang=en`;
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(({ key, value }) => localStorage.setItem(key, value), {
    key: storageKey,
    value: validEnvelope,
  });
  await page.reload({ waitUntil: "networkidle" });
  await page.locator("main").waitFor();

  const restored = await page.evaluate((key) => localStorage.getItem(key), storageKey);
  if (restored !== validEnvelope) throw new Error("A valid Journey changed during full-page hydration.");
  const restoredEnvelope = JSON.parse(restored);
  if (restoredEnvelope.activeSessionId !== draftSession.sessionId) {
    throw new Error("The active Journey session was not restored after reload.");
  }

  await page.locator(".nav-desktop-links .nav-locale").click();
  await page.locator("html[data-lang='zh']").waitFor();
  await page.locator(".nav-desktop-links .theme-switch-trigger").click();
  await page.getByRole("menuitemradio", { name: "月夜" }).click();
  await page.locator("html[data-theme='night']").waitFor();
  await page.reload({ waitUntil: "networkidle" });

  const preferences = await page.evaluate((key) => ({
    journey: localStorage.getItem(key),
    language: localStorage.getItem("auren-lang"),
    theme: localStorage.getItem("auren-theme"),
  }), storageKey);
  if (preferences.journey !== validEnvelope) {
    throw new Error("Language or theme preferences rewrote Journey data.");
  }
  if (preferences.language !== "zh" || preferences.theme !== "night") {
    throw new Error("The independent language/theme preference check did not complete.");
  }

  await page.evaluate((key) => localStorage.setItem(key, "{"), storageKey);
  await page.reload({ waitUntil: "networkidle" });
  await page.locator("main").waitFor();
  const corruptRaw = await page.evaluate((key) => localStorage.getItem(key), storageKey);
  if (corruptRaw !== "{") throw new Error("Corrupt raw Journey data was overwritten during hydration.");
  if (runtimeErrors.length > 0) throw new Error(runtimeErrors.join("\n"));

  process.stdout.write("Journey browser storage smoke passed: reload restore, preference isolation, and corrupt-data preservation.\n");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
