import { test } from "playwright/test";

test("truth, accessibility, responsive, motion, and no-JS matrix", async () => {
  await import("../browser/continuity-experience-smoke.mjs");
});
