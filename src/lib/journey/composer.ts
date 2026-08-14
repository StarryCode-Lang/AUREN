import {
  JOURNEY_STAGE_IDS,
  NETWORK_NODE_IDS,
  SERVICE_IDS,
  type JourneyStageId,
  type NetworkNodeId,
  type ServiceId,
} from "@/lib/domain/ids";
import { SIMULATED_NON_OPERATIONAL_TRUTH, type TruthDescriptor } from "@/lib/domain/truth";
import {
  composeHandovers,
  type JourneyHandover,
  type JourneyResponsibilityId,
} from "@/lib/journey/handover";
import {
  DISCLOSURE_PREFERENCES,
  HANDOFF_PREFERENCES,
  PURPOSE_CATEGORIES,
  STAY_RANGES,
  type FirstLunarVisitParameters,
  type JourneyPlanReference,
  type JourneyProfileId,
} from "@/lib/journey/model";
import { createJourneyResult, type JourneyResultData } from "@/lib/journey/result";
import { FIRST_LUNAR_VISIT_SCENARIO } from "@/lib/journey/scenarios";

export type JourneyPlanStep = Readonly<{
  stepId: string;
  stageId: JourneyStageId;
  requirementIds: readonly string[];
  serviceIds: readonly ServiceId[];
  networkNodeIds: readonly NetworkNodeId[];
  responsibilityIds: readonly JourneyResponsibilityId[];
}>;

export type JourneyChangeImpact = "step-structure" | "handover-structure" | "responsibility-set" | "data-policy";

export type JourneyChangeSummary = Readonly<{
  changeId: string;
  optionId: string;
  impact: JourneyChangeImpact;
  affectedIds: readonly string[];
}>;

export type JourneyUnresolvedItem = Readonly<{
  itemId: string;
  stageId: JourneyStageId | null;
  reasonId: "real-world-services-out-of-scope" | "live-conditions-unavailable" | "personal-qualification-not-assessed";
}>;

export type JourneyPlan = JourneyPlanReference & Readonly<{
  steps: readonly JourneyPlanStep[];
  handovers: readonly JourneyHandover[];
  changeSummary: readonly JourneyChangeSummary[];
  unresolvedItems: readonly JourneyUnresolvedItem[];
  truth: TruthDescriptor;
}>;

export const JOURNEY_COMPOSITION_ERROR_CODES = ["UNKNOWN_OPTION", "INCOMPATIBLE_PARAMETERS"] as const;
export type JourneyCompositionErrorCode = (typeof JOURNEY_COMPOSITION_ERROR_CODES)[number];

export type JourneyCompositionError = Readonly<{
  code: JourneyCompositionErrorCode;
  field: keyof FirstLunarVisitParameters | "parameters";
  optionId?: string;
  message: string;
}>;

export type JourneyCompositionResult =
  | Readonly<{ ok: true; plan: JourneyPlan; result: JourneyResultData }>
  | Readonly<{ ok: false; error: JourneyCompositionError }>;

function isKnown<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === "string" && values.includes(value as T);
}

function validateParameters(parameters: FirstLunarVisitParameters): JourneyCompositionError | null {
  const fields = [
    ["purposeCategory", PURPOSE_CATEGORIES],
    ["stayRange", STAY_RANGES],
    ["handoffPreference", HANDOFF_PREFERENCES],
    ["disclosurePreference", DISCLOSURE_PREFERENCES],
  ] as const;

  for (const [field, options] of fields) {
    const value = parameters?.[field];
    if (!isKnown(options, value)) {
      return {
        code: "UNKNOWN_OPTION",
        field,
        optionId: typeof value === "string" ? value : undefined,
        message: `${field} must use a canonical option ID.`,
      };
    }
  }

  if (parameters.purposeCategory === "stewardship" && parameters.stayRange === "short-stay") {
    return {
      code: "INCOMPATIBLE_PARAMETERS",
      field: "parameters",
      message: "The stewardship context is modeled only at rotation-stay scale.",
    };
  }

  return null;
}

function canonicalUnique<T extends string>(canonical: readonly T[], values: readonly T[]): readonly T[] {
  const present = new Set(values);
  return canonical.filter((value) => present.has(value));
}

function purposeResponsibility(parameters: FirstLunarVisitParameters): JourneyResponsibilityId {
  switch (parameters.purposeCategory) {
    case "orientation":
      return "orientation-purpose-context";
    case "research":
      return "research-purpose-context";
    case "stewardship":
      return "stewardship-purpose-context";
  }
}

function disclosureResponsibility(parameters: FirstLunarVisitParameters): JourneyResponsibilityId {
  return parameters.disclosurePreference === "minimum"
    ? "minimum-disclosure"
    : "contextual-disclosure";
}

