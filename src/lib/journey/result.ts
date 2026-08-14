import {
  JOURNEY_STAGE_IDS,
  NETWORK_NODE_IDS,
  SERVICE_IDS,
  type JourneyStageId,
  type NetworkNodeId,
  type ServiceId,
} from "@/lib/domain/ids";
import { SIMULATED_NON_OPERATIONAL_TRUTH, type TruthDescriptor } from "@/lib/domain/truth";
import { createHandoverRecord, type HandoverRecordData } from "@/lib/journey/handover";
import type { JourneyPlan } from "@/lib/journey/composer";
import type { JourneyProfileId, JourneyResultReference } from "@/lib/journey/model";

export const JOURNEY_DATA_POLICY_IDS = [
  "minimum-enum-data-only",
  "contextual-enum-data-only",
  "no-sensitive-data",
  "no-live-data",
] as const;
export type JourneyDataPolicyId = (typeof JOURNEY_DATA_POLICY_IDS)[number];

export type JourneyBriefStageData = Readonly<{
  stageId: JourneyStageId;
  stepIds: readonly string[];
  serviceIds: readonly ServiceId[];
  networkNodeIds: readonly NetworkNodeId[];
  handoverIds: readonly string[];
}>;

export type JourneyBriefData = Readonly<{
  briefId: string;
  planId: string;
  scenarioId: "first-lunar-visit";
  profileId: JourneyProfileId;
  stages: readonly JourneyBriefStageData[];
  changeSummaryIds: readonly string[];
  unresolvedItemIds: readonly string[];
  dataPolicyIds: readonly JourneyDataPolicyId[];
  truth: TruthDescriptor;
}>;

export type JourneyResultData = JourneyResultReference & Readonly<{
  scenarioId: "first-lunar-visit";
  profileId: JourneyProfileId;
  handoverRecord: HandoverRecordData;
  brief: JourneyBriefData;
  truth: TruthDescriptor;
}>;

function canonicalUnique<T extends string>(canonical: readonly T[], values: readonly T[]): readonly T[] {
  const present = new Set(values);
  return canonical.filter((value) => present.has(value));
}

export function createJourneyResult(plan: JourneyPlan): JourneyResultData {
  const handoverRecord = createHandoverRecord(plan.planId, plan.handovers);
  const stages = JOURNEY_STAGE_IDS.map((stageId): JourneyBriefStageData => {
    const steps = plan.steps.filter((step) => step.stageId === stageId);
    return {
      stageId,
      stepIds: steps.map((step) => step.stepId),
      serviceIds: canonicalUnique(SERVICE_IDS, steps.flatMap((step) => step.serviceIds)),
      networkNodeIds: canonicalUnique(NETWORK_NODE_IDS, steps.flatMap((step) => step.networkNodeIds)),
      handoverIds: plan.handovers
        .filter((handover) => handover.stageId === stageId)
        .map((handover) => handover.handoverId),
    };
  });

  const disclosurePolicy = plan.parameters.disclosurePreference === "minimum"
    ? "minimum-enum-data-only"
    : "contextual-enum-data-only";

  return {
    resultId: `result-${plan.planId}`,
    planId: plan.planId,
    scenarioId: plan.scenarioId,
    profileId: plan.profileId,
    handoverRecord,
    brief: {
      briefId: `journey-brief-${plan.planId}`,
      planId: plan.planId,
      scenarioId: plan.scenarioId,
      profileId: plan.profileId,
      stages,
      changeSummaryIds: plan.changeSummary.map((change) => change.changeId),
      unresolvedItemIds: plan.unresolvedItems.map((item) => item.itemId),
      dataPolicyIds: [disclosurePolicy, "no-sensitive-data", "no-live-data"],
      truth: SIMULATED_NON_OPERATIONAL_TRUTH,
    },
    truth: SIMULATED_NON_OPERATIONAL_TRUTH,
  };
}
