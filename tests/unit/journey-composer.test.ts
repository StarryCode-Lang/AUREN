import { describe, expect, it } from "vitest";

import {
  JOURNEY_STAGE_IDS,
  NETWORK_NODE_IDS,
  SERVICE_IDS,
  type JourneyStageId,
  type NetworkNodeId,
  type ServiceId,
} from "@/lib/domain/ids";
import { SIMULATED_NON_OPERATIONAL_TRUTH } from "@/lib/domain/truth";
import { validateLocalizedText, validateStableIds, validateTruthDescriptor } from "@/lib/domain/validators";
import {
  FIRST_LUNAR_VISIT_SCENARIO,
  composeJourneyPlan,
  dispatchJourneyCommand,
  type FirstLunarVisitParameters,
  type JourneyCommand,
  type JourneyEventDependencies,
  type JourneySessionV1,
} from "@/lib/journey";
import {
  GUIDED_HANDOFF_PARAMETERS,
  INCOMPATIBLE_STEWARDSHIP_PARAMETERS,
  MINIMAL_HANDOFF_PARAMETERS,
  ROTATION_RESEARCH_PARAMETERS,
} from "../fixtures/journey-profiles";

function successful(parameters: FirstLunarVisitParameters) {
  const result = composeJourneyPlan(parameters);
  expect(result).toMatchObject({ ok: true });
  if (!result.ok) throw new Error(result.error.message);
  return result;
}

function dependencies(): JourneyEventDependencies {
  let sequence = 0;
  return {
    createId: () => `composition-event-${String(++sequence).padStart(2, "0")}`,
    now: () => `2040-02-${String(sequence).padStart(2, "0")}T00:00:00.000Z`,
  };
}

function applyCommand(
  session: JourneySessionV1 | null,
  command: JourneyCommand,
  deps: JourneyEventDependencies,
): JourneySessionV1 {
  const result = dispatchJourneyCommand(session, command, deps);
  expect(result).toMatchObject({ ok: true });
  if (!result.ok) throw new Error(result.error.message);
  return result.session;
}

function known<T extends string>(values: readonly T[], references: readonly string[]): references is readonly T[] {
  return references.every((reference) => values.includes(reference as T));
}

function collectKeys(value: unknown, keys = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    value.forEach((item) => collectKeys(item, keys));
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      keys.add(key);
      collectKeys(child, keys);
    }
  }
  return keys;
}

describe("First Lunar Visit scenario contract", () => {
  it("defines stable bilingual options and canonical service requirements", () => {
    const optionGroups = Object.entries(FIRST_LUNAR_VISIT_SCENARIO.parameterOptions);
    for (const [group, options] of optionGroups) {
      expect(validateStableIds(options.map((option) => option.id), `options.${group}`)).toEqual([]);
      for (const option of options) {
        expect(validateLocalizedText(option.label, `options.${group}.${option.id}.label`)).toEqual([]);
        expect(validateLocalizedText(option.effect, `options.${group}.${option.id}.effect`)).toEqual([]);
      }
    }

    for (const requirement of FIRST_LUNAR_VISIT_SCENARIO.serviceRequirements) {
      expect(SERVICE_IDS).toContain(requirement.serviceId);
      expect(known(JOURNEY_STAGE_IDS, requirement.stageIds)).toBe(true);
      expect(known(NETWORK_NODE_IDS, requirement.networkNodeIds)).toBe(true);
      expect(validateStableIds([requirement.requirementId])).toEqual([]);
      expect(validateStableIds(requirement.responsibilityIds)).toEqual([]);
    }

    expect(FIRST_LUNAR_VISIT_SCENARIO.truth).toEqual(SIMULATED_NON_OPERATIONAL_TRUTH);
  });
});

