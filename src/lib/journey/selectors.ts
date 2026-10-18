import type {
  JourneyCommand,
  JourneySessionV1,
  JourneyStepState,
} from "@/lib/journey/model";

export type JourneyActionType = Exclude<JourneyCommand["type"], "CREATE_SESSION">;

export function selectCurrentJourneyStep(session: JourneySessionV1): JourneyStepState | null {
  return session.steps.find((step) => step.stageId === session.currentStageId) ?? null;
}

export function selectJourneyProgress(session: JourneySessionV1) {
  const completed = session.steps.filter((step) => step.status === "completed").length;
  const total = session.steps.length;
  return {
    completed,
    total,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  } as const;
}

export function selectAvailableJourneyActions(session: JourneySessionV1): readonly JourneyActionType[] {
  switch (session.status) {
    case "draft":
      return ["SELECT_SCENARIO"];
    case "configured":
      return session.parameters
        ? ["UPDATE_PARAMETERS", "CONFIRM_BOUNDARY"]
        : ["UPDATE_PARAMETERS"];
    case "ready_for_review":
      return ["ATTACH_PLAN", "RETURN_TO_CONFIGURATION"];
    case "planned":
      return ["START_JOURNEY", "RETURN_TO_CONFIGURATION"];
    case "in_progress":
      return session.currentStageId ? ["COMPLETE_STAGE"] : ["COMPLETE_JOURNEY"];
    case "completed":
      return ["REOPEN_SESSION"];
  }
}

export function selectNextJourneyAction(session: JourneySessionV1): JourneyActionType {
  return selectAvailableJourneyActions(session)[0];
}