function composeSteps(parameters: FirstLunarVisitParameters): readonly JourneyPlanStep[] {
  const steps: JourneyPlanStep[] = [
    {
      stepId: "prepare-readiness",
      stageId: "prepare",
      requirementIds: ["identity-readiness"],
      serviceIds: ["identity", "transit"],
      networkNodeIds: ["earth-gateway"],
      responsibilityIds: [
        "identity-readiness",
        "simulation-boundary",
        purposeResponsibility(parameters),
        disclosureResponsibility(parameters),
      ],
    },
  ];

  if (parameters.handoffPreference === "guided-handoff") {
    steps.push({
      stepId: "prepare-guided-orientation",
      stageId: "prepare",
      requirementIds: ["identity-readiness", "transit-profile"],
      serviceIds: ["identity", "transit"],
      networkNodeIds: ["earth-gateway", "transit-corridor"],
      responsibilityIds: ["route-orientation", "passage-guidance"],
    });
  }

  steps.push(
    {
      stepId: "depart-gateway",
      stageId: "depart",
      requirementIds: ["transit-profile"],
      serviceIds: ["transit", "logistics"],
      networkNodeIds: ["earth-gateway", "transit-corridor"],
      responsibilityIds: ["transit-context", "baggage-context"],
    },
    {
      stepId: "transit-passage",
      stageId: "transit",
      requirementIds: ["transit-profile"],
      serviceIds: ["transit"],
      networkNodeIds: ["transit-corridor", "l1-station", "lunar-orbit"],
      responsibilityIds: ["route-orientation", "passage-guidance"],
    },
  );

  if (parameters.handoffPreference === "guided-handoff") {
    steps.push({
      stepId: "transit-guided-orientation",
      stageId: "transit",
      requirementIds: ["transit-profile"],
      serviceIds: ["transit", "identity"],
      networkNodeIds: ["l1-station", "lunar-orbit"],
      responsibilityIds: ["orbital-handover-context"],
    });
  }

  steps.push({
    stepId: "arrive-local",
    stageId: "arrive",
    requirementIds: ["network-handover"],
    serviceIds: ["transit", "identity", "logistics"],
    networkNodeIds: ["lunar-orbit", "lunar-station-bravo"],
    responsibilityIds: ["arrival-orientation", "local-access-context"],
  });

  if (parameters.handoffPreference === "guided-handoff") {
    steps.push({
      stepId: "arrive-guided-orientation",
      stageId: "arrive",
      requirementIds: ["network-handover", "habitat-orientation"],
      serviceIds: ["identity", "logistics", "habitat"],
      networkNodeIds: ["lunar-station-bravo"],
      responsibilityIds: ["local-access-context", "habitat-orientation"],
    });
  }

  steps.push({
    stepId: "live-habitat-orientation",
    stageId: "live",
    requirementIds: ["habitat-orientation"],
    serviceIds: ["identity", "habitat"],
    networkNodeIds: ["lunar-station-bravo", "shared-infrastructure"],
    responsibilityIds: ["habitat-orientation"],
  });

  if (parameters.stayRange === "rotation-stay") {
    steps.push({
      stepId: "live-rotation-orientation",
      stageId: "live",
      requirementIds: ["habitat-orientation", "network-handover"],
      serviceIds: ["habitat", "logistics"],
      networkNodeIds: ["lunar-station-bravo", "shared-infrastructure"],
      responsibilityIds: ["rotation-orientation"],
    });
  }

  return steps;
}

function composeChangeSummary(
  parameters: FirstLunarVisitParameters,
  steps: readonly JourneyPlanStep[],
  handovers: readonly JourneyHandover[],
): readonly JourneyChangeSummary[] {
  const handoffAffectedIds = parameters.handoffPreference === "guided-handoff"
    ? [
      ...steps.filter((step) => step.stepId.includes("guided")).map((step) => step.stepId),
      ...handovers.slice(1, 3).map((handover) => handover.handoverId),
    ]
    : handovers.map((handover) => handover.handoverId);

  return [
    {
      changeId: `change-${parameters.handoffPreference}`,
      optionId: parameters.handoffPreference,
      impact: "handover-structure",
      affectedIds: handoffAffectedIds,
    },
    {
      changeId: `change-${parameters.stayRange}`,
      optionId: parameters.stayRange,
      impact: "step-structure",
      affectedIds: parameters.stayRange === "rotation-stay"
        ? ["live-habitat-orientation", "live-rotation-orientation"]
        : ["live-habitat-orientation"],
    },
    {
      changeId: `change-${parameters.purposeCategory}`,
      optionId: parameters.purposeCategory,
      impact: "responsibility-set",
      affectedIds: [purposeResponsibility(parameters)],
    },
    {
      changeId: `change-${parameters.disclosurePreference}`,
      optionId: parameters.disclosurePreference,
      impact: "data-policy",
      affectedIds: [disclosureResponsibility(parameters)],
    },
  ];
}

export function composeJourneyPlan(parameters: FirstLunarVisitParameters): JourneyCompositionResult {
  const validationError = validateParameters(parameters);
  if (validationError) return { ok: false, error: validationError };

  const profileId: JourneyProfileId = parameters.handoffPreference === "guided-handoff"
    ? "guided-handoff-profile"
    : "minimal-handoff-profile";
  const steps = composeSteps(parameters);
  const handovers = composeHandovers(parameters.handoffPreference);
  const planId = [
    "plan",
    FIRST_LUNAR_VISIT_SCENARIO.id,
    profileId,
    parameters.purposeCategory,
    parameters.stayRange,
    parameters.disclosurePreference,
  ].join("-");

  const plan: JourneyPlan = {
    planId,
    scenarioId: FIRST_LUNAR_VISIT_SCENARIO.id,
    profileId,
    routeId: FIRST_LUNAR_VISIT_SCENARIO.routeId,
    parameters,
    serviceIds: canonicalUnique(SERVICE_IDS, steps.flatMap((step) => step.serviceIds)),
    stageIds: JOURNEY_STAGE_IDS,
    steps,
    handovers,
    changeSummary: composeChangeSummary(parameters, steps, handovers),
    unresolvedItems: [
      {
        itemId: "unresolved-real-world-services",
        stageId: null,
        reasonId: "real-world-services-out-of-scope",
      },
      {
        itemId: "unresolved-live-conditions",
        stageId: "transit",
        reasonId: "live-conditions-unavailable",
      },
      {
        itemId: "unresolved-personal-qualification",
        stageId: "prepare",
        reasonId: "personal-qualification-not-assessed",
      },
    ],
    truth: SIMULATED_NON_OPERATIONAL_TRUTH,
  };

  return { ok: true, plan, result: createJourneyResult(plan) };
}
