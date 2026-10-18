import { test } from "playwright/test";

test("resume, review, export, delete, clear, reload, and corrupt reset", async () => {
  await import("../browser/my-auren-smoke.mjs");
});
