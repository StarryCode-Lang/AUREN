/**
 * Remove regenerable build, test and analysis artifacts.
 *
 * This never touches source, configuration, runtime assets, visual references or
 * dependency installs. Run it after a verification pass to leave a clean worktree.
 *
 * Usage: node scripts/clean.mjs
 */
import { existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const targets = [
  ".next",
  "out",
  "dist",
  "output",
  "test-results",
  "playwright-report",
  "blob-report",
  "coverage",
  "graphify-out",
  "tsconfig.tsbuildinfo",
];

let removed = 0;
for (const target of targets) {
  const path = join(root, target);
  if (!existsSync(path)) continue;
  rmSync(path, { recursive: true, force: true });
  removed += 1;
  console.log(`removed ${target}`);
}

console.log(`Clean complete: ${removed} regenerable path(s) removed, ${targets.length - removed} already absent.`);
