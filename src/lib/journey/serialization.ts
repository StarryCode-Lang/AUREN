import {
  JOURNEY_ROUTE_IDS,
  JOURNEY_STAGE_IDS,
  SCENARIO_IDS,
  SERVICE_IDS,
} from "@/lib/domain/ids";
import {
  SIMULATED_NON_OPERATIONAL_TRUTH,
  type TruthDescriptor,
} from "@/lib/domain/truth";
import {
  DISCLOSURE_PREFERENCES,
  HANDOFF_PREFERENCES,
  JOURNEY_PROFILE_IDS,
  JOURNEY_SESSION_SCHEMA_VERSION,
  JOURNEY_SESSION_STATUSES,
  PURPOSE_CATEGORIES,
  STAY_RANGES,
  type FirstLunarVisitParameters,
  type JourneyEvent,
  type JourneyPlanReference,
  type JourneyResultReference,
  type JourneySessionV1,
  type JourneyStepState,
} from "@/lib/journey/model";
import { replayJourneyEvents } from "@/lib/journey/reducer";

export const JOURNEY_STORE_KEY = "auren-continuity-v1" as const;
export const JOURNEY_STORE_SCHEMA_VERSION = 1 as const;
export const JOURNEY_STORE_MAX_SESSIONS = 32;
export const JOURNEY_STORE_MAX_EVENTS_PER_SESSION = 256;
export const JOURNEY_STORE_MAX_RAW_BYTES = 512 * 1024;

export type JourneyStoreEnvelopeV1 = Readonly<{
  schemaVersion: typeof JOURNEY_STORE_SCHEMA_VERSION;
  sessions: readonly JourneySessionV1[];
  activeSessionId: string | null;
  updatedAt: string;
}>;

export const JOURNEY_SERIALIZATION_ERROR_CODES = [
  "INVALID_JSON",
  "INVALID_SHAPE",
  "UNKNOWN_FIELD",
  "UNKNOWN_ID",
  "INVALID_TIMESTAMP",
  "LIMIT_EXCEEDED",
  "REPLAY_MISMATCH",
] as const;

export type JourneySerializationErrorCode = (typeof JOURNEY_SERIALIZATION_ERROR_CODES)[number];

export type JourneySerializationError = Readonly<{
  code: JourneySerializationErrorCode;
  path: string;
  message: string;
}>;

export type JourneyDecodeResult<T> =
  | Readonly<{ ok: true; value: T }>
  | Readonly<{ ok: false; error: JourneySerializationError }>;

const STABLE_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_ID_LENGTH = 256;
const MAX_TIMESTAMP_LENGTH = 64;

function success<T>(value: T): JourneyDecodeResult<T> {
  return { ok: true, value };
}

function failure(
  code: JourneySerializationErrorCode,
  path: string,
  message: string,
): JourneyDecodeResult<never> {
  return { ok: false, error: { code, path, message } };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasExactKeys(
  value: Record<string, unknown>,
  keys: readonly string[],
  path: string,
): JourneyDecodeResult<true> {
  const expected = new Set(keys);
  const unknown = Object.keys(value).find((key) => !expected.has(key));
  if (unknown) return failure("UNKNOWN_FIELD", `${path}.${unknown}`, "Unknown fields are not accepted.");
  const missing = keys.find((key) => !Object.prototype.hasOwnProperty.call(value, key));
  if (missing) return failure("INVALID_SHAPE", `${path}.${missing}`, "Required field is missing.");
  return success(true);
}

function isKnown<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === "string" && values.includes(value as T);
}

function decodeStableId(value: unknown, path: string): JourneyDecodeResult<string> {
  if (
    typeof value !== "string"
    || value.length === 0
    || value.length > MAX_ID_LENGTH
    || !STABLE_ID_PATTERN.test(value)
  ) {
    return failure("UNKNOWN_ID", path, "Expected a bounded stable ID.");
  }
  return success(value);
}

function isTimestamp(value: unknown): value is string {
  return typeof value === "string"
    && value.length > 0
    && value.length <= MAX_TIMESTAMP_LENGTH
    && Number.isFinite(Date.parse(value));
}

function decodeTimestamp(value: unknown, path: string): JourneyDecodeResult<string> {
  return isTimestamp(value)
    ? success(value)
    : failure("INVALID_TIMESTAMP", path, "Expected a valid bounded timestamp.");
}

