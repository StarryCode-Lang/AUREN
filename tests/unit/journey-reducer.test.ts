import { describe, expect, it } from "vitest";

import { JOURNEY_STAGE_IDS, SERVICE_IDS } from "@/lib/domain/ids";
import { SIMULATED_NON_OPERATIONAL_TRUTH } from "@/lib/domain/truth";
import {
  LEGAL_JOURNEY_STATUS_TRANSITIONS,
  NEXT_JOURNEY_STAGE_ID,
  createJourneyEvent,
  dispatchJourneyCommand,
  reduceJourneyEvent,
  replayJourneyEvents,
  selectAvailableJourneyActions,
  selectCurrentJourneyStep,
  selectJourneyProgress,
  type FirstLunarVisitParameters,
  type JourneyCommand,
  type JourneyEvent,
  type JourneyEventDependencies,
  type JourneyPlanReference,
  type JourneySessionV1,
} from "@/lib/journey";

const PARAMETERS: FirstLunarVisitParameters = {
  purposeCategory: "orientation",
  stayRange: "short-stay",
  handoffPreference: "guided-handoff",
  disclosurePreference: "contextual",
};

const FIXTURE_PLAN: JourneyPlanReference = {
  planId: "plan-first-visit",
  scenarioId: "first-lunar-visit",
  profileId: "guided-handoff-profile",
  routeId: "earth-gateway-to-lunar-station-bravo",
  parameters: PARAMETERS,
  serviceIds: SERVICE_IDS,
  stageIds: JOURNEY_STAGE_IDS,
  truth: SIMULATED_NON_OPERATIONAL_TRUTH,
};

function dependencies(prefix = "event"): JourneyEventDependencies {
  let sequence = 0;
  return {
    createId: () => `${prefix}-${String(++sequence).padStart(2, "0")}`,
    now: () => `2040-01-${String(sequence).padStart(2, "0")}T00:00:00.000Z`,
  };
}

function applyCommand(
  session: JourneySessionV1 | null,
  command: JourneyCommand,
  deps: JourneyEventDependencies,
): JourneySessionV1 {
  const result = dispatchJourneyCommand(session, command, deps);
  expect(result).toMatchObject({ ok: true, replayed: false });
  if (!result.ok) throw new Error(result.error.message);
  return result.session;
}

