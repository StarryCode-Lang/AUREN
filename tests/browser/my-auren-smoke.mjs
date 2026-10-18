import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { startStaticSiteServer } from "./static-site-server.mjs";

const server = await startStaticSiteServer({ port: 4183 });
const browser = await chromium.launch({ headless: true });
const failures = [];

async function configureAndPlan(page, handoff = "minimal-handoff") {
  await page.getByTestId("start-journey").click();
  await page.getByTestId("journey-configured").waitFor();
  await page.locator(`input[value="${handoff}"]`).check();
  await page.locator("input[type='checkbox']").check();
  await page.getByTestId("review-plan").click();
  await page.getByTestId("attach-plan").click();
  await page.getByTestId("start-stages").click();
}

async function complete(page) {
  for (let index = 0; index < 6; index += 1) await page.getByTestId("advance-stage").click();
  await page.getByTestId("journey-brief").waitFor();
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  await context.addInitScript(() => {
    localStorage.setItem("auren-theme", "night");
    localStorage.setItem("auren-lang", "en");
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(`console: ${message.text()}`); });
  page.on("pageerror", (error) => errors.push(`page: ${error.message}`));

  await page.goto(`${server.baseURL}/journey.html?lang=en`, { waitUntil: "domcontentloaded" });
  await configureAndPlan(page, "guided-handoff");
  await complete(page);
  await page.goto(`${server.baseURL}/my-auren.html?lang=en`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("resume-completed").waitFor();

  await page.getByTestId("start-another-journey").click();
  await page.getByTestId("journey-empty").waitFor();
  await configureAndPlan(page, "minimal-handoff");
  await page.getByTestId("advance-stage").click();
  await page.goto(`${server.baseURL}/my-auren.html?lang=en`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("resume-in_progress").waitFor();
  await page.getByTestId("resume-completed").waitFor();

  await page.getByTestId("open-completed").click();
  await page.getByTestId("journey-brief").waitFor();
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.getByTestId("resume-completed").waitFor();

  await page.getByTestId("open-in_progress").click();
  await page.getByTestId("journey-active").waitFor();
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.getByTestId("resume-in_progress").waitFor();

  const downloadPromise = page.waitForEvent("download");
  await page.getByTestId("export-journeys").click();
  const download = await downloadPromise;
  if (!download.suggestedFilename().startsWith("auren-simulated-local-device-data-")) failures.push("export filename did not preserve simulated/local boundary");
  const downloadPath = await download.path();
  const exported = JSON.parse(await readFile(downloadPath, "utf8"));
  if (exported.boundary !== "SIMULATED" || exported.storageScope !== "LOCAL DEVICE DATA" || exported.store.sessions.length !== 2) {
    failures.push("export did not contain exactly the two allow-listed local records and boundary markers");
  }
  if (/private-test-phrase|name|email|payment|health/i.test(JSON.stringify(exported.store))) failures.push("export contained a forbidden sensitive/free-text token");

  await page.getByTestId("delete-in_progress").click();
  await page.keyboard.press("Escape");
  if (await page.getByTestId("confirm-local-delete").count()) failures.push("Escape did not cancel delete confirmation");
  if (!await page.getByTestId("resume-in_progress").count()) failures.push("cancelled delete removed the active record");
  await page.getByTestId("delete-in_progress").click();
  await page.getByTestId("confirm-local-delete").click();
  await page.getByTestId("resume-completed").waitFor();
  if (await page.getByTestId("resume-in_progress").count()) failures.push("deleted active record remained in UI");
  const afterDelete = await page.evaluate(() => JSON.parse(localStorage.getItem("auren-continuity-v1")));
  if (afterDelete.sessions.length !== 1 || afterDelete.sessions[0].status !== "completed") failures.push("delete one removed or retained the wrong sessions");

  await page.getByTestId("clear-journeys").click();
  await page.getByTestId("confirm-local-delete").click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByTestId("my-auren-empty").waitFor();
  const cleared = await page.evaluate(() => ({
    journey: localStorage.getItem("auren-continuity-v1"),
    lang: localStorage.getItem("auren-lang"),
    theme: localStorage.getItem("auren-theme"),
  }));
  if (cleared.journey !== null || cleared.lang !== "en" || cleared.theme !== "night") failures.push("clear did not isolate Journey data from language/theme preferences");

  await page.evaluate(() => localStorage.setItem("auren-continuity-v1", "{"));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByTestId("reset-corrupt").waitFor();
  if (await page.evaluate(() => localStorage.getItem("auren-continuity-v1")) !== "{") failures.push("corrupt raw data was overwritten before reset");
  await page.getByTestId("reset-corrupt").click();
  await page.getByTestId("my-auren-empty").waitFor();
  failures.push(...errors);
  await context.close();

  for (const viewport of [{ width: 1024, height: 900 }, { width: 390, height: 844 }]) {
    const responsiveContext = await browser.newContext({ viewport, reducedMotion: "reduce" });
    await responsiveContext.addInitScript(() => localStorage.setItem("auren-theme", "night"));
    const responsivePage = await responsiveContext.newPage();
    await responsivePage.goto(`${server.baseURL}/my-auren.html?lang=zh-CN`, { waitUntil: "domcontentloaded" });
    await responsivePage.getByTestId("my-auren-empty").waitFor();
    const overflow = await responsivePage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    if (overflow) failures.push(`my-auren ${viewport.width}px horizontal overflow`);
    await responsiveContext.close();
  }

  const unavailableContext = await browser.newContext({ viewport: { width: 1024, height: 900 } });
  await unavailableContext.addInitScript(() => {
    const original = Storage.prototype.getItem;
    Storage.prototype.getItem = function getItem(key) {
      if (key === "auren-continuity-v1") throw new Error("storage unavailable fixture");
      return original.call(this, key);
    };
  });
  const unavailablePage = await unavailableContext.newPage();
  await unavailablePage.goto(`${server.baseURL}/my-auren.html?lang=en`, { waitUntil: "domcontentloaded" });
  await unavailablePage.getByText("Local Journey storage is unavailable", { exact: true }).waitFor();
  await unavailableContext.close();

  if (failures.length > 0) throw new Error(failures.join("\n"));
  process.stdout.write("My AUREN smoke passed: active/completed resume, back/forward, export, delete one, clear all, corrupt reset, unavailable fallback, preferences, and responsive states.\n");
} finally {
  await browser.close();
  await server.close();
}
