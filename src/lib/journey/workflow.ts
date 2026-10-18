import { dispatchJourneyCommand } from "@/lib/journey/commands";
import {
  DEFAULT_JOURNEY_PREFILL,
  createJourneyStartCommand,
  type JourneyEntryPrefill,
} from "@/lib/journey/intent-adapter";
import type {
  JourneyEventDependencies,
  JourneyTransitionResult,
} from "@/lib/journey/model";

/**
 * Shared manual/intent entry seam. It creates the same draft and scenario
 * selection events regardless of which UI led the user to the Journey page.
 */
export function startJourneySession(
  sessionId: string,
  dependencies: JourneyEventDependencies,
  prefill: JourneyEntryPrefill = DEFAULT_JOURNEY_PREFILL,
): JourneyTransitionResult {
  const created = dispatchJourneyCommand(null, { type: "CREATE_SESSION", sessionId }, dependencies);
  if (!created.ok) return created;
  return dispatchJourneyCommand(created.session, createJourneyStartCommand(prefill), dependencies);
}
