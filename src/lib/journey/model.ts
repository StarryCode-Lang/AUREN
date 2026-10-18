import type {
  JourneyRouteId,
  JourneyStageId,
  ScenarioId,
  ServiceId,
} from "@/lib/domain/ids";
import type { TruthDescriptor } from "@/lib/domain/truth";

export const JOURNEY_SESSION_SCHEMA_VERSION = 1 as const;

export const JOURNEY_SESSION_STATUSES = [
  "draft",
  "configured",
  "ready_for_review",
  "planned",
  "in_progress",
  "completed",
] as const;
export type JourneySessionStatus = (typeof JOURNEY_SESSION_STATUSES)[number];

export const PURPOSE_CATEGORIES = ["orientation", "research", "stewardship"] as const;
export type PurposeCategory = (typeof PURPOSE_CATEGORIES)[number];

export const STAY_RANGES = ["short-stay", "rotation-stay"] as const;
export type StayRange = (typeof STAY_RANGES)[number];

export const HANDOFF_PREFERENCES = ["minimal-handoff", "guided-handoff"] as const;
export type HandoffPreference = (typeof HANDOFF_PREFERENCES)[number];

export const DISCLOSURE_PREFERENCES = ["minimum", "contextual"] as const;
export type DisclosurePreference = (typeof DISCLOSURE_PREFERENCES)[number];

export const JOURNEY_PROFILE_IDS = ["minimal-handoff-profile", "guided-handoff-profile"] as const;
export type JourneyProfileId = (typeof JOURNEY_PROFILE_IDS)[number];

/** Minimum non-sensitive inputs for the First Lunar Visit simulation. */
export type FirstLunarVisitParameters = Readonly<{
  purposeCategory: PurposeCategory;
  stayRange: StayRange;
  handoffPreference: HandoffPreference;
  disclosurePreference: DisclosurePreference;
}>;

export type JourneyStepStatus = "pending" | "active" | "completed";

export type JourneyStepState = Readonly<{
  stageId: JourneyStageId;
  status: JourneyStepStatus;
  completedAt: string | null;
}>;

/**
 * Batch 02 only owns this reference contract. Batch 03 may create the plan,
 * but must attach it through PLAN_ATTACHED instead of mutating a session.
 */
export type JourneyPlanReference = Readonly<{
  planId: string;
  scenarioId: ScenarioId;
  profileId: JourneyProfileId;
  routeId: JourneyRouteId;
  parameters: FirstLunarVisitParameters;
  serviceIds: readonly ServiceId[];
  stageIds: readonly JourneyStageId[];
  truth: TruthDescriptor;
}>;

export type JourneyResultReference = Readonly<{
  resultId: string;
  planId: string;
}>;

export type JourneyConfirmations = Readonly<{
  simulationBoundary: boolean;
}>;

type JourneyEventBase<TType extends string> = Readonly<{
  type: TType;
  eventId: string;
  sessionId: string;
  occurredAt: string;
}>;

export type JourneyEvent =
  | JourneyEventBase<"SESSION_CREATED">
  | (JourneyEventBase<"SCENARIO_SELECTED"> & Readonly<{ scenarioId: ScenarioId }>)
  | (JourneyEventBase<"PARAMETERS_UPDATED"> & Readonly<{ parameters: FirstLunarVisitParameters }>)
  | JourneyEventBase<"BOUNDARY_CONFIRMED">
  | JourneyEventBase<"RETURNED_TO_CONFIGURATION">
  | (JourneyEventBase<"PLAN_ATTACHED"> & Readonly<{ plan: JourneyPlanReference }>)
  | JourneyEventBase<"JOURNEY_STARTED">
  | (JourneyEventBase<"STAGE_COMPLETED"> & Readonly<{ stageId: JourneyStageId }>)
  | (JourneyEventBase<"JOURNEY_COMPLETED"> & Readonly<{ result: JourneyResultReference | null }>)
  | JourneyEventBase<"SESSION_REOPENED">;

export type JourneyCommand =
  | Readonly<{ type: "CREATE_SESSION"; sessionId: string }>
  | Readonly<{ type: "SELECT_SCENARIO"; scenarioId: ScenarioId }>
  | Readonly<{ type: "UPDATE_PARAMETERS"; parameters: FirstLunarVisitParameters }>
  | Readonly<{ type: "CONFIRM_BOUNDARY" }>
  | Readonly<{ type: "RETURN_TO_CONFIGURATION" }>
  | Readonly<{ type: "ATTACH_PLAN"; plan: JourneyPlanReference }>
  | Readonly<{ type: "START_JOURNEY" }>
  | Readonly<{ type: "COMPLETE_STAGE"; stageId: JourneyStageId }>
  | Readonly<{ type: "COMPLETE_JOURNEY"; result?: JourneyResultReference | null }>
  | Readonly<{ type: "REOPEN_SESSION" }>;

export type JourneySessionV1 = Readonly<{
  schemaVersion: typeof JOURNEY_SESSION_SCHEMA_VERSION;
  sessionId: string;
  scenarioId: ScenarioId | null;
  status: JourneySessionStatus;
  parameters: FirstLunarVisitParameters | null;
  confirmations: JourneyConfirmations;
  currentStageId: JourneyStageId | null;
  steps: readonly JourneyStepState[];
  plan: JourneyPlanReference | null;
  result: JourneyResultReference | null;
  eventLog: readonly JourneyEvent[];
}>;

export const JOURNEY_ERROR_CODES = [
  "NO_SESSION",
  "SESSION_ALREADY_EXISTS",
  "INVALID_EVENT",
  "UNKNOWN_ID",
  "INVALID_TRANSITION",
  "MISSING_REQUIREMENT",
  "DUPLICATE_EVENT",
  "EVENT_ID_CONFLICT",
  "INVALID_STAGE_ORDER",
  "PLAN_MISMATCH",
] as const;
export type JourneyErrorCode = (typeof JOURNEY_ERROR_CODES)[number];

export type JourneyTransitionError = Readonly<{
  code: JourneyErrorCode;
  message: string;
  eventType?: JourneyEvent["type"];
  status?: JourneySessionStatus;
}>;

export type JourneyTransitionResult =
  | Readonly<{ ok: true; session: JourneySessionV1; replayed: boolean }>
  | Readonly<{ ok: false; error: JourneyTransitionError }>;

export type JourneyEventDependencies = Readonly<{
  now: () => string;
  createId: () => string;
}>;
