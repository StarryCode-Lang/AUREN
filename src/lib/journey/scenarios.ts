import type {
  JourneyRouteId,
  JourneyStageId,
  NetworkNodeId,
  ScenarioId,
  ServiceId,
} from "@/lib/domain/ids";
import type { LocalizedText } from "@/lib/domain/localized";
import { SIMULATED_NON_OPERATIONAL_TRUTH, type TruthDescriptor } from "@/lib/domain/truth";
import type { JourneyResponsibilityId } from "@/lib/journey/handover";
import {
  DISCLOSURE_PREFERENCES,
  HANDOFF_PREFERENCES,
  PURPOSE_CATEGORIES,
  STAY_RANGES,
  type DisclosurePreference,
  type HandoffPreference,
  type PurposeCategory,
  type StayRange,
} from "@/lib/journey/model";

export type ScenarioParameterOption<TId extends string> = Readonly<{
  id: TId;
  label: LocalizedText;
  effect: LocalizedText;
}>;

export type JourneyServiceRequirement = Readonly<{
  requirementId: string;
  stageIds: readonly JourneyStageId[];
  serviceId: ServiceId;
  networkNodeIds: readonly NetworkNodeId[];
  responsibilityIds: readonly JourneyResponsibilityId[];
}>;

export type FirstLunarVisitScenarioDefinition = Readonly<{
  id: ScenarioId;
  routeId: JourneyRouteId;
  title: LocalizedText;
  parameterOptions: Readonly<{
    purposeCategory: readonly ScenarioParameterOption<PurposeCategory>[];
    stayRange: readonly ScenarioParameterOption<StayRange>[];
    handoffPreference: readonly ScenarioParameterOption<HandoffPreference>[];
    disclosurePreference: readonly ScenarioParameterOption<DisclosurePreference>[];
  }>;
  serviceRequirements: readonly JourneyServiceRequirement[];
  truth: TruthDescriptor;
}>;

function options<TId extends string>(
  ids: readonly TId[],
  definitions: Readonly<Record<TId, Readonly<{ label: LocalizedText; effect: LocalizedText }>>>,
): readonly ScenarioParameterOption<TId>[] {
  return ids.map((id) => ({ id, ...definitions[id] }));
}

export const FIRST_LUNAR_VISIT_SCENARIO: FirstLunarVisitScenarioDefinition = {
  id: "first-lunar-visit",
  routeId: "earth-gateway-to-lunar-station-bravo",
  title: {
    en: "First Lunar Visit Orientation",
    zh: "首次月球访问推演",
  },
  parameterOptions: {
    purposeCategory: options(PURPOSE_CATEGORIES, {
      orientation: {
        label: { en: "Orientation", zh: "访问导向" },
        effect: { en: "Prioritizes system orientation responsibilities.", zh: "优先呈现系统导向责任。" },
      },
      research: {
        label: { en: "Research context", zh: "研究情境" },
        effect: { en: "Adds a bounded research-context responsibility.", zh: "增加受约束的研究情境责任。" },
      },
      stewardship: {
        label: { en: "Stewardship context", zh: "维护情境" },
        effect: { en: "Adds a rotation-scale stewardship responsibility.", zh: "增加轮换尺度的维护责任。" },
      },
    }),
    stayRange: options(STAY_RANGES, {
      "short-stay": {
        label: { en: "Short stay", zh: "短期停留" },
        effect: { en: "Uses the essential habitat orientation step.", zh: "使用基础居住导向步骤。" },
      },
      "rotation-stay": {
        label: { en: "Rotation range", zh: "轮换式区间" },
        effect: { en: "Adds a rotation orientation step without dates or availability.", zh: "增加轮换导向步骤，不涉及日期或可用性。" },
      },
    }),
    handoffPreference: options(HANDOFF_PREFERENCES, {
      "minimal-handoff": {
        label: { en: "Fewer handoffs", zh: "更少交接" },
        effect: { en: "Consolidates orientation into fewer responsibility transfers.", zh: "把导向合并为更少的责任转移。" },
      },
      "guided-handoff": {
        label: { en: "Fully guided", zh: "更充分导向" },
        effect: { en: "Adds explicit conceptual orientation transfers.", zh: "增加明确的概念导向交接。" },
      },
    }),
    disclosurePreference: options(DISCLOSURE_PREFERENCES, {
      minimum: {
        label: { en: "Minimum disclosure", zh: "最小披露" },
        effect: { en: "Keeps only the enum choices required for composition.", zh: "仅保留组合所需的枚举选择。" },
      },
      contextual: {
        label: { en: "Contextual disclosure", zh: "情境披露" },
        effect: { en: "Adds simulated context categories without personal data.", zh: "增加模拟情境类别，不加入个人数据。" },
      },
    }),
  },
  serviceRequirements: [
    {
      requirementId: "identity-readiness",
      stageIds: ["prepare"],
      serviceId: "identity",
      networkNodeIds: ["earth-gateway"],
      responsibilityIds: ["identity-readiness", "simulation-boundary"],
    },
    {
      requirementId: "transit-profile",
      stageIds: ["depart", "transit"],
      serviceId: "transit",
      networkNodeIds: ["earth-gateway", "transit-corridor", "l1-station", "lunar-orbit"],
      responsibilityIds: ["transit-context", "route-orientation", "passage-guidance"],
    },
    {
      requirementId: "network-handover",
      stageIds: ["arrive"],
      serviceId: "logistics",
      networkNodeIds: ["lunar-orbit", "lunar-station-bravo"],
      responsibilityIds: ["arrival-orientation", "local-access-context"],
    },
    {
      requirementId: "habitat-orientation",
      stageIds: ["live"],
      serviceId: "habitat",
      networkNodeIds: ["lunar-station-bravo", "shared-infrastructure"],
      responsibilityIds: ["habitat-orientation"],
    },
  ],
  truth: SIMULATED_NON_OPERATIONAL_TRUTH,
};
