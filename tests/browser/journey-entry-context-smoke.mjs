import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { startStaticSiteServer } from "./static-site-server.mjs";

const RAW_INPUT = "private-test-phrase travel to the moon";
const server = await startStaticSiteServer({ port: 4184 });
const browser = await chromium.launch({ headless: true });
const failures = [];

function comparableEntry(session) {
  return {
    schemaVersion: session.schemaVersion,
    scenarioId: session.scenarioId,
    status: session.status,
    parameters: session.parameters,
    confirmations: session.confirmations,
    currentStageId: session.currentStageId,
    steps: session.steps,
    plan: session.plan,
    result: session.result,
    eventTypes: session.eventLog.map((event) => event.type),
  };
}

async function stored(page) {
  return page.evaluate(() => ({
    raw: localStorage.getItem("auren-continuity-v1"),
    historyState: history.state,
    url: location.href,
  }));
}

async function activeSession(page) {
  return page.evaluate(() => {
    const envelope = JSON.parse(localStorage.getItem("auren-continuity-v1"));
    return envelope.sessions.find((session) => session.sessionId === envelope.activeSessionId);
  });
}

async function configureAndComplete(page) {
  await page.locator("input[value='guided-handoff']").check();
  await page.locator("input[type='checkbox']").check();
  await page.getByTestId("review-plan").click();
  await page.getByTestId("attach-plan").click();
  await page.getByTestId("start-stages").click();
  for (let index = 0; index < 6; index += 1) await page.getByTestId("advance-stage").click();
  await page.getByTestId("journey-brief").waitFor();
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const runtime = [];
  page.on("console", (message) => { if (message.type() === "error") runtime.push(message.text()); });
  page.on("pageerror", (error) => runtime.push(error.message));

  await page.goto(`${server.baseURL}/?lang=en`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("ai-intent-input").fill(RAW_INPUT);
  await page.getByTestId("ai-intent-submit").click();
  await page.getByTestId("ai-intent-result").waitFor();
  let privacy = await stored(page);
  if (privacy.url.includes("route=") || privacy.url.includes("private-test-phrase")) failures.push("classified home URL retained route pseudo-state or raw input");
  if (privacy.historyState !== null && JSON.stringify(privacy.historyState).includes("private-test-phrase")) failures.push("history state retained raw input");

  await page.getByTestId("ai-intent-start").click();
  await page.getByTestId("journey-empty").waitFor();
  const entryUrl = new URL(page.url());
  if (entryUrl.pathname !== "/journey" || entryUrl.searchParams.get("scenario") !== "first-lunar-visit" || entryUrl.searchParams.get("template") !== "first-lunar-visit") failures.push("travel entry did not use the allow-listed Journey prefill");
  if ([...entryUrl.searchParams.keys()].some((key) => !["lang", "intent", "scenario", "template"].includes(key))) failures.push("travel entry emitted a non-allow-listed query key");
  if (await page.evaluate(() => localStorage.getItem("auren-continuity-v1")) !== null) failures.push("AI entry created a Journey before explicit user start");

  await page.getByTestId("start-journey").click();
  await page.getByTestId("journey-configured").waitFor();
  const aiEntry = await activeSession(page);
  await configureAndComplete(page);

  await page.goto(`${server.baseURL}/network?lang=en`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("journey-network-context").waitFor();
  const contextText = await page.getByTestId("journey-network-context").innerText();
  if (!contextText.includes("Earth Gateway") || !contextText.includes("SIMULATED")) failures.push("Network context did not project conceptual handovers and boundary");
  if (await page.locator(".route-guide").count()) failures.push("RouteGuide claimed progress alongside active Journey context");
  const beforeReturn = JSON.stringify(await activeSession(page));
  await page.getByTestId("journey-network-context").getByRole("link").click();
  await page.getByTestId("journey-brief").waitFor();
  if (JSON.stringify(await activeSession(page)) !== beforeReturn) failures.push("read-only Network round trip changed Journey state");

  await page.goto(`${server.baseURL}/services/transit?lang=en`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("journey-service-context-transit").waitFor();
  if (!(await page.getByTestId("journey-service-context-transit").innerText()).includes("Role in the active simulated plan")) failures.push("Service page did not explain its active-plan role");

  await page.goto(`${server.baseURL}/my-auren?lang=en`, { waitUntil: "domcontentloaded" });
  const downloadPromise = page.waitForEvent("download");
  await page.getByTestId("export-journeys").click();
  const download = await downloadPromise;
  const exported = await readFile(await download.path(), "utf8");
  privacy = await stored(page);
  for (const source of [privacy.raw ?? "", privacy.url, JSON.stringify(privacy.historyState), exported, runtime.join("\n")]) {
    if (source.includes("private-test-phrase")) failures.push("raw AI input crossed an allowed privacy boundary");
  }
  await context.close();

  const manualContext = await browser.newContext({ viewport: { width: 1024, height: 900 } });
  const manualPage = await manualContext.newPage();
  await manualPage.goto(`${server.baseURL}/journey?lang=en`, { waitUntil: "domcontentloaded" });
  await manualPage.getByTestId("start-journey").click();
  await manualPage.getByTestId("journey-configured").waitFor();
  const manualEntry = await activeSession(manualPage);
  if (JSON.stringify(comparableEntry(manualEntry)) !== JSON.stringify(comparableEntry(aiEntry))) failures.push("manual and AI First Lunar Visit entries did not create the same schema/default command state");
  await manualContext.close();

  const cargoContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const cargoPage = await cargoContext.newPage();
  await cargoPage.goto(`${server.baseURL}/?lang=zh-CN`, { waitUntil: "domcontentloaded" });
  await cargoPage.getByTestId("ai-intent-input").fill("我需要货运 cargo logistics");
  await cargoPage.getByTestId("ai-intent-submit").click();
  await cargoPage.getByTestId("ai-intent-start").click();
  await cargoPage.waitForURL(/\/services\/logistics/);
  if (new URL(cargoPage.url()).searchParams.has("route")) failures.push("cargo browsing recommendation retained route pseudo-state");
  if (await cargoPage.evaluate(() => localStorage.getItem("auren-continuity-v1")) !== null) failures.push("cargo browsing recommendation created a Journey session");
  const cargoOverflow = await cargoPage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (cargoOverflow) failures.push("cargo mobile path overflowed horizontally");
  await cargoContext.close();

  const emptyContext = await browser.newContext();
  const emptyPage = await emptyContext.newPage();
  await emptyPage.goto(`${server.baseURL}/network?lang=zh-CN`, { waitUntil: "domcontentloaded" });
  if (await emptyPage.getByTestId("journey-network-context").count()) failures.push("Network rendered an empty Journey dashboard without an active plan");
  if (!await emptyPage.locator("#network-concept-title").count()) failures.push("Network concept content disappeared without an active plan");
  await emptyContext.close();

  if (failures.length) throw new Error(failures.join("\n"));
  process.stdout.write("Unified entry/context smoke passed: AI/manual parity, explicit consent, allow-listed URLs, raw-input privacy, static cargo routing, read-only Network/Service context, and no empty dashboard.\n");
} finally {
  await browser.close();
  await server.close();
}
