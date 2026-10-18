import { chromium } from "playwright";
import { startStaticSiteServer } from "./static-site-server.mjs";

const server = await startStaticSiteServer({ port: 4182 });
const browser = await chromium.launch({ headless: true });
const failures = [];

const cases = [
  { name: "desktop-en-full", width: 1440, height: 1000, lang: "en", theme: "day", motion: "full", handoff: "guided-handoff", modify: false },
  { name: "tablet-zh-reduced-reload", width: 1024, height: 900, lang: "zh-CN", theme: "night", motion: "reduced", handoff: "minimal-handoff", modify: false, reloadConfigured: true },
  { name: "mobile-en-static", width: 390, height: 844, lang: "en", theme: "day", motion: "static", handoff: "minimal-handoff", modify: false },
  { name: "mobile-zh-reduced-modify", width: 390, height: 844, lang: "zh-CN", theme: "night", motion: "reduced", handoff: "minimal-handoff", modify: true },
];

async function readStoredSession(page) {
  return page.evaluate(() => {
    const envelope = JSON.parse(localStorage.getItem("auren-continuity-v1"));
    return envelope.sessions.find((session) => session.sessionId === envelope.activeSessionId);
  });
}

async function configure(page, handoff) {
  await page.locator(`input[value="${handoff}"]`).check();
  await page.locator("input[type='checkbox']").check();
  await page.getByTestId("review-plan").click();
  await page.getByTestId("journey-review").waitFor();
}

async function complete(page) {
  await page.getByTestId("attach-plan").click();
  await page.getByTestId("start-stages").click();
  for (let index = 0; index < 6; index += 1) await page.getByTestId("advance-stage").click();
  await page.getByTestId("journey-brief").waitFor();
}

try {
  for (const testCase of cases) {
    const context = await browser.newContext({
      viewport: { width: testCase.width, height: testCase.height },
      reducedMotion: testCase.motion === "reduced" ? "reduce" : "no-preference",
      deviceScaleFactor: testCase.motion === "static" ? 3 : 1,
    });
    await context.addInitScript(({ theme, motion }) => {
      localStorage.setItem("auren-theme", theme);
      if (motion === "static") Object.defineProperty(navigator, "hardwareConcurrency", { configurable: true, get: () => 2 });
    }, { theme: testCase.theme, motion: testCase.motion });
    const page = await context.newPage();
    const runtimeErrors = [];
    page.on("console", (message) => { if (message.type() === "error") runtimeErrors.push(`console: ${message.text()}`); });
    page.on("pageerror", (error) => runtimeErrors.push(`page: ${error.message}`));

    await page.goto(`${server.baseURL}/journey.html?lang=${testCase.lang}`, { waitUntil: "domcontentloaded" });
    await page.getByTestId("start-journey").click();
    await page.getByTestId("journey-configured").waitFor();

    if (testCase.reloadConfigured) {
      const before = await readStoredSession(page);
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.getByTestId("journey-configured").waitFor();
      const after = await readStoredSession(page);
      if (JSON.stringify(before) !== JSON.stringify(after)) failures.push(`${testCase.name}: configured session changed on reload`);
    }

    await configure(page, testCase.handoff);
    const expectedHandovers = testCase.handoff === "guided-handoff" ? 5 : 3;
    const handoverCount = await page.locator("[data-handover-id]").count();
    if (handoverCount !== expectedHandovers) failures.push(`${testCase.name}: expected ${expectedHandovers} handovers, got ${handoverCount}`);
    await complete(page);

    const firstCompleted = await readStoredSession(page);
    if (firstCompleted.status !== "completed" || firstCompleted.confirmations.simulationBoundary !== true) {
      failures.push(`${testCase.name}: completed state or boundary confirmation missing`);
    }
    if (firstCompleted.plan.profileId !== (testCase.handoff === "guided-handoff" ? "guided-handoff-profile" : "minimal-handoff-profile")) {
      failures.push(`${testCase.name}: profile did not match consequential choice`);
    }

    if (testCase.modify) {
      const originalPlanId = firstCompleted.plan.planId;
      await page.getByTestId("reopen-modify").click();
      await page.getByTestId("journey-configured").waitFor();
      await configure(page, "guided-handoff");
      await complete(page);
      const modified = await readStoredSession(page);
      if (modified.plan.planId === originalPlanId || modified.plan.profileId !== "guided-handoff-profile") {
        failures.push(`${testCase.name}: return-to-modify kept a stale plan`);
      }
      if (!modified.eventLog.some((event) => event.type === "RETURNED_TO_CONFIGURATION")) {
        failures.push(`${testCase.name}: modification was not represented by a domain event`);
      }
    }

    const observedMotion = await page.locator("html").getAttribute("data-motion-mode");
    if (observedMotion !== testCase.motion) failures.push(`${testCase.name}: expected motion ${testCase.motion}, got ${observedMotion}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    if (overflow) failures.push(`${testCase.name}: horizontal overflow`);
    const brokenImages = await page.evaluate(() => [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.currentSrc || image.src));
    failures.push(...brokenImages.map((source) => `${testCase.name}: broken image ${source}`));
    failures.push(...runtimeErrors.map((error) => `${testCase.name}: ${error}`));
    await context.close();
  }

  if (failures.length > 0) throw new Error(failures.join("\n"));
  process.stdout.write("Journey manual matrix passed: four viewport/language/theme/motion paths, reload recovery, consequential profiles, completion, and stale-plan invalidation.\n");
} finally {
  await browser.close();
  await server.close();
}
