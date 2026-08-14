import type { LocalizedText } from "@/lib/domain/localized";

export const PROVENANCE_VALUES = ["sourced", "official", "auren-authored"] as const;
export type TruthProvenance = (typeof PROVENANCE_VALUES)[number];

export const LIFECYCLE_VALUES = ["archived", "current", "planned", "proposed", "concept"] as const;
export type TruthLifecycle = (typeof LIFECYCLE_VALUES)[number];

export const CERTAINTY_VALUES = ["confirmed", "estimated", "hypothetical"] as const;
export type TruthCertainty = (typeof CERTAINTY_VALUES)[number];

export const EXPERIENCE_VALUES = ["record", "editorial", "conceptual", "simulated"] as const;
export type TruthExperience = (typeof EXPERIENCE_VALUES)[number];

export const OPERATIONAL_STATUS_VALUES = ["operational", "non-operational", "not-applicable"] as const;
export type OperationalStatus = (typeof OPERATIONAL_STATUS_VALUES)[number];

export type TruthDescriptor = Readonly<{
  provenance: TruthProvenance;
  lifecycle: TruthLifecycle;
  certainty: TruthCertainty;
  experience: TruthExperience;
  operationalStatus: OperationalStatus;
}>;

export const TRUTH_DISPLAY_STATUS_VALUES = [
  "ARCHIVED",
  "CONFIRMED",
  "ONGOING",
  "PLANNED",
  "PROPOSED",
  "CONCEPTUAL",
  "SIMULATED",
  "ESTIMATED",
  "EDITORIAL",
  "SOURCED RECORD",
] as const;
export type TruthDisplayStatus = (typeof TRUTH_DISPLAY_STATUS_VALUES)[number];

export const TRUTH_DISPLAY_LABELS: Readonly<Record<TruthDisplayStatus, LocalizedText>> = {
  ARCHIVED: { en: "ARCHIVED", zh: "已归档" },
  CONFIRMED: { en: "CONFIRMED", zh: "已确认" },
  ONGOING: { en: "ONGOING", zh: "进行中" },
  PLANNED: { en: "PLANNED", zh: "计划" },
  PROPOSED: { en: "PROPOSED", zh: "提议" },
  CONCEPTUAL: { en: "CONCEPTUAL", zh: "概念" },
  SIMULATED: { en: "SIMULATED", zh: "模拟" },
  ESTIMATED: { en: "ESTIMATED", zh: "估算" },
  EDITORIAL: { en: "EDITORIAL", zh: "编辑内容" },
  "SOURCED RECORD": { en: "SOURCED RECORD", zh: "有来源记录" },
};

export function projectPrimaryTruthStatus(truth: TruthDescriptor): TruthDisplayStatus {
  if (truth.experience === "simulated") return "SIMULATED";
  if (truth.experience === "conceptual" || truth.lifecycle === "concept") return "CONCEPTUAL";
  if (truth.certainty === "estimated") return "ESTIMATED";
  if (truth.lifecycle === "archived") return "ARCHIVED";
  if (truth.lifecycle === "planned") return "PLANNED";
  if (truth.lifecycle === "proposed") return "PROPOSED";
  if (truth.experience === "editorial") return "EDITORIAL";
  if (truth.provenance === "sourced" && truth.experience === "record") return "SOURCED RECORD";
  if (truth.lifecycle === "current") return "ONGOING";
  return "CONFIRMED";
}

export const TRUTH_PRESETS = {
  sourcedFact: {
    provenance: "sourced",
    lifecycle: "current",
    certainty: "confirmed",
    experience: "record",
    operationalStatus: "not-applicable",
  },
  officialPlan: {
    provenance: "official",
    lifecycle: "planned",
    certainty: "confirmed",
    experience: "record",
    operationalStatus: "non-operational",
  },
  futureConcept: {
    provenance: "auren-authored",
    lifecycle: "concept",
    certainty: "hypothetical",
    experience: "conceptual",
    operationalStatus: "non-operational",
  },
  simulatedExperience: {
    provenance: "auren-authored",
    lifecycle: "concept",
    certainty: "hypothetical",
    experience: "simulated",
    operationalStatus: "non-operational",
  },
} as const satisfies Readonly<Record<string, TruthDescriptor>>;

export const SIMULATED_NON_OPERATIONAL_TRUTH: TruthDescriptor = TRUTH_PRESETS.simulatedExperience;