function decodeStringArray<T extends string>(
  value: unknown,
  canonical: readonly T[],
  path: string,
  maximum = canonical.length,
): JourneyDecodeResult<readonly T[]> {
  if (!Array.isArray(value)) return failure("INVALID_SHAPE", path, "Expected an array.");
  if (value.length > maximum) return failure("LIMIT_EXCEEDED", path, "Array exceeds its storage limit.");
  const decoded: T[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const candidate = value[index];
    if (!isKnown(canonical, candidate)) {
      return failure("UNKNOWN_ID", `${path}[${index}]`, "Unknown canonical ID.");
    }
    decoded.push(candidate);
  }
  if (new Set(decoded).size !== decoded.length) {
    return failure("INVALID_SHAPE", path, "Duplicate IDs are not accepted.");
  }
  return success(decoded);
}

function decodeTruth(value: unknown, path: string): JourneyDecodeResult<TruthDescriptor> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", path, "Expected a truth descriptor.");
  const keys = ["provenance", "lifecycle", "certainty", "experience", "operationalStatus"] as const;
  const shape = hasExactKeys(value, keys, path);
  if (!shape.ok) return shape;
  for (const key of keys) {
    if (value[key] !== SIMULATED_NON_OPERATIONAL_TRUTH[key]) {
      return failure("INVALID_SHAPE", `${path}.${key}`, "Stored Journey truth must remain simulated and non-operational.");
    }
  }
  return success({ ...SIMULATED_NON_OPERATIONAL_TRUTH });
}

function decodeParameters(value: unknown, path: string): JourneyDecodeResult<FirstLunarVisitParameters> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", path, "Expected Journey parameters.");
  const shape = hasExactKeys(
    value,
    ["purposeCategory", "stayRange", "handoffPreference", "disclosurePreference"],
    path,
  );
  if (!shape.ok) return shape;
  if (!isKnown(PURPOSE_CATEGORIES, value.purposeCategory)) {
    return failure("UNKNOWN_ID", `${path}.purposeCategory`, "Unknown purpose category.");
  }
  if (!isKnown(STAY_RANGES, value.stayRange)) {
    return failure("UNKNOWN_ID", `${path}.stayRange`, "Unknown stay range.");
  }
  if (!isKnown(HANDOFF_PREFERENCES, value.handoffPreference)) {
    return failure("UNKNOWN_ID", `${path}.handoffPreference`, "Unknown handoff preference.");
  }
  if (!isKnown(DISCLOSURE_PREFERENCES, value.disclosurePreference)) {
    return failure("UNKNOWN_ID", `${path}.disclosurePreference`, "Unknown disclosure preference.");
  }
  return success({
    purposeCategory: value.purposeCategory,
    stayRange: value.stayRange,
    handoffPreference: value.handoffPreference,
    disclosurePreference: value.disclosurePreference,
  });
}

function decodePlanReference(value: unknown, path: string): JourneyDecodeResult<JourneyPlanReference> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", path, "Expected a Journey plan reference.");
  const shape = hasExactKeys(
    value,
    ["planId", "scenarioId", "profileId", "routeId", "parameters", "serviceIds", "stageIds", "truth"],
    path,
  );
  if (!shape.ok) return shape;
  const planId = decodeStableId(value.planId, `${path}.planId`);
  if (!planId.ok) return planId;
  if (!isKnown(SCENARIO_IDS, value.scenarioId)) {
    return failure("UNKNOWN_ID", `${path}.scenarioId`, "Unknown scenario ID.");
  }
  if (!isKnown(JOURNEY_PROFILE_IDS, value.profileId)) {
    return failure("UNKNOWN_ID", `${path}.profileId`, "Unknown profile ID.");
  }
  if (!isKnown(JOURNEY_ROUTE_IDS, value.routeId)) {
    return failure("UNKNOWN_ID", `${path}.routeId`, "Unknown route ID.");
  }
  const parameters = decodeParameters(value.parameters, `${path}.parameters`);
  if (!parameters.ok) return parameters;
  const serviceIds = decodeStringArray(value.serviceIds, SERVICE_IDS, `${path}.serviceIds`);
  if (!serviceIds.ok) return serviceIds;
  const stageIds = decodeStringArray(value.stageIds, JOURNEY_STAGE_IDS, `${path}.stageIds`);
  if (!stageIds.ok) return stageIds;
  const truth = decodeTruth(value.truth, `${path}.truth`);
  if (!truth.ok) return truth;
  return success({
    planId: planId.value,
    scenarioId: value.scenarioId,
    profileId: value.profileId,
    routeId: value.routeId,
    parameters: parameters.value,
    serviceIds: serviceIds.value,
    stageIds: stageIds.value,
    truth: truth.value,
  });
}

