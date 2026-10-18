import {
  JOURNEY_ROUTE_IDS,
  JOURNEY_STAGE_IDS,
  SCENARIO_IDS,
  SERVICE_IDS,
  type JourneyStageId,
} from "@/lib/domain/ids";
import {
  DISCLOSURE_PREFERENCES,
  HANDOFF_PREFERENCES,
  JOURNEY_PROFILE_IDS,
  JOURNEY_SESSION_SCHEMA_VERSION,
  PURPOSE_CATEGORIES,
  STAY_RANGES,
  type FirstLunarVisitParameters,
  type JourneyEvent,
  type JourneyPlanReference,
  type JourneySessionStatus,
  type JourneySessionV1,
  type JourneyStepState,
  type JourneyTransitionError,
  type JourneyTransitionResult,
} from "@/lib/journey/model";
import { SIMULATED_NON_OPERATIONAL_TRUTH } from "@/lib/domain/truth";

export const LEGAL_JOURNEY_STATUS_TRANSITIONS = {
  SESSION_CREATED: [null, "draft"],
  SCENARIO_SELECTED: ["draft", "configured"],
  PARAMETERS_UPDATED: ["configured", "configured"],
  BOUNDARY_CONFIRMED: ["configured", "ready_for_review"],
  RETURNED_TO_CONFIGURATION: ["ready_for_review", "configured"],
  PLAN_ATTACHED: ["ready_for_review", "planned"],
  JOURNEY_STARTED: ["planned", "in_progress"],
  STAGE_COMPLETED: ["in_progress", "in_progress"],
  JOURNEY_COMPLETED: ["in_progress", "completed"],
  SESSION_REOPENED: ["completed", "ready_for_review"],
} as const satisfies Readonly<
  Record<JourneyEvent["type"], readonly [JourneySessionStatus | null, JourneySessionStatus]>
>;

export const NEXT_JOURNEY_STAGE_ID: Readonly<Record<JourneyStageId, JourneyStageId | null>> = {
  prepare: "depart",
  depart: "transit",
  transit: "arrive",
  arrive: "live",
  live: null,
};

const STABLE_ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function failure(error: JourneyTransitionError): JourneyTransitionResult {
  return { ok: false, error };
}

function invalidTransition(session: JourneySessionV1, event: JourneyEvent): JourneyTransitionResult {
  return failure({
    code: "INVALID_TRANSITION",
    message: `${event.type} is not legal while the session is ${session.status}.`,
    eventType: event.type,
    status: session.status,
  });
}

function initialSteps(): readonly JourneyStepState[] {
  return JOURNEY_STAGE_IDS.map((stageId) => ({
    stageId,
    status: "pending" as const,
    completedAt: null,
  }));
}

function isKnown<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === "string" && values.includes(value as T);
}

function isTimestamp(value: string): boolean {
  return value.trim().length > 0 && Number.isFinite(Date.parse(value));
}

function validateEnvelope(session: JourneySessionV1 | null, event: JourneyEvent): JourneyTransitionResult | null {
  if (!STABLE_ID_PATTERN.test(event.eventId) || !STABLE_ID_PATTERN.test(event.sessionId) || !isTimestamp(event.occurredAt)) {
    return failure({
      code: "INVALID_EVENT",
      message: "Events require stable event/session IDs and a valid injected timestamp.",
      eventType: event.type,
      status: session?.status,
    });
  }

  if (session && event.sessionId !== session.sessionId) {
    return failure({
      code: "INVALID_EVENT",
      message: `Event session ${event.sessionId} does not match ${session.sessionId}.`,
      eventType: event.type,
      status: session.status,
    });
  }

  return null;
}

function append(session: JourneySessionV1, event: JourneyEvent, changes: Partial<JourneySessionV1>): JourneyTransitionResult {
  return {
    ok: true,
    replayed: false,
    session: {
      ...session,
      ...changes,
      eventLog: [...session.eventLog, event],
    },
  };
}

function duplicateResult(session: JourneySessionV1, event: JourneyEvent): JourneyTransitionResult | null {
  const previous = session.eventLog.find((candidate) => candidate.eventId === event.eventId);
  if (!previous) return null;

  if (JSON.stringify(previous) === JSON.stringify(event)) {
    return { ok: true, session, replayed: true };
  }

  return failure({
    code: "EVENT_ID_CONFLICT",
    message: `Event ID ${event.eventId} was already used by a different event.`,
    eventType: event.type,
    status: session.status,
  });
}

function isValidParameters(parameters: FirstLunarVisitParameters): boolean {
  return isKnown(PURPOSE_CATEGORIES, parameters?.purposeCategory)
    && isKnown(STAY_RANGES, parameters?.stayRange)
    && isKnown(HANDOFF_PREFERENCES, parameters?.handoffPreference)
    && isKnown(DISCLOSURE_PREFERENCES, parameters?.disclosurePreference);
}