describe("deterministic structural composition", () => {
  it("makes guided handoff structurally different rather than changing copy", () => {
    const minimal = successful(MINIMAL_HANDOFF_PARAMETERS);
    const guided = successful(GUIDED_HANDOFF_PARAMETERS);

    const comparison = {
      minimal: {
        profileId: minimal.plan.profileId,
        stepIds: minimal.plan.steps.map((step) => step.stepId),
        handoverIds: minimal.plan.handovers.map((handover) => handover.handoverId),
      },
      guided: {
        profileId: guided.plan.profileId,
        stepIds: guided.plan.steps.map((step) => step.stepId),
        handoverIds: guided.plan.handovers.map((handover) => handover.handoverId),
      },
    };

    expect(comparison).toMatchInlineSnapshot(`
      {
        "guided": {
          "handoverIds": [
            "handover-earth-gateway",
            "handover-l1-orientation",
            "handover-lunar-orbit",
            "handover-lunar-arrival",
            "handover-habitat-orientation",
          ],
          "profileId": "guided-handoff-profile",
          "stepIds": [
            "prepare-readiness",
            "prepare-guided-orientation",
            "depart-gateway",
            "transit-passage",
            "transit-guided-orientation",
            "arrive-local",
            "arrive-guided-orientation",
            "live-habitat-orientation",
          ],
        },
        "minimal": {
          "handoverIds": [
            "handover-earth-gateway",
            "handover-lunar-arrival",
            "handover-habitat-orientation",
          ],
          "profileId": "minimal-handoff-profile",
          "stepIds": [
            "prepare-readiness",
            "depart-gateway",
            "transit-passage",
            "arrive-local",
            "live-habitat-orientation",
          ],
        },
      }
    `);
    expect(guided.plan.steps.length).toBeGreaterThan(minimal.plan.steps.length);
    expect(guided.plan.handovers.length).toBeGreaterThan(minimal.plan.handovers.length);
  });

  it("traces every parameter choice to a concrete generated impact", () => {
    const composition = successful(ROTATION_RESEARCH_PARAMETERS);
    const changes = Object.fromEntries(
      composition.plan.changeSummary.map((change) => [change.optionId, change]),
    );

    expect(Object.keys(changes)).toEqual([
      "guided-handoff",
      "rotation-stay",
      "research",
      "contextual",
    ]);
    expect(changes["guided-handoff"]).toMatchObject({
      impact: "handover-structure",
      affectedIds: expect.arrayContaining(["prepare-guided-orientation", "handover-l1-orientation"]),
    });
    expect(changes["rotation-stay"]).toMatchObject({
      impact: "step-structure",
      affectedIds: ["live-habitat-orientation", "live-rotation-orientation"],
    });
    expect(changes.research).toMatchObject({
      impact: "responsibility-set",
      affectedIds: ["research-purpose-context"],
    });
    expect(changes.contextual).toMatchObject({
      impact: "data-policy",
      affectedIds: ["contextual-disclosure"],
    });
  });

  it("is deeply deterministic for identical inputs", () => {
    expect(composeJourneyPlan(ROTATION_RESEARCH_PARAMETERS)).toEqual(
      composeJourneyPlan(ROTATION_RESEARCH_PARAMETERS),
    );
  });

  it("limits disclosure changes to enum policy projection", () => {
    const minimum = successful(MINIMAL_HANDOFF_PARAMETERS);
    const contextual = successful({
      ...MINIMAL_HANDOFF_PARAMETERS,
      disclosurePreference: "contextual",
    });

    expect(contextual.plan.steps.map((step) => step.stepId)).toEqual(
      minimum.plan.steps.map((step) => step.stepId),
    );
    expect(contextual.plan.handovers).toEqual(minimum.plan.handovers);
    expect(contextual.result.brief.dataPolicyIds[0]).toBe("contextual-enum-data-only");
    expect(minimum.result.brief.dataPolicyIds[0]).toBe("minimum-enum-data-only");
  });
});

