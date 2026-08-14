import type { FirstLunarVisitParameters } from "@/lib/journey";

export const MINIMAL_HANDOFF_PARAMETERS: FirstLunarVisitParameters = {
  purposeCategory: "orientation",
  stayRange: "short-stay",
  handoffPreference: "minimal-handoff",
  disclosurePreference: "minimum",
};

export const GUIDED_HANDOFF_PARAMETERS: FirstLunarVisitParameters = {
  ...MINIMAL_HANDOFF_PARAMETERS,
  handoffPreference: "guided-handoff",
};

export const ROTATION_RESEARCH_PARAMETERS: FirstLunarVisitParameters = {
  purposeCategory: "research",
  stayRange: "rotation-stay",
  handoffPreference: "guided-handoff",
  disclosurePreference: "contextual",
};

export const INCOMPATIBLE_STEWARDSHIP_PARAMETERS: FirstLunarVisitParameters = {
  purposeCategory: "stewardship",
  stayRange: "short-stay",
  handoffPreference: "minimal-handoff",
  disclosurePreference: "minimum",
};