function decodeResultReference(value: unknown, path: string): JourneyDecodeResult<JourneyResultReference> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", path, "Expected a Journey result reference.");
  const shape = hasExactKeys(value, ["resultId", "planId"], path);
  if (!shape.ok) return shape;
  const resultId = decodeStableId(value.resultId, `${path}.resultId`);
  if (!resultId.ok) return resultId;
  const planId = decodeStableId(value.planId, `${path}.planId`);
  if (!planId.ok) return planId;
  return success({ resultId: resultId.value, planId: planId.value });
}

function decodeStep(value: unknown, path: string): JourneyDecodeResult<JourneyStepState> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", path, "Expected a Journey step.");
  const shape = hasExactKeys(value, ["stageId", "status", "completedAt"], path);
  if (!shape.ok) return shape;
  if (!isKnown(JOURNEY_STAGE_IDS, value.stageId)) {
    return failure("UNKNOWN_ID", `${path}.stageId`, "Unknown stage ID.");
  }
  if (!isKnown(["pending", "active", "completed"] as const, value.status)) {
    return failure("INVALID_SHAPE", `${path}.status`, "Unknown step status.");
  }
  if (value.completedAt !== null && !isTimestamp(value.completedAt)) {
    return failure("INVALID_TIMESTAMP", `${path}.completedAt`, "Invalid completion timestamp.");
  }
  return success({
    stageId: value.stageId,
    status: value.status,
    completedAt: value.completedAt,
  });
}

function decodeEvent(value: unknown, path: string): JourneyDecodeResult<JourneyEvent> {
  if (!isRecord(value) || typeof value.type !== "string") {
    return failure("INVALID_SHAPE", path, "Expected a typed Journey event.");
  }

  const baseKeys = ["type", "eventId", "sessionId", "occurredAt"];
  const extraKeys: Readonly<Record<JourneyEvent["type"], readonly string[]>> = {
    SESSION_CREATED: [],
    SCENARIO_SELECTED: ["scenarioId"],
    PARAMETERS_UPDATED: ["parameters"],
    BOUNDARY_CONFIRMED: [],
    RETURNED_TO_CONFIGURATION: [],
    PLAN_ATTACHED: ["plan"],
    JOURNEY_STARTED: [],
    STAGE_COMPLETED: ["stageId"],
    JOURNEY_COMPLETED: ["result"],
    SESSION_REOPENED: [],
  };
  if (!Object.prototype.hasOwnProperty.call(extraKeys, value.type)) {
    return failure("INVALID_SHAPE", `${path}.type`, "Unknown Journey event type.");
  }
  const type = value.type as JourneyEvent["type"];
  const shape = hasExactKeys(value, [...baseKeys, ...extraKeys[type]], path);
  if (!shape.ok) return shape;
  const eventId = decodeStableId(value.eventId, `${path}.eventId`);
  if (!eventId.ok) return eventId;
  const sessionId = decodeStableId(value.sessionId, `${path}.sessionId`);
  if (!sessionId.ok) return sessionId;
  const occurredAt = decodeTimestamp(value.occurredAt, `${path}.occurredAt`);
  if (!occurredAt.ok) return occurredAt;
  const base = { type, eventId: eventId.value, sessionId: sessionId.value, occurredAt: occurredAt.value };

  switch (type) {
    case "SCENARIO_SELECTED":
      if (!isKnown(SCENARIO_IDS, value.scenarioId)) {
        return failure("UNKNOWN_ID", `${path}.scenarioId`, "Unknown scenario ID.");
      }
      return success({ ...base, type, scenarioId: value.scenarioId });
    case "PARAMETERS_UPDATED": {
      const parameters = decodeParameters(value.parameters, `${path}.parameters`);
      return parameters.ok ? success({ ...base, type, parameters: parameters.value }) : parameters;
    }
    case "PLAN_ATTACHED": {
      const plan = decodePlanReference(value.plan, `${path}.plan`);
      return plan.ok ? success({ ...base, type, plan: plan.value }) : plan;
    }
    case "STAGE_COMPLETED":
      if (!isKnown(JOURNEY_STAGE_IDS, value.stageId)) {
        return failure("UNKNOWN_ID", `${path}.stageId`, "Unknown stage ID.");
      }
      return success({ ...base, type, stageId: value.stageId });
    case "JOURNEY_COMPLETED": {
      if (value.result === null) return success({ ...base, type, result: null });
      const result = decodeResultReference(value.result, `${path}.result`);
      return result.ok ? success({ ...base, type, result: result.value }) : result;
    }
    case "SESSION_CREATED":
    case "BOUNDARY_CONFIRMED":
    case "RETURNED_TO_CONFIGURATION":
    case "JOURNEY_STARTED":
    case "SESSION_REOPENED":
      return success({ ...base, type });
  }
}