function hasSameParameters(
  left: FirstLunarVisitParameters | null,
  right: FirstLunarVisitParameters | null,
): boolean {
  return left?.purposeCategory === right?.purposeCategory
    && left?.stayRange === right?.stayRange
    && left?.handoffPreference === right?.handoffPreference
    && left?.disclosurePreference === right?.disclosurePreference;
}

function hasSimulatedTruth(plan: JourneyPlanReference): boolean {
  return plan.truth.provenance === SIMULATED_NON_OPERATIONAL_TRUTH.provenance
    && plan.truth.lifecycle === SIMULATED_NON_OPERATIONAL_TRUTH.lifecycle
    && plan.truth.certainty === SIMULATED_NON_OPERATIONAL_TRUTH.certainty
    && plan.truth.experience === SIMULATED_NON_OPERATIONAL_TRUTH.experience
    && plan.truth.operationalStatus === SIMULATED_NON_OPERATIONAL_TRUTH.operationalStatus;
}

function validatePlan(plan: JourneyPlanReference, session: JourneySessionV1): JourneyTransitionResult | null {
  if (!STABLE_ID_PATTERN.test(plan?.planId ?? "")) {
    return failure({ code: "INVALID_EVENT", message: "Plan ID must be a stable ID.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (!isKnown(SCENARIO_IDS, plan.scenarioId) || !isKnown(JOURNEY_ROUTE_IDS, plan.routeId)) {
    return failure({ code: "UNKNOWN_ID", message: "Plan uses an unknown scenario or route ID.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (!isKnown(JOURNEY_PROFILE_IDS, plan.profileId) || !isValidParameters(plan.parameters)) {
    return failure({ code: "UNKNOWN_ID", message: "Plan uses an unknown profile or parameter option ID.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (plan.serviceIds.length === 0 || plan.serviceIds.some((id) => !isKnown(SERVICE_IDS, id)) || new Set(plan.serviceIds).size !== plan.serviceIds.length) {
    return failure({ code: "UNKNOWN_ID", message: "Plan service IDs must be known and unique.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (plan.scenarioId !== session.scenarioId) {
    return failure({ code: "PLAN_MISMATCH", message: "Plan scenario does not match the session scenario.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (!hasSameParameters(plan.parameters, session.parameters)) {
    return failure({ code: "PLAN_MISMATCH", message: "Plan parameters do not match the configured session parameters.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  const expectedProfile = plan.parameters.handoffPreference === "guided-handoff"
    ? "guided-handoff-profile"
    : "minimal-handoff-profile";
  if (plan.profileId !== expectedProfile) {
    return failure({ code: "PLAN_MISMATCH", message: "Plan profile does not match its handoff preference.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (!hasSimulatedTruth(plan)) {
    return failure({ code: "PLAN_MISMATCH", message: "Journey plans must remain simulated and non-operational.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  if (plan.stageIds.length !== JOURNEY_STAGE_IDS.length || plan.stageIds.some((id, index) => id !== JOURNEY_STAGE_IDS[index])) {
    return failure({ code: "PLAN_MISMATCH", message: "Plan stages must match the canonical Journey stage order.", eventType: "PLAN_ATTACHED", status: session.status });
  }
  return null;
}

function completeStage(
  steps: readonly JourneyStepState[],
  stageId: JourneyStageId,
  occurredAt: string,
): readonly JourneyStepState[] {
  const nextStageId = NEXT_JOURNEY_STAGE_ID[stageId];
  return steps.map((step) => {
    if (step.stageId === stageId) return { ...step, status: "completed", completedAt: occurredAt };
    if (step.stageId === nextStageId) return { ...step, status: "active" };
    return step;
  });
}

export function reduceJourneyEvent(
  session: JourneySessionV1 | null,
  event: JourneyEvent,
): JourneyTransitionResult {
  const envelopeError = validateEnvelope(session, event);
  if (envelopeError) return envelopeError;

  if (session) {
    const duplicate = duplicateResult(session, event);
    if (duplicate) return duplicate;
  }

  if (event.type === "SESSION_CREATED") {
    if (session) {
      return failure({
        code: "SESSION_ALREADY_EXISTS",
        message: "A session cannot be created over an existing session.",
        eventType: event.type,
        status: session.status,
      });
    }
    return {
      ok: true,
      replayed: false,
      session: {
        schemaVersion: JOURNEY_SESSION_SCHEMA_VERSION,
        sessionId: event.sessionId,
        scenarioId: null,
        status: "draft",
        parameters: null,
        confirmations: { simulationBoundary: false },
        currentStageId: null,
        steps: initialSteps(),
        plan: null,
        result: null,
        eventLog: [event],
      },
    };
  }

  if (!session) {
    return failure({ code: "NO_SESSION", message: `${event.type} requires an existing Journey session.`, eventType: event.type });
  }

  switch (event.type) {
    case "SCENARIO_SELECTED":
      if (session.status !== "draft") return invalidTransition(session, event);
      if (!isKnown(SCENARIO_IDS, event.scenarioId)) {
        return failure({ code: "UNKNOWN_ID", message: `Unknown scenario ID: ${String(event.scenarioId)}.`, eventType: event.type, status: session.status });
      }
      return append(session, event, { scenarioId: event.scenarioId, status: "configured" });

    case "PARAMETERS_UPDATED":
      if (session.status !== "configured") return invalidTransition(session, event);
      if (!isValidParameters(event.parameters)) {
        return failure({ code: "INVALID_EVENT", message: "Journey parameters must use canonical enum values.", eventType: event.type, status: session.status });
      }
      if (hasSameParameters(session.parameters, event.parameters)) {
        return failure({ code: "DUPLICATE_EVENT", message: "Parameters already have these values.", eventType: event.type, status: session.status });
      }
      return append(session, event, { parameters: event.parameters });

    case "BOUNDARY_CONFIRMED":
      if (session.status !== "configured") return invalidTransition(session, event);
      if (!session.parameters) {
        return failure({ code: "MISSING_REQUIREMENT", message: "Parameters are required before boundary confirmation.", eventType: event.type, status: session.status });
      }
      return append(session, event, {
        confirmations: { simulationBoundary: true },
        status: "ready_for_review",
      });

    case "RETURNED_TO_CONFIGURATION":
      if (session.status !== "ready_for_review" && session.status !== "planned") {
        return invalidTransition(session, event);
      }
      return append(session, event, {
        status: "configured",
        confirmations: { simulationBoundary: false },
        currentStageId: null,
        steps: initialSteps(),
        plan: null,
        result: null,
      });

    case "PLAN_ATTACHED": {
      if (session.status !== "ready_for_review") return invalidTransition(session, event);
      const planError = validatePlan(event.plan, session);
      if (planError) return planError;
      return append(session, event, { plan: event.plan, status: "planned" });
    }

    case "JOURNEY_STARTED":
      if (session.status !== "planned") return invalidTransition(session, event);
      if (!session.plan || !session.confirmations.simulationBoundary) {
        return failure({ code: "MISSING_REQUIREMENT", message: "A confirmed boundary and attached plan are required to start.", eventType: event.type, status: session.status });
      }
      return append(session, event, {
        status: "in_progress",
        currentStageId: JOURNEY_STAGE_IDS[0],
        steps: session.steps.map((step, index) => index === 0 ? { ...step, status: "active" } : step),
      });

    case "STAGE_COMPLETED": {
      if (session.status !== "in_progress") return invalidTransition(session, event);
      if (!isKnown(JOURNEY_STAGE_IDS, event.stageId)) {
        return failure({ code: "UNKNOWN_ID", message: `Unknown Journey stage ID: ${String(event.stageId)}.`, eventType: event.type, status: session.status });
      }
      if (event.stageId !== session.currentStageId) {
        return failure({ code: "INVALID_STAGE_ORDER", message: `Expected stage ${session.currentStageId ?? "none"}, received ${event.stageId}.`, eventType: event.type, status: session.status });
      }
      return append(session, event, {
        steps: completeStage(session.steps, event.stageId, event.occurredAt),
        currentStageId: NEXT_JOURNEY_STAGE_ID[event.stageId],
      });
    }

    case "JOURNEY_COMPLETED":
      if (session.status !== "in_progress") return invalidTransition(session, event);
      if (session.currentStageId !== null || session.steps.some((step) => step.status !== "completed")) {
        return failure({ code: "MISSING_REQUIREMENT", message: "All canonical stages must be completed first.", eventType: event.type, status: session.status });
      }
      if (event.result && (!STABLE_ID_PATTERN.test(event.result.resultId) || event.result.planId !== session.plan?.planId)) {
        return failure({ code: "PLAN_MISMATCH", message: "Journey result must use a stable ID and reference the attached plan.", eventType: event.type, status: session.status });
      }
      return append(session, event, { result: event.result, status: "completed" });

    case "SESSION_REOPENED":
      if (session.status !== "completed") return invalidTransition(session, event);
      return append(session, event, {
        status: "ready_for_review",
        currentStageId: null,
        steps: initialSteps(),
        plan: null,
        result: null,
      });
  }
}

export function replayJourneyEvents(events: readonly JourneyEvent[]): JourneyTransitionResult {
  if (events.length === 0) {
    return failure({ code: "NO_SESSION", message: "At least SESSION_CREATED is required for replay." });
  }

  let session: JourneySessionV1 | null = null;
  for (const event of events) {
    const result = reduceJourneyEvent(session, event);
    if (!result.ok) return result;
    session = result.session;
  }

  return { ok: true, session: session!, replayed: false };
}
