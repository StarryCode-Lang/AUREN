import type {
  JourneyCommand,
  JourneyEvent,
  JourneyEventDependencies,
  JourneySessionV1,
  JourneyTransitionResult,
} from "@/lib/journey/model";
import { reduceJourneyEvent } from "@/lib/journey/reducer";

function eventEnvelope<TType extends JourneyEvent["type"]>(
  type: TType,
  sessionId: string,
  dependencies: JourneyEventDependencies,
) {
  return {
    type,
    eventId: dependencies.createId(),
    sessionId,
    occurredAt: dependencies.now(),
  } as const;
}

export function createJourneyEvent(
  session: JourneySessionV1 | null,
  command: JourneyCommand,
  dependencies: JourneyEventDependencies,
): JourneyEvent | null {
  if (command.type === "CREATE_SESSION") {
    return eventEnvelope("SESSION_CREATED", command.sessionId, dependencies);
  }

  if (!session) return null;

  switch (command.type) {
    case "SELECT_SCENARIO":
      return {
        ...eventEnvelope("SCENARIO_SELECTED", session.sessionId, dependencies),
        scenarioId: command.scenarioId,
      };
    case "UPDATE_PARAMETERS":
      return {
        ...eventEnvelope("PARAMETERS_UPDATED", session.sessionId, dependencies),
        parameters: command.parameters,
      };
    case "CONFIRM_BOUNDARY":
      return eventEnvelope("BOUNDARY_CONFIRMED", session.sessionId, dependencies);
    case "RETURN_TO_CONFIGURATION":
      return eventEnvelope("RETURNED_TO_CONFIGURATION", session.sessionId, dependencies);
    case "ATTACH_PLAN":
      return {
        ...eventEnvelope("PLAN_ATTACHED", session.sessionId, dependencies),
        plan: command.plan,
      };
    case "START_JOURNEY":
      return eventEnvelope("JOURNEY_STARTED", session.sessionId, dependencies);
    case "COMPLETE_STAGE":
      return {
        ...eventEnvelope("STAGE_COMPLETED", session.sessionId, dependencies),
        stageId: command.stageId,
      };
    case "COMPLETE_JOURNEY":
      return {
        ...eventEnvelope("JOURNEY_COMPLETED", session.sessionId, dependencies),
        result: command.result ?? null,
      };
    case "REOPEN_SESSION":
      return eventEnvelope("SESSION_REOPENED", session.sessionId, dependencies);
  }
}

/** Converts intent to an event, then applies the same reducer used for replay. */
export function dispatchJourneyCommand(
  session: JourneySessionV1 | null,
  command: JourneyCommand,
  dependencies: JourneyEventDependencies,
): JourneyTransitionResult {
  const event = createJourneyEvent(session, command, dependencies);
  if (!event) {
    return {
      ok: false,
      error: {
        code: "NO_SESSION",
        message: `Command ${command.type} requires an existing Journey session.`,
      },
    };
  }

  return reduceJourneyEvent(session, event);
}
