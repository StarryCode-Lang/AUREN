import { test } from "playwright/test";

test("versioned reload continuity and corrupt-data preservation", async () => {
  await import("../browser/journey-storage-smoke.mjs");
});
