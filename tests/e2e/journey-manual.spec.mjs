import { test } from "playwright/test";

test("manual minimal/guided Journey and causal plan structures", async () => {
  await import("../browser/journey-manual-smoke.mjs");
});
