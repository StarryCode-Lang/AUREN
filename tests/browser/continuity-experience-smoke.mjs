import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";
import { startStaticSiteServer } from "./static-site-server.mjs";

const server = await startStaticSiteServer({ port: 4185 });
const browser = await chromium.launch({ headless: true });
const failures = [];
const screenshotRoot = join(process.cwd(), "output", "continuity-final");
await mkdir(screenshotRoot, { recursive: true });

function contrastRatio(foreground, background) {
  const parse = (value) => value.match(/[\d.]+/g).slice(0, 3).map(Number);
  const luminance = (value) => {
    const rgb = parse(value).map((channel) => {
      const normalized = channel / 255;
      return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

async function createCase({ name, width, height, lang, theme, motion }) {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: motion === "reduced" ? "reduce" : "no-preference",
  });
  await context.addInitScript(({ theme: selectedTheme, motion: selectedMotion }) => {
    localStorage.setItem("auren-theme", selectedTheme);
    if (selectedMotion === "static") Object.defineProperty(navigator, "hardwareConcurrency", { configurable: true, get: () => 2 });
  }, { theme, motion });
  const page = await context.newPage();
  const runtimeErrors = [];
  page.on("console", (message) => { if (message.type() === "error") runtimeErrors.push(`console: ${message.text()}`); });
  page.on("pageerror", (error) => runtimeErrors.push(`page: ${error.message}`));
  return { name, context, page, lang, theme, motion, runtimeErrors };
}

async function goto(testCase, route) {
  await testCase.page.goto(`${server.baseURL}${route}${route.includes("?") ? "&" : "?"}lang=${testCase.lang}`, { waitUntil: "domcontentloaded" });
  await testCase.page.locator("h1").first().waitFor();
  await testCase.page.waitForFunction(({ expectedTheme, expectedMotion }) => document.documentElement.dataset.theme === expectedTheme && document.documentElement.dataset.motionMode === expectedMotion, { expectedTheme: testCase.theme, expectedMotion: testCase.motion });
  const observed = await testCase.page.locator("html").evaluate((element) => ({ theme: element.dataset.theme, motion: element.dataset.motionMode }));
  if (observed.theme !== testCase.theme || observed.motion !== testCase.motion) failures.push(`${testCase.name}: expected ${testCase.theme}/${testCase.motion}, got ${observed.theme}/${observed.motion}`);
}

async function activate(locator, key = "Enter") {
  await locator.focus();
  await locator.press(key);
}

async function assertStateFocus(testCase, expected) {
  await testCase.page.waitForTimeout(30);
  const focused = await testCase.page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
  if (!focused.includes(expected)) failures.push(`${testCase.name}: focus did not move to ${expected}`);
}

async function assertSurface(testCase, state, primaryTestId) {
  const { page } = testCase;
  if (!await page.locator("h1").first().isVisible()) failures.push(`${testCase.name}/${state}: H1 not visible`);
  if (!await page.getByText(/SIMULATED|模拟/i).first().isVisible()) failures.push(`${testCase.name}/${state}: simulation boundary not visible`);
  if (primaryTestId && !await page.getByTestId(primaryTestId).isVisible()) failures.push(`${testCase.name}/${state}: main action not visible`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (overflow) failures.push(`${testCase.name}/${state}: horizontal overflow`);
  const broken = await page.evaluate(() => [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.currentSrc || image.src));
  failures.push(...broken.map((source) => `${testCase.name}/${state}: broken image ${source}`));
  await page.screenshot({ path: join(screenshotRoot, `${testCase.name}-${state}.png`), fullPage: true });
}

async function assertFocusIndicator(testCase, locator) {
  await locator.focus();
  const outline = await locator.evaluate((element) => getComputedStyle(element).outlineWidth);
  if (Number.parseFloat(outline) < 2) failures.push(`${testCase.name}: focus indicator below 2px`);
}

async function assertContrast(testCase) {
  const samples = await testCase.page.evaluate(() => {
    const body = getComputedStyle(document.body);
    const button = document.querySelector("button[class*='primary'], a[class*='primary']");
    const primary = button ? getComputedStyle(button) : null;
    return { body: [body.color, body.backgroundColor], primary: primary ? [primary.color, primary.backgroundColor] : null };
  });
  if (contrastRatio(...samples.body) < 4.5) failures.push(`${testCase.name}: body contrast below 4.5:1`);
  if (samples.primary && contrastRatio(...samples.primary) < 4.5) failures.push(`${testCase.name}: primary action contrast below 4.5:1`);
}

async function startAndReview(testCase, keyboard = false, handoff = "guided-handoff") {
  const { page } = testCase;
  keyboard ? await activate(page.getByTestId("start-journey")) : await page.getByTestId("start-journey").click();
  await page.getByTestId("journey-configured").waitFor();
  keyboard ? await activate(page.locator(`input[value='${handoff}']`), "Space") : await page.locator(`input[value='${handoff}']`).check();
  keyboard ? await activate(page.locator("input[type='checkbox']"), "Space") : await page.locator("input[type='checkbox']").check();
  keyboard ? await activate(page.getByTestId("review-plan")) : await page.getByTestId("review-plan").click();
  await page.getByTestId("journey-review").waitFor();
}

async function planAndStart(testCase, keyboard = false) {
  const { page } = testCase;
  keyboard ? await activate(page.getByTestId("attach-plan")) : await page.getByTestId("attach-plan").click();
  keyboard ? await activate(page.getByTestId("start-stages")) : await page.getByTestId("start-stages").click();
  await page.getByTestId("journey-active").waitFor();
}

async function complete(testCase, keyboard = false) {
  for (let index = 0; index < 6; index += 1) {
    keyboard ? await activate(testCase.page.getByTestId("advance-stage")) : await testCase.page.getByTestId("advance-stage").click();
  }
  await testCase.page.getByTestId("journey-brief").waitFor();
}

try {
  const desktopEn = await createCase({ name: "1440-en-white-full", width: 1440, height: 1000, lang: "en", theme: "day", motion: "full" });
  await goto(desktopEn, "/journey");
  await assertSurface(desktopEn, "empty", "start-journey");
  await desktopEn.page.getByTestId("start-journey").click();
  await desktopEn.page.getByTestId("journey-configured").waitFor();
  await assertStateFocus(desktopEn, "Configure the simulated Journey");
  await assertSurface(desktopEn, "config", "review-plan");
  await assertFocusIndicator(desktopEn, desktopEn.page.locator("input[value='guided-handoff']"));
  await desktopEn.page.getByTestId("review-plan").click();
  if (await desktopEn.page.locator("input[type='checkbox']").getAttribute("aria-invalid") !== "true") failures.push("boundary error was not associated with its checkbox");
  await assertSurface(desktopEn, "boundary-error", "review-plan");
  await desktopEn.page.locator("input[value='guided-handoff']").check();
  await desktopEn.page.locator("input[type='checkbox']").check();
  await desktopEn.page.getByTestId("review-plan").click();
  await assertStateFocus(desktopEn, "Review the plan");
  await assertSurface(desktopEn, "review", "attach-plan");
  await planAndStart(desktopEn);
  await complete(desktopEn);
  await assertStateFocus(desktopEn, "Journey Brief complete");
  await assertSurface(desktopEn, "completed", "reopen-modify");
  await assertContrast(desktopEn);

  const desktopZh = await createCase({ name: "1440-zh-night-reduced", width: 1440, height: 1000, lang: "zh-CN", theme: "night", motion: "reduced" });
  await goto(desktopZh, "/journey");
  await startAndReview(desktopZh, false, "minimal-handoff");
  await planAndStart(desktopZh);
  await assertSurface(desktopZh, "active", "advance-stage");
  await goto(desktopZh, "/my-auren");
  await desktopZh.page.getByTestId("resume-in_progress").waitFor();
  await assertSurface(desktopZh, "my-auren", "open-in_progress");
  await assertContrast(desktopZh);

  const tabletEn = await createCase({ name: "1024-en-night-static", width: 1024, height: 900, lang: "en", theme: "night", motion: "static" });
  await goto(tabletEn, "/journey");
  await startAndReview(tabletEn);
  await assertSurface(tabletEn, "review", "attach-plan");
  await tabletEn.page.getByTestId("attach-plan").click();
  await tabletEn.page.getByTestId("journey-planned").waitFor();
  await assertSurface(tabletEn, "planned", "start-stages");
  await goto(tabletEn, "/network");
  await tabletEn.page.getByTestId("journey-network-context").waitFor();
  await assertSurface(tabletEn, "network-context", null);

  const tabletZh = await createCase({ name: "1024-zh-white-full", width: 1024, height: 900, lang: "zh-CN", theme: "day", motion: "full" });
  await goto(tabletZh, "/journey");
  await startAndReview(tabletZh);
  await planAndStart(tabletZh);
  await complete(tabletZh);
  await assertSurface(tabletZh, "completed", "reopen-modify");
  await tabletZh.page.getByTestId("reopen-modify").click();
  await tabletZh.page.getByTestId("journey-configured").waitFor();
  await assertSurface(tabletZh, "modify", "review-plan");

  const mobileEn = await createCase({ name: "390-en-white-static", width: 390, height: 844, lang: "en", theme: "day", motion: "static" });
  await goto(mobileEn, "/journey");
  await startAndReview(mobileEn, true);
  await planAndStart(mobileEn, true);
  await complete(mobileEn, true);
  await assertSurface(mobileEn, "keyboard-full-flow", "reopen-modify");
  await goto(mobileEn, "/my-auren");
  await activate(mobileEn.page.getByTestId("delete-completed"));
  await mobileEn.page.getByRole("alertdialog").waitFor();
  await assertSurface(mobileEn, "delete-confirm", "confirm-local-delete");
  await mobileEn.page.keyboard.press("Tab");
  await mobileEn.page.keyboard.press("Tab");
  if (!await mobileEn.page.getByRole("button", { name: "Cancel" }).evaluate((element) => element === document.activeElement)) failures.push("mobile delete dialog did not trap Tab focus");
  await mobileEn.page.keyboard.press("Escape");
  await mobileEn.page.waitForTimeout(50);
  if (!await mobileEn.page.getByTestId("delete-completed").evaluate((element) => element === document.activeElement)) failures.push("mobile delete dialog did not restore trigger focus");
  await activate(mobileEn.page.getByTestId("clear-journeys"));
  await mobileEn.page.getByRole("alertdialog").waitFor();
  await assertSurface(mobileEn, "clear-confirm", "confirm-local-delete");
  await mobileEn.page.keyboard.press("Escape");

  const mobileZh = await createCase({ name: "390-zh-night-reduced", width: 390, height: 844, lang: "zh-CN", theme: "night", motion: "reduced" });
  await goto(mobileZh, "/journey");
  await startAndReview(mobileZh, true, "minimal-handoff");
  await planAndStart(mobileZh, true);
  await activate(mobileZh.page.getByTestId("advance-stage"));
  await goto(mobileZh, "/my-auren");
  await mobileZh.page.getByTestId("resume-in_progress").waitFor();
  await assertSurface(mobileZh, "resume", "open-in_progress");
  const download = mobileZh.page.waitForEvent("download");
  await activate(mobileZh.page.getByTestId("export-journeys"));
  await download;
  await assertSurface(mobileZh, "export", "export-journeys");
  await mobileZh.page.evaluate(() => localStorage.setItem("auren-continuity-v1", "{"));
  await mobileZh.page.reload({ waitUntil: "domcontentloaded" });
  await mobileZh.page.getByTestId("reset-corrupt").waitFor();
  await assertSurface(mobileZh, "corrupt-reset", "reset-corrupt");

  for (const testCase of [desktopEn, desktopZh, tabletEn, tabletZh, mobileEn, mobileZh]) {
    failures.push(...testCase.runtimeErrors.map((error) => `${testCase.name}: ${error}`));
    await testCase.context.close();
  }

  const draftCase = await createCase({ name: "1024-en-white-draft", width: 1024, height: 900, lang: "en", theme: "day", motion: "full" });
  await goto(draftCase, "/journey");
  await draftCase.page.getByTestId("start-journey").click();
  await draftCase.page.evaluate(() => {
    const envelope = JSON.parse(localStorage.getItem("auren-continuity-v1"));
    const configured = envelope.sessions[0];
    envelope.sessions[0] = {
      ...configured,
      scenarioId: null,
      status: "draft",
      parameters: null,
      confirmations: { simulationBoundary: false },
      currentStageId: null,
      steps: configured.steps,
      plan: null,
      result: null,
      eventLog: [configured.eventLog[0]],
    };
    localStorage.setItem("auren-continuity-v1", JSON.stringify(envelope));
  });
  await draftCase.page.reload({ waitUntil: "domcontentloaded" });
  await draftCase.page.getByTestId("journey-draft").waitFor();
  await assertSurface(draftCase, "draft", null);
  failures.push(...draftCase.runtimeErrors.map((error) => `${draftCase.name}: ${error}`));
  await draftCase.context.close();

  const unavailableCase = await createCase({ name: "1024-en-night-unavailable", width: 1024, height: 900, lang: "en", theme: "night", motion: "reduced" });
  await unavailableCase.context.addInitScript(() => {
    const original = Storage.prototype.getItem;
    Storage.prototype.getItem = function getItem(key) {
      if (key === "auren-continuity-v1") throw new Error("storage unavailable fixture");
      return original.call(this, key);
    };
  });
  await goto(unavailableCase, "/my-auren");
  await unavailableCase.page.getByText("Local Journey storage is unavailable", { exact: true }).waitFor();
  await assertSurface(unavailableCase, "unavailable", null);
  failures.push(...unavailableCase.runtimeErrors.map((error) => `${unavailableCase.name}: ${error}`));
  await unavailableCase.context.close();

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(`${server.baseURL}/journey?lang=en`, { waitUntil: "domcontentloaded" });
  if (await noJsPage.locator(".journey-stage").count() !== 5) failures.push("no-JS Journey did not expose all five public stages");
  if (!await noJsPage.locator("noscript section").isVisible() || !(await noJsPage.locator("noscript").innerText()).includes("INTERACTION UNAVAILABLE")) failures.push("no-JS Journey did not explain why interaction is unavailable");
  if (await noJsPage.locator("[class*='interactiveShell']").isVisible()) failures.push("no-JS Journey exposed a non-working interactive shell");
  if (!(await noJsPage.locator("[class*='interactiveShell']").innerText()).includes("正在恢复本设备 Journey 状态")) failures.push("static HTML did not contain the loading state structure");
  await noJsPage.locator("[class*='interactiveShell']").evaluate((element) => element.setAttribute("style", "display:grid!important;visibility:visible!important"));
  await noJsPage.screenshot({ path: join(screenshotRoot, "390-static-html-loading-structure.png"), fullPage: true });
  await noJsPage.goto(`${server.baseURL}/my-auren?lang=zh-CN`, { waitUntil: "domcontentloaded" });
  if (!await noJsPage.locator("noscript section").isVisible() || !(await noJsPage.locator("noscript").innerText()).includes("交互不可用")) failures.push("no-JS My AUREN fallback was incomplete");
  if (await noJsPage.locator("[class*='interactiveShell']").isVisible()) failures.push("no-JS My AUREN exposed local controls");
  await noJs.close();

  if (failures.length) throw new Error(failures.join("\n"));
  process.stdout.write("Continuity experience matrix passed: 21 representative state captures/checks across 1440/1024/390, EN/ZH, both themes, full/reduced/static motion, keyboard focus/dialog paths, contrast, no-JS, overflow, images, and runtime checks.\n");
} finally {
  await browser.close();
  await server.close();
}