describe("composition invariants and truth boundary", () => {
  it.each([
    MINIMAL_HANDOFF_PARAMETERS,
    GUIDED_HANDOFF_PARAMETERS,
    ROTATION_RESEARCH_PARAMETERS,
  ])("uses only canonical stage, service, and network references", (parameters) => {
    const { plan, result } = successful(parameters);
    const stages: JourneyStageId[] = [];
    const services: ServiceId[] = [];
    const nodes: NetworkNodeId[] = [];

    for (const step of plan.steps) {
      stages.push(step.stageId);
      services.push(...step.serviceIds);
      nodes.push(...step.networkNodeIds);
      expect(validateStableIds([step.stepId])).toEqual([]);
      expect(validateStableIds(step.requirementIds)).toEqual([]);
      expect(validateStableIds(step.responsibilityIds)).toEqual([]);
    }
    for (const handover of plan.handovers) {
      stages.push(handover.stageId);
      services.push(handover.fromServiceId, handover.toServiceId);
      nodes.push(handover.atNodeId);
      expect(validateStableIds([
        handover.handoverId,
        ...handover.inputIds,
        ...handover.outputIds,
        handover.responsibilityChangeId,
      ])).toEqual([]);
    }

    expect(known(JOURNEY_STAGE_IDS, stages)).toBe(true);
    expect(known(SERVICE_IDS, services)).toBe(true);
    expect(known(NETWORK_NODE_IDS, nodes)).toBe(true);
    expect(plan.stageIds).toEqual(JOURNEY_STAGE_IDS);
    expect(result.brief.stages.map((stage) => stage.stageId)).toEqual(JOURNEY_STAGE_IDS);
  });

  it("binds plan, handover record, result, and brief to the same simulated boundary", () => {
    const { plan, result } = successful(GUIDED_HANDOFF_PARAMETERS);
    const truths = [plan.truth, result.truth, result.handoverRecord.truth, result.brief.truth];
    expect(truths.every((truth) => validateTruthDescriptor(truth).length === 0)).toBe(true);
    expect(truths.every((truth) => JSON.stringify(truth) === JSON.stringify(SIMULATED_NON_OPERATIONAL_TRUTH))).toBe(true);
  });

  it("contains no free-text, live-time, random, sensitive, or operating fields", () => {
    const output = successful(ROTATION_RESEARCH_PARAMETERS);
    const keys = [...collectKeys(output)];
    const forbiddenKeys = [
      "name",
      "age",
      "nationality",
      "document",
      "health",
      "payment",
      "price",
      "schedule",
      "seat",
      "eligibility",
      "operator",
      "availability",
      "capacity",
      "date",
      "timestamp",
    ];
    expect(forbiddenKeys.flatMap((forbidden) =>
      keys.filter((key) => key
        .replace(/([a-z])([A-Z])/g, "$1-$2")
        .toLowerCase()
        .split(/[^a-z]+/)
        .includes(forbidden))
        .map((key) => ({ forbidden, key })),
    )).toEqual([]);

    const serialized = JSON.stringify(output);
    expect(serialized).not.toMatch(/\d{4}-\d{2}-\d{2}T/);
    expect(serialized).not.toMatch(/[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-/i);
    expect(serialized).not.toContain('"en":');
    expect(serialized).not.toContain('"zh":');
  });
});

describe("typed failures and reducer integration", () => {
  it.each([
    ["purposeCategory", { ...MINIMAL_HANDOFF_PARAMETERS, purposeCategory: "unknown-purpose" }],
    ["stayRange", { ...MINIMAL_HANDOFF_PARAMETERS, stayRange: "unknown-stay" }],
    ["handoffPreference", { ...MINIMAL_HANDOFF_PARAMETERS, handoffPreference: "unknown-handoff" }],
    ["disclosurePreference", { ...MINIMAL_HANDOFF_PARAMETERS, disclosurePreference: "unknown-disclosure" }],
  ] as const)("rejects an unknown %s option", (field, parameters) => {
    expect(composeJourneyPlan(parameters as FirstLunarVisitParameters)).toMatchObject({
      ok: false,
      error: { code: "UNKNOWN_OPTION", field },
    });
  });

  it("rejects an explicitly incompatible combination", () => {
    expect(composeJourneyPlan(INCOMPATIBLE_STEWARDSHIP_PARAMETERS)).toEqual({
      ok: false,
      error: {
        code: "INCOMPATIBLE_PARAMETERS",
        field: "parameters",
        message: "The stewardship context is modeled only at rotation-stay scale.",
      },
    });
  });

  it("attaches the composed plan only through PLAN_ATTACHED", () => {
    const composition = successful(GUIDED_HANDOFF_PARAMETERS);
    const deps = dependencies();
    let session: JourneySessionV1 | null = null;

    session = applyCommand(session, { type: "CREATE_SESSION", sessionId: "session-composition" }, deps);
    session = applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
    session = applyCommand(session, { type: "UPDATE_PARAMETERS", parameters: GUIDED_HANDOFF_PARAMETERS }, deps);
    session = applyCommand(session, { type: "CONFIRM_BOUNDARY" }, deps);
    const readySnapshot = structuredClone(session);

    expect(composeJourneyPlan(GUIDED_HANDOFF_PARAMETERS)).toEqual(composition);
    expect(session).toEqual(readySnapshot);

    session = applyCommand(session, { type: "ATTACH_PLAN", plan: composition.plan }, deps);
    expect(session.status).toBe("planned");
    expect(session.plan).toEqual(composition.plan);
  });

  it("rejects a composed plan whose parameters no longer match the session", () => {
    const composition = successful(GUIDED_HANDOFF_PARAMETERS);
    const deps = dependencies();
    let session: JourneySessionV1 | null = null;
    const configuredParameters = {
      ...GUIDED_HANDOFF_PARAMETERS,
      purposeCategory: "research",
    } as const;

    session = applyCommand(session, { type: "CREATE_SESSION", sessionId: "session-plan-mismatch" }, deps);
    session = applyCommand(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, deps);
    session = applyCommand(session, { type: "UPDATE_PARAMETERS", parameters: configuredParameters }, deps);
    session = applyCommand(session, { type: "CONFIRM_BOUNDARY" }, deps);
    const result = dispatchJourneyCommand(
      session,
      { type: "ATTACH_PLAN", plan: composition.plan },
      deps,
    );

    expect(result).toMatchObject({ ok: false, error: { code: "PLAN_MISMATCH" } });
  });
});
