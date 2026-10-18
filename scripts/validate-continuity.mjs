import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const failures = [];
const read = (path) => readFileSync(join(root, path), "utf8");
const stableId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function extractConstArray(source, name) {
  const match = source.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\] as const`));
  if (!match) { failures.push(`Missing canonical array ${name}`); return []; }
  return [...match[1].matchAll(/"([^"]+)"/g)].map((entry) => entry[1]);
}

const idsSource = read("src/lib/domain/ids.ts");
const canonicalArrays = ["SERVICE_IDS", "JOURNEY_STAGE_IDS", "NETWORK_NODE_IDS", "SCENARIO_IDS", "JOURNEY_TEMPLATE_IDS", "JOURNEY_ROUTE_IDS"];
const ids = Object.fromEntries(canonicalArrays.map((name) => [name, extractConstArray(idsSource, name)]));
for (const [name, values] of Object.entries(ids)) {
  if (new Set(values).size !== values.length) failures.push(`${name} contains duplicate IDs`);
  if (values.some((value) => !stableId.test(value))) failures.push(`${name} contains a non-stable ID`);
}

const relations = read("src/content/relations.ts");
for (const serviceId of ids.SERVICE_IDS) if (!relations.includes(`${serviceId}:`)) failures.push(`Missing service relation for ${serviceId}`);
const relatedNodeIds = [...relations.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g)].map((match) => match[1]).filter((value) => value.includes("gateway") || value.includes("corridor") || value.includes("station") || value.includes("orbit") || value.includes("infrastructure"));
for (const nodeId of relatedNodeIds) if (!ids.NETWORK_NODE_IDS.includes(nodeId)) failures.push(`Relation uses unknown network node ${nodeId}`);
if (new Set(relatedNodeIds).size < 5) failures.push("Service relations do not cover the core conceptual Network nodes");

const truth = read("src/lib/domain/truth.ts");
for (const axis of ["provenance", "lifecycle", "certainty", "experience", "operationalStatus"]) if (!truth.includes(axis)) failures.push(`Truth model missing ${axis}`);
if (!truth.includes("SIMULATED_NON_OPERATIONAL_TRUTH")) failures.push("Missing simulated/non-operational truth preset");

const records = read("src/content/records.ts");
const factualRecords = records.slice(0, records.indexOf("export const journalEntries"));
if (/sources:\s*\[\s*\]/.test(factualRecords)) failures.push("A factual archive or mission record has no source");
const reviewedDates = [...records.matchAll(/reviewedAt:\s*"([^"]+)"/g)].map((match) => match[1]);
if (reviewedDates.length === 0 || reviewedDates.some((value) => !Number.isFinite(Date.parse(value)) || Date.parse(value) > Date.now())) failures.push("Record reviewedAt values are missing, invalid, or future-dated");
const missionBlock = records.slice(records.indexOf("export const missionRecords"), records.indexOf("export const journalEntries"));
const missionCount = (missionBlock.match(/\n\s+slug:/g) ?? []).length;
const missionUpdates = (missionBlock.match(/\n\s+updatedAt:/g) ?? []).length;
if (missionCount === 0 || missionCount !== missionUpdates) failures.push("Every current mission must have an updatedAt freshness marker");
if (![...records.matchAll(/url:\s*"([^"]+)"/g)].every((match) => match[1].startsWith("https://"))) failures.push("Record sources must use HTTPS URLs");

const model = read("src/lib/journey/model.ts");
const serialization = read("src/lib/journey/serialization.ts");
const sessionBlock = model.slice(model.indexOf("export type JourneySessionV1"), model.indexOf("export const JOURNEY_ERROR_CODES"));
const forbiddenFields = ["name", "email", "phone", "address", "identityNumber", "health", "payment", "credential", "rawInput", "prompt", "message"];
for (const field of forbiddenFields) {
  if (new RegExp(`\\b${field}\\??\\s*:`).test(sessionBlock)) failures.push(`JourneySession contains forbidden field ${field}`);
}
if (!serialization.includes("hasExactKeys") || !serialization.includes("REPLAY_MISMATCH")) failures.push("Storage boundary is not fail-closed with replay validation");

const aiRouter = read("src/components/ai/AIRouter.tsx");
if (/searchParams\.set\(["']route["']/.test(aiRouter)) failures.push("AIRouter still emits route pseudo-state");
if (/localStorage|sessionStorage/.test(aiRouter)) failures.push("AIRouter writes browser storage directly");

const sitemap = read("out/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
if (urls.length === 0) failures.push("Generated sitemap contains no public routes");
for (const url of urls) {
  const output = url.pathname === "/" ? "out/index.html" : `out${url.pathname}.html`;
  if (!existsSync(join(root, output))) failures.push(`Sitemap target missing: ${output}`);
}

for (const path of ["dist/client", "dist/server/index.js", "dist/.openai/hosting.json"]) if (!existsSync(join(root, path))) failures.push(`Static package missing ${path}`);
if (existsSync(join(root, "dist/.openai/hosting.json")) && read("dist/.openai/hosting.json").trim() !== "{}") failures.push("dist/.openai/hosting.json must equal {}");

if (failures.length) throw new Error(`Continuity validation failed:\n${failures.map((failure) => `- ${failure}`).join("\n")}`);
process.stdout.write(`Continuity validation passed: ${Object.values(ids).flat().length} canonical IDs, ${urls.length} discovered routes, truth/relations/source/freshness/privacy contracts, and all Sites package artifacts.\n`);