export function projectJourneySession(session: JourneySessionV1): unknown {
  const projectParameters = (parameters: FirstLunarVisitParameters) => ({
    purposeCategory: parameters.purposeCategory,
    stayRange: parameters.stayRange,
    handoffPreference: parameters.handoffPreference,
    disclosurePreference: parameters.disclosurePreference,
  });
  const projectTruth = (truth: TruthDescriptor) => ({
    provenance: truth.provenance,
    lifecycle: truth.lifecycle,
    certainty: truth.certainty,
    experience: truth.experience,
    operationalStatus: truth.operationalStatus,
  });
  const projectPlan = (plan: JourneyPlanReference) => ({
    planId: plan.planId,
    scenarioId: plan.scenarioId,
    profileId: plan.profileId,
    routeId: plan.routeId,
    parameters: projectParameters(plan.parameters),
    serviceIds: [...plan.serviceIds],
    stageIds: [...plan.stageIds],
    truth: projectTruth(plan.truth),
  });
  const projectResult = (result: JourneyResultReference) => ({ resultId: result.resultId, planId: result.planId });
  const projectEvent = (event: JourneyEvent): unknown => {
    const base = {
      type: event.type,
      eventId: event.eventId,
      sessionId: event.sessionId,
      occurredAt: event.occurredAt,
    };
    switch (event.type) {
      case "SCENARIO_SELECTED": return { ...base, scenarioId: event.scenarioId };
      case "PARAMETERS_UPDATED": return { ...base, parameters: projectParameters(event.parameters) };
      case "PLAN_ATTACHED": return { ...base, plan: projectPlan(event.plan) };
      case "STAGE_COMPLETED": return { ...base, stageId: event.stageId };
      case "JOURNEY_COMPLETED": return { ...base, result: event.result ? projectResult(event.result) : null };
      default: return base;
    }
  };

  return {
    schemaVersion: session.schemaVersion,
    sessionId: session.sessionId,
    scenarioId: session.scenarioId,
    status: session.status,
    parameters: session.parameters ? projectParameters(session.parameters) : null,
    confirmations: { simulationBoundary: session.confirmations.simulationBoundary },
    currentStageId: session.currentStageId,
    steps: session.steps.map((step) => ({
      stageId: step.stageId,
      status: step.status,
      completedAt: step.completedAt,
    })),
    plan: session.plan ? projectPlan(session.plan) : null,
    result: session.result ? projectResult(session.result) : null,
    eventLog: session.eventLog.map(projectEvent),
  };
}