function runCompleteJourney() {
  const deps = dependencies();
  let session: JourneySessionV1 | null = null;
  const commands: JourneyCommand[] = [
    { type: "CREATE_SESSION", sessionId: "session-first-visit" },
    { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" },
    { type: "UPDATE_PARAMETERS", parameters: PARAMETERS },
    { type: "CONFIRM_BOUNDARY" },
    { type: "ATTACH_PLAN", plan: FIXTURE_PLAN },
    { type: "START_JOURNEY" },
    ...JOURNEY_STAGE_IDS.map((stageId) => ({ type: "COMPLETE_STAGE", stageId }) as const),
    { type: "COMPLETE_JOURNEY", result: { resultId: "result-first-visit", planId: FIXTURE_PLAN.planId } },
  ];

  for (const command of commands) session = applyCommand(session, command, deps);
  return session;
}

describe("Journey status graph", () => {
  it("publishes every explicit legal status edge", () => {
    expect(LEGAL_JOURNEY_STATUS_TRANSITIONS).toEqual({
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
    });
    expect(NEXT_JOURNEY_STAGE_ID).toEqual({
      prepare: "depart",
      depart: "transit",
      transit: "arrive",
      arrive: "live",
      live: null,
    });
  });

  it("runs the complete canonical sequence to completion", () => {
    const session = runCompleteJourney();

    expect(session.status).toBe("completed");
    expect(session.currentStageId).toBeNull();
    expect(session.steps.map((step) => [step.stageId, step.status])).toEqual(
      JOURNEY_STAGE_IDS.map((stageId) => [stageId, "completed"]),
    );
    expect(selectJourneyProgress(session)).toEqual({ completed: 5, total: 5, percent: 100 });
    expect(selectAvailableJourneyActions(session)).toEqual(["REOPEN_SESSION"]);
  });
});

describe("Journey invalid transitions", () => {
  const invalidCases = [
    {
      name: "completing directly from draft",
      prepare: (deps: JourneyEventDependencies) => applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-invalid" }, deps),
      command: { type: "COMPLETE_JOURNEY" } as JourneyCommand,
      code: "INVALID_TRANSITION",
    },
    {
      name: "attaching a plan before boundary confirmation",
      prepare: (deps: JourneyEventDependencies) => {
        let session = applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-invalid" }, deps);
        session = applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
        return applyCommand(session, { type: "UPDATE_PARAMETERS", parameters: PARAMETERS }, deps);
      },
      command: { type: "ATTACH_PLAN", plan: FIXTURE_PLAN } as JourneyCommand,
      code: "INVALID_TRANSITION",
    },
    {
      name: "confirming a boundary before parameters exist",
      prepare: (deps: JourneyEventDependencies) => {
        let session = applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-invalid" }, deps);
        return applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
      },
      command: { type: "CONFIRM_BOUNDARY" } as JourneyCommand,
      code: "MISSING_REQUIREMENT",
    },
  ] as const;

  it.each(invalidCases)("rejects $name", ({ prepare, command, code }) => {
    const deps = dependencies("post-complete");
    const result = dispatchJourneyCommand(prepare(deps), command, deps);
    expect(result).toMatchObject({ ok: false, error: { code } });
  });

  it("rejects a skipped stage and does not mutate the session", () => {
    const deps = dependencies();
    let session: JourneySessionV1 | null = null;
    for (const command of [
      { type: "CREATE_SESSION", sessionId: "session-stage-order" },
      { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" },
      { type: "UPDATE_PARAMETERS", parameters: PARAMETERS },
      { type: "CONFIRM_BOUNDARY" },
      { type: "ATTACH_PLAN", plan: FIXTURE_PLAN },
      { type: "START_JOURNEY" },
    ] as JourneyCommand[]) session = applyCommand(session, command, deps);

    const before = session;
    const result = dispatchJourneyCommand(session, { type: "COMPLETE_STAGE", stageId: "transit" }, deps);
    expect(result).toMatchObject({ ok: false, error: { code: "INVALID_STAGE_ORDER" } });
    expect(session).toBe(before);
    expect(selectCurrentJourneyStep(session!)).toMatchObject({ stageId: "prepare", status: "active" });
  });
});

describe("Journey canonical IDs and plan boundary", () => {
  function readySession(deps: JourneyEventDependencies) {
    let session = applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-plan-check" }, deps);
    session = applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
    session = applyCommand(session, { type: "UPDATE_PARAMETERS", parameters: PARAMETERS }, deps);
    return applyCommand(session, { type: "CONFIRM_BOUNDARY" }, deps);
  }

  it.each([
    ["scenario", { ...FIXTURE_PLAN, scenarioId: "missing-scenario" }, "UNKNOWN_ID"],
    ["profile", { ...FIXTURE_PLAN, profileId: "missing-profile" }, "UNKNOWN_ID"],
    ["service", { ...FIXTURE_PLAN, serviceIds: ["missing-service"] }, "UNKNOWN_ID"],
    ["stage", { ...FIXTURE_PLAN, stageIds: ["prepare", "transit", "depart", "arrive", "live"] }, "PLAN_MISMATCH"],
    ["parameters", { ...FIXTURE_PLAN, parameters: { ...PARAMETERS, purposeCategory: "research" } }, "PLAN_MISMATCH"],
    ["truth", { ...FIXTURE_PLAN, truth: { ...SIMULATED_NON_OPERATIONAL_TRUTH, experience: "conceptual" } }, "PLAN_MISMATCH"],
  ] as const)("rejects invalid %s plan data", (_name, plan, code) => {
    const deps = dependencies();
    const session = readySession(deps);
    const result = dispatchJourneyCommand(session, { type: "ATTACH_PLAN", plan: plan as JourneyPlanReference }, deps);
    expect(result).toMatchObject({ ok: false, error: { code } });
  });

  it("rejects a scenario event that bypasses the type contract at runtime", () => {
    const deps = dependencies();
    const draft = applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-scenario-check" }, deps);
    const result = dispatchJourneyCommand(
      draft,
      { type: "SELECT_SCENARIO", scenarioId: "missing-scenario" } as JourneyCommand,
      deps,
    );
    expect(result).toMatchObject({ ok: false, error: { code: "UNKNOWN_ID" } });
  });
});

describe("Journey duplicate, replay, and reopen policy", () => {
  it("treats exact event replay as idempotent and detects event ID conflicts", () => {
    const deps = dependencies();
    const created = createJourneyEvent(null, { type: "CREATE_SESSION", sessionId: "session-replay" }, deps)!;
    const first = reduceJourneyEvent(null, created);
    expect(first.ok).toBe(true);
    if (!first.ok) return;

    const replayed = reduceJourneyEvent(first.session, created);
    expect(replayed).toEqual({ ok: true, session: first.session, replayed: true });

    const conflict = { ...created, type: "JOURNEY_STARTED" } as JourneyEvent;
    expect(reduceJourneyEvent(first.session, conflict)).toMatchObject({
      ok: false,
      error: { code: "EVENT_ID_CONFLICT" },
    });
  });

  it("rejects a new duplicate non-idempotent event", () => {
    const deps = dependencies();
    let session = applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-repeat" }, deps);
    session = applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
    const result = dispatchJourneyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
    expect(result).toMatchObject({ ok: false, error: { code: "INVALID_TRANSITION" } });
  });

  it("replays the same event sequence to a deeply equal session", () => {
    const original = runCompleteJourney();
    const replayed = replayJourneyEvents(original.eventLog);
    expect(replayed).toMatchObject({ ok: true });
    if (!replayed.ok) return;
    expect(replayed.session).toEqual(original);
  });

  it("locks completed sessions until reopen and invalidates the old plan on reopen", () => {
    const completed = runCompleteJourney();
    const deps = dependencies("post-complete");

    expect(dispatchJourneyCommand(completed, { type: "UPDATE_PARAMETERS", parameters: PARAMETERS }, deps)).toMatchObject({
      ok: false,
      error: { code: "INVALID_TRANSITION" },
    });

    const reopened = dispatchJourneyCommand(completed, { type: "REOPEN_SESSION" }, deps);
    expect(reopened).toMatchObject({
      ok: true,
      session: {
        status: "ready_for_review",
        plan: null,
        result: null,
        currentStageId: null,
      },
    });
    if (reopened.ok) expect(selectJourneyProgress(reopened.session).percent).toBe(0);
  });

  it("returns a reviewed or planned session to configuration and invalidates its confirmation and plan", () => {
    const deps = dependencies("modify");
    let session = applyCommand(null, { type: "CREATE_SESSION", sessionId: "session-modify" }, deps);
    session = applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
    session = applyCommand(session, { type: "UPDATE_PARAMETERS", parameters: PARAMETERS }, deps);
    session = applyCommand(session, { type: "CONFIRM_BOUNDARY" }, deps);
    session = applyCommand(session, { type: "ATTACH_PLAN", plan: FIXTURE_PLAN }, deps);

    const returned = dispatchJourneyCommand(session, { type: "RETURN_TO_CONFIGURATION" }, deps);
    expect(returned).toMatchObject({
      ok: true,
      session: {
        status: "configured",
        confirmations: { simulationBoundary: false },
        plan: null,
        result: null,
        currentStageId: null,
      },
    });
    if (returned.ok) {
      expect(returned.session.parameters).toEqual(PARAMETERS);
      expect(returned.session.steps.every((step) => step.status === "pending")).toBe(true);
      expect(selectAvailableJourneyActions(returned.session)).toEqual(["UPDATE_PARAMETERS", "CONFIRM_BOUNDARY"]);
    }
  });
});
