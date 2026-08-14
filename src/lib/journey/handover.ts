import type { JourneyStageId, NetworkNodeId, ServiceId } from "@/lib/domain/ids";
import { SIMULATED_NON_OPERATIONAL_TRUTH, type TruthDescriptor } from "@/lib/domain/truth";
import type { HandoffPreference } from "@/lib/journey/model";

export const JOURNEY_RESPONSIBILITY_IDS = [
  "identity-readiness",
  "simulation-boundary",
  "orientation-purpose-context",
  "research-purpose-context",
  "stewardship-purpose-context",
  "minimum-disclosure",
  "contextual-disclosure",
  "transit-context",
  "baggage-context",
  "route-orientation",
  "passage-guidance",
  "orbital-handover-context",
  "arrival-orientation",
  "local-access-context",
  "habitat-orientation",
  "rotation-orientation",
] as const;
export type JourneyResponsibilityId = (typeof JOURNEY_RESPONSIBILITY_IDS)[number];

export const JOURNEY_ARTIFACT_IDS = [
  "scenario-profile",
  "boundary-confirmation",
  "transit-profile",
  "route-context",
  "orientation-summary",
  "arrival-context",
  "habitat-context",
  "handover-ledger",
] as const;
export type JourneyArtifactId = (typeof JOURNEY_ARTIFACT_IDS)[number];

export const RESPONSIBILITY_CHANGE_IDS = [
  "identity-to-transit-context",
  "transit-to-orientation-context",
  "orientation-to-transit-context",
  "transit-to-arrival-context",
  "arrival-to-habitat-context",
] as const;
export type ResponsibilityChangeId = (typeof RESPONSIBILITY_CHANGE_IDS)[number];

export type JourneyHandover = Readonly<{
  handoverId: string;
  stageId: JourneyStageId;
  fromServiceId: ServiceId;
  toServiceId: ServiceId;
  atNodeId: NetworkNodeId;
  inputIds: readonly JourneyArtifactId[];
  outputIds: readonly JourneyArtifactId[];
  responsibilityChangeId: ResponsibilityChangeId;
}>;

export type HandoverRecordData = Readonly<{
  recordId: string;
  planId: string;
  entries: readonly JourneyHandover[];
  responsibilityChangeIds: readonly ResponsibilityChangeId[];
  truth: TruthDescriptor;
}>;

const MINIMAL_HANDOVERS: readonly JourneyHandover[] = [
  {
    handoverId: "handover-earth-gateway",
    stageId: "depart",
    fromServiceId: "identity",
    toServiceId: "transit",
    atNodeId: "earth-gateway",
    inputIds: ["scenario-profile", "boundary-confirmation"],
    outputIds: ["transit-profile", "route-context"],
    responsibilityChangeId: "identity-to-transit-context",
  },
  {
    handoverId: "handover-lunar-arrival",
    stageId: "arrive",
    fromServiceId: "transit",
    toServiceId: "logistics",
    atNodeId: "lunar-station-bravo",
    inputIds: ["route-context"],
    outputIds: ["arrival-context"],
    responsibilityChangeId: "transit-to-arrival-context",
  },
  {
    handoverId: "handover-habitat-orientation",
    stageId: "live",
    fromServiceId: "logistics",
    toServiceId: "habitat",
    atNodeId: "lunar-station-bravo",
    inputIds: ["arrival-context"],
    outputIds: ["habitat-context", "handover-ledger"],
    responsibilityChangeId: "arrival-to-habitat-context",
  },
];

const GUIDED_HANDOVERS: readonly JourneyHandover[] = [
  MINIMAL_HANDOVERS[0],
  {
    handoverId: "handover-l1-orientation",
    stageId: "transit",
    fromServiceId: "transit",
    toServiceId: "identity",
    atNodeId: "l1-station",
    inputIds: ["transit-profile", "route-context"],
    outputIds: ["orientation-summary"],
    responsibilityChangeId: "transit-to-orientation-context",
  },
  {
    handoverId: "handover-lunar-orbit",
    stageId: "transit",
    fromServiceId: "identity",
    toServiceId: "transit",
    atNodeId: "lunar-orbit",
    inputIds: ["orientation-summary"],
    outputIds: ["route-context"],
    responsibilityChangeId: "orientation-to-transit-context",
  },
  MINIMAL_HANDOVERS[1],
  MINIMAL_HANDOVERS[2],
];

export function composeHandovers(preference: HandoffPreference): readonly JourneyHandover[] {
  return preference === "guided-handoff" ? GUIDED_HANDOVERS : MINIMAL_HANDOVERS;
}

export function createHandoverRecord(
  planId: string,
  entries: readonly JourneyHandover[],
): HandoverRecordData {
  return {
    recordId: `handover-record-${planId}`,
    planId,
    entries,
    responsibilityChangeIds: entries.map((entry) => entry.responsibilityChangeId),
    truth: SIMULATED_NON_OPERATIONAL_TRUTH,
  };
}
