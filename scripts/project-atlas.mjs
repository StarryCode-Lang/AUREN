import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = join(root, "docs", "project-atlas", "catalog.json");
const allowedStatuses = new Set([
  "implemented",
  "partial",
  "conceptual",
  "simulated",
  "planned",
  "deprecated",
]);

function readCatalog() {
  return JSON.parse(readFileSync(catalogPath, "utf8"));
}

function writeCatalog(catalog) {
  writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
}

function walk(directory, predicate = () => true) {
  if (!existsSync(directory)) return [];
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(path, predicate));
    else if (entry.isFile() && predicate(path)) files.push(path);
  }
  return files;
}

function gitCommit() {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
  } catch {
    return null;
  }
}

function graphStats() {
  const path = join(root, "graphify-out", "graph.json");
  if (!existsSync(path)) return { version: null, nodes: null, edges: null };
  const graph = JSON.parse(readFileSync(path, "utf8"));
  const versionPath = join(root, ".codex", "skills", "graphify", ".graphify_version");
  const nodes = Array.isArray(graph.nodes) ? graph.nodes.length : Object.keys(graph.nodes ?? {}).length;
  const edges = Array.isArray(graph.edges) ? graph.edges.length : Array.isArray(graph.links) ? graph.links.length : Object.keys(graph.edges ?? {}).length;
  const installedVersion = existsSync(versionPath) ? readFileSync(versionPath, "utf8").trim() : null;
  return { version: graph.version ?? graph.graphify_version ?? installedVersion, nodes, edges };
}

function registeredRoutes() {
  const text = readFileSync(join(root, "src", "lib", "site-map.ts"), "utf8");
  const block = text.match(/SITE_ROUTES\s*=\s*\{([\s\S]*?)\}\s*as const/)?.[1] ?? "";
  return [...block.matchAll(/:\s*["']([^"']+)["']/g)].map((match) => match[1]);
}

function update(catalog) {
  const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".md", ".mdx", ".json", ".css"]);
  catalog.observed = {
    updatedAt: new Date().toISOString(),
    commit: gitCommit(),
    sourceFiles: walk(join(root, "src"), (path) => sourceExtensions.has(extname(path))).length,
    pageEntries: walk(join(root, "src", "app"), (path) => /(^|\\|\/)page\.(tsx|ts|mdx)$/.test(path)).length,
    publicAssets: walk(join(root, "public", "assets")).length,
    registeredRoutes: registeredRoutes(),
    graph: graphStats(),
  };
  return catalog;
}

function check(catalog) {
  const errors = [];
  if (catalog.schemaVersion !== 1) errors.push("schemaVersion must be 1");
  if (!Array.isArray(catalog.features) || catalog.features.length === 0) errors.push("features must not be empty");
  if (!Array.isArray(catalog.activity)) errors.push("activity must be an array");

  const ids = new Set();
  for (const feature of catalog.features ?? []) {
    if (!feature.id || ids.has(feature.id)) errors.push(`duplicate or missing feature id: ${feature.id ?? "<missing>"}`);
    ids.add(feature.id);
    if (!allowedStatuses.has(feature.status)) errors.push(`invalid status for ${feature.id}: ${feature.status}`);
    for (const path of feature.implementation ?? []) {
      if (!existsSync(join(root, path))) errors.push(`missing implementation for ${feature.id}: ${path}`);
    }
  }

  for (const path of Object.values(catalog.sources ?? {})) {
    if (path === "graphify-out/graph.json" && !existsSync(join(root, path))) continue;
    if (!existsSync(join(root, path))) errors.push(`missing source: ${path}`);
  }

  if (errors.length) {
    throw new Error(`Project Atlas check failed:\n- ${errors.join("\n- ")}`);
  }
  console.log(`Project Atlas OK: ${catalog.features.length} features, ${catalog.activity.length} activities.`);
}

function options(args) {
  const parsed = {};
  for (let index = 0; index < args.length; index += 2) {
    const key = args[index]?.replace(/^--/, "");
    const value = args[index + 1];
    if (!key || value === undefined) throw new Error(`Invalid option: ${args[index] ?? "<missing>"}`);
    parsed[key] = value;
  }
  return parsed;
}

const [command = "check", ...args] = process.argv.slice(2);
let catalog = readCatalog();

if (command === "update") {
  catalog = update(catalog);
  writeCatalog(catalog);
  console.log(`Project Atlas updated: ${relative(root, catalogPath)}.`);
} else if (command === "check") {
  check(catalog);
} else if (command === "log") {
  const input = options(args);
  if (!input.summary) throw new Error("--summary is required");
  catalog.activity.push({
    at: new Date().toISOString(),
    type: input.type ?? "development",
    summary: input.summary,
    status: input.status ?? "completed",
    files: input.files ? input.files.split(",").map((path) => path.trim()).filter(Boolean) : [],
  });
  catalog = update(catalog);
  writeCatalog(catalog);
  console.log(`Project Atlas logged: ${input.summary}`);
} else {
  throw new Error(`Unknown command: ${command}`);
}
