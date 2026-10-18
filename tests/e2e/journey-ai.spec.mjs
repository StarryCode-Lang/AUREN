import { test } from "playwright/test";

test("AI/manual parity, static browse intents, context, and raw-input privacy", async () => {
  await import("../browser/journey-entry-context-smoke.mjs");
});