export function decodeJourneySession(value: unknown, path = "session"): JourneyDecodeResult<JourneySessionV1> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", path, "Expected a Journey session.");
  const shape = hasExactKeys(
    value,
    [
      "schemaVersion",
      "sessionId",
      "scenarioId",
      "status",
      "parameters",
      "confirmations",
      "currentStageId",
      "steps",
      "plan",
      "result",
      "eventLog",
    ],
    path,
  );
  if (!shape.ok) return shape;
  if (value.schemaVersion !== JOURNEY_SESSION_SCHEMA_VERSION) {
    return failure("INVALID_SHAPE", `${path}.schemaVersion`, "Unsupported Journey session schema.");
  }
  const sessionId = decodeStableId(value.sessionId, `${path}.sessionId`);
  if (!sessionId.ok) return sessionId;
  if (value.scenarioId !== null && !isKnown(SCENARIO_IDS, value.scenarioId)) {
    return failure("UNKNOWN_ID", `${path}.scenarioId`, "Unknown scenario ID.");
  }
  if (!isKnown(JOURNEY_SESSION_STATUSES, value.status)) {
    return failure("INVALID_SHAPE", `${path}.status`, "Unknown session status.");
  }
  let parameters: FirstLunarVisitParameters | null = null;
  if (value.parameters !== null) {
    const decoded = decodeParameters(value.parameters, `${path}.parameters`);
    if (!decoded.ok) return decoded;
    parameters = decoded.value;
  }
  if (!isRecord(value.confirmations)) {
    return failure("INVALID_SHAPE", `${path}.confirmations`, "Expected confirmations.");
  }
  const confirmationShape = hasExactKeys(value.confirmations, ["simulationBoundary"], `${path}.confirmations`);
  if (!confirmationShape.ok) return confirmationShape;
  if (typeof value.confirmations.simulationBoundary !== "boolean") {
    return failure("INVALID_SHAPE", `${path}.confirmations.simulationBoundary`, "Expected a boolean confirmation.");
  }
  if (value.currentStageId !== null && !isKnown(JOURNEY_STAGE_IDS, value.currentStageId)) {
    return failure("UNKNOWN_ID", `${path}.currentStageId`, "Unknown current stage ID.");
  }
  if (!Array.isArray(value.steps) || value.steps.length !== JOURNEY_STAGE_IDS.length) {
    return failure("INVALID_SHAPE", `${path}.steps`, "Expected the canonical Journey steps.");
  }
  const steps: JourneyStepState[] = [];
  for (let index = 0; index < value.steps.length; index += 1) {
    const decoded = decodeStep(value.steps[index], `${path}.steps[${index}]`);
    if (!decoded.ok) return decoded;
    steps.push(decoded.value);
  }
  let plan: JourneyPlanReference | null = null;
  if (value.plan !== null) {
    const decoded = decodePlanReference(value.plan, `${path}.plan`);
    if (!decoded.ok) return decoded;
    plan = decoded.value;
  }
  let result: JourneyResultReference | null = null;
  if (value.result !== null) {
    const decoded = decodeResultReference(value.result, `${path}.result`);
    if (!decoded.ok) return decoded;
    result = decoded.value;
  }
  if (!Array.isArray(value.eventLog)) {
    return failure("INVALID_SHAPE", `${path}.eventLog`, "Expected an event log.");
  }
  if (value.eventLog.length === 0 || value.eventLog.length > JOURNEY_STORE_MAX_EVENTS_PER_SESSION) {
    return failure("LIMIT_EXCEEDED", `${path}.eventLog`, "Event log must be non-empty and bounded.");
  }
  const eventLog: JourneyEvent[] = [];
  for (let index = 0; index < value.eventLog.length; index += 1) {
    const decoded = decodeEvent(value.eventLog[index], `${path}.eventLog[${index}]`);
    if (!decoded.ok) return decoded;
    eventLog.push(decoded.value);
  }

  const candidate: JourneySessionV1 = {
    schemaVersion: JOURNEY_SESSION_SCHEMA_VERSION,
    sessionId: sessionId.value,
    scenarioId: value.scenarioId,
    status: value.status,
    parameters,
    confirmations: { simulationBoundary: value.confirmations.simulationBoundary },
    currentStageId: value.currentStageId,
    steps,
    plan,
    result,
    eventLog,
  };
  const replayed = replayJourneyEvents(eventLog);
  if (!replayed.ok) {
    return failure("REPLAY_MISMATCH", `${path}.eventLog`, `Event replay failed: ${replayed.error.code}.`);
  }
  if (JSON.stringify(projectJourneySession(candidate)) !== JSON.stringify(projectJourneySession(replayed.session))) {
    return failure("REPLAY_MISMATCH", path, "Stored state does not match deterministic event replay.");
  }
  return success(replayed.session);
}

function validateJsonSafety(
  value: unknown,
  path: string,
  seen: Set<object>,
  depth = 0,
): JourneyDecodeResult<true> {
  if (depth > 32) return failure("LIMIT_EXCEEDED", path, "Input nesting exceeds the storage limit.");
  if (
    typeof value === "bigint"
    || typeof value === "function"
    || typeof value === "symbol"
    || typeof value === "undefined"
  ) {
    return failure("INVALID_SHAPE", path, "Input contains a non-serializable value.");
  }
  if (value === null || typeof value !== "object") return success(true);
  if (seen.has(value)) return failure("INVALID_SHAPE", path, "Circular input is not accepted.");
  seen.add(value);
  try {
    const entries = Array.isArray(value)
      ? value.map((child, index) => [String(index), child] as const)
      : Object.entries(value);
    for (const [key, child] of entries) {
      const checked = validateJsonSafety(child, `${path}.${key}`, seen, depth + 1);
      if (!checked.ok) return checked;
    }
  } catch {
    return failure("INVALID_SHAPE", path, "Input properties could not be inspected safely.");
  } finally {
    seen.delete(value);
  }
  return success(true);
}

