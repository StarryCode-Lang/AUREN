/**
 * Knowledge sync gate.
 *
 * The Project Atlas under docs/project-atlas is the committed source of truth and always
 * runs. Graphify is an optional local analysis tool: when its CLI is installed the graph is
 * refreshed and checked, otherwise the step is skipped with an explicit notice so that a
 * fresh clone can still run `npm run verify` without extra tooling.
 *
 * Usage: node scripts/knowledge.mjs <update|check|hook-check>
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const command = process.argv[2] ?? "check";

const graphifyCandidates = process.platform === "win32"
  ? ["graphify.cmd", "graphify.exe", "graphify"]
  : ["graphify"];

function resolveGraphify() {
  const override = process.env.GRAPHIFY_COMMAND?.trim();
  if (override) return override;
  const locator = process.platform === "win32" ? "where" : "which";
  for (const candidate of graphifyCandidates) {
    try {
      execFileSync(locator, [candidate], { stdio: "ignore" });
      return candidate;
    } catch {
      // Not on PATH; try the next candidate.
    }
  }
  return null;
}

/**
 * Run the graphify CLI. Windows installers commonly expose a .cmd shim, which cannot be
 * started directly by execFile, so a shell fallback is used when that happens.
 */
function runGraphify(binary, args) {
  try {
    execFileSync(binary, args, { cwd: root, stdio: "inherit" });
  } catch (error) {
    if (error?.code !== "EINVAL" && error?.code !== "ENOEXEC") throw error;
    execFileSync(binary, args, { cwd: root, stdio: "inherit", shell: true });
  }
}

function run(file, args) {
  execFileSync(file, args, { cwd: root, stdio: "inherit" });
}

function atlas(action) {
  run(process.execPath, [join("scripts", "project-atlas.mjs"), action]);
}

function hasLocalGraph() {
  return existsSync(join(root, "graphify-out", "graph.json"));
}

function graphifyUpdate() {
  const binary = resolveGraphify();
  if (!binary) {
    console.log("Graphify CLI not found: skipping the optional graph refresh.");
    return;
  }
  try {
    runGraphify(binary, ["update", "."]);
  } catch (error) {
    console.warn(`Graphify update failed (${error?.message ?? error}). The optional graph step is skipped; the Project Atlas was still updated.`);
  }
}

function graphifyCheck() {
  const binary = resolveGraphify();
  if (!binary) {
    console.log("Graphify CLI not found: skipping the optional graph check.");
    return;
  }
  if (!hasLocalGraph()) {
    console.log("No local graphify-out/graph.json: skipping the optional graph check.");
    return;
  }
  runGraphify(binary, ["check-update", "."]);
}

if (command === "update") {
  atlas("update");
  graphifyUpdate();
} else if (command === "check") {
  atlas("check");
  graphifyCheck();
} else if (command === "hook-check") {
  // Editor hook entry point: never fail the surrounding tool when graphify is absent.
  const binary = resolveGraphify();
  if (binary) {
    try {
      runGraphify(binary, ["hook-check"]);
    } catch {
      process.exitCode = 0;
    }
  }
} else {
  throw new Error(`Unknown command: ${command}`);
}