export function normalizeJourneySession(session: JourneySessionV1): JourneyDecodeResult<JourneySessionV1> {
  const safe = validateJsonSafety(session, "session", new Set());
  if (!safe.ok) return safe;
  try {
    return decodeJourneySession(projectJourneySession(session));
  } catch {
    return failure("INVALID_SHAPE", "session", "Journey session could not be projected safely.");
  }
}

export function createEmptyJourneyStoreEnvelope(updatedAt: string): JourneyStoreEnvelopeV1 {
  return {
    schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
    sessions: [],
    activeSessionId: null,
    updatedAt,
  };
}

export function decodeJourneyStoreEnvelope(value: unknown): JourneyDecodeResult<JourneyStoreEnvelopeV1> {
  if (!isRecord(value)) return failure("INVALID_SHAPE", "store", "Expected a Journey store envelope.");
  const shape = hasExactKeys(value, ["schemaVersion", "sessions", "activeSessionId", "updatedAt"], "store");
  if (!shape.ok) return shape;
  if (value.schemaVersion !== JOURNEY_STORE_SCHEMA_VERSION) {
    return failure("INVALID_SHAPE", "store.schemaVersion", "Unsupported Journey store schema.");
  }
  if (!Array.isArray(value.sessions)) return failure("INVALID_SHAPE", "store.sessions", "Expected sessions array.");
  if (value.sessions.length > JOURNEY_STORE_MAX_SESSIONS) {
    return failure("LIMIT_EXCEEDED", "store.sessions", "Too many stored Journey sessions.");
  }
  const sessions: JourneySessionV1[] = [];
  for (let index = 0; index < value.sessions.length; index += 1) {
    const decoded = decodeJourneySession(value.sessions[index], `store.sessions[${index}]`);
    if (!decoded.ok) return decoded;
    sessions.push(decoded.value);
  }
  if (new Set(sessions.map((session) => session.sessionId)).size !== sessions.length) {
    return failure("INVALID_SHAPE", "store.sessions", "Duplicate session IDs are not accepted.");
  }
  let activeSessionId: string | null = null;
  if (value.activeSessionId !== null) {
    const active = decodeStableId(value.activeSessionId, "store.activeSessionId");
    if (!active.ok) return active;
    if (!sessions.some((session) => session.sessionId === active.value)) {
      return failure("UNKNOWN_ID", "store.activeSessionId", "Active session does not exist in the store.");
    }
    activeSessionId = active.value;
  }
  const updatedAt = decodeTimestamp(value.updatedAt, "store.updatedAt");
  if (!updatedAt.ok) return updatedAt;
  return success({
    schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
    sessions,
    activeSessionId,
    updatedAt: updatedAt.value,
  });
}

export function serializeJourneyStoreEnvelope(envelope: JourneyStoreEnvelopeV1): JourneyDecodeResult<string> {
  const projected = {
    schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
    sessions: envelope.sessions.map(projectJourneySession),
    activeSessionId: envelope.activeSessionId,
    updatedAt: envelope.updatedAt,
  };
  const validated = decodeJourneyStoreEnvelope(projected);
  if (!validated.ok) return validated;
  try {
    return success(JSON.stringify(projected));
  } catch {
    return failure("INVALID_SHAPE", "store", "Journey store could not be serialized.");
  }
}

export function parseJourneyStoreJson(raw: string): JourneyDecodeResult<unknown> {
  if (new TextEncoder().encode(raw).byteLength > JOURNEY_STORE_MAX_RAW_BYTES) {
    return failure("LIMIT_EXCEEDED", "store", "Stored Journey data exceeds the byte limit.");
  }
  try {
    return success(JSON.parse(raw) as unknown);
  } catch {
    return failure("INVALID_JSON", "store", "Stored Journey data is not valid JSON.");
  }
}
