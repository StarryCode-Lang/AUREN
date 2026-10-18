import {
  JOURNEY_TEMPLATE_IDS,
  SCENARIO_IDS,
  type JourneyTemplateId,
  type ScenarioId,
} from "@/lib/domain/ids";
import type { JourneyCommand } from "@/lib/journey/model";
import type { Intent } from "@/lib/router";
import { SITE_ROUTES } from "@/lib/site-map";

export type JourneyEntryPrefill = Readonly<{
  scenarioId: ScenarioId;
  templateId: JourneyTemplateId;
}>;

export type IntentEntryDecision =
  | Readonly<{ kind: "journey"; intent: "travel"; prefill: JourneyEntryPrefill; href: typeof SITE_ROUTES.journey }>
  | Readonly<{ kind: "browse"; intent: Exclude<Intent, "travel" | "unknown">; href: string }>
  | Readonly<{ kind: "neutral"; intent: "unknown"; href: typeof SITE_ROUTES.explore }>;

const BROWSE_DESTINATIONS: Readonly<Record<Exclude<Intent, "travel" | "unknown">, string>> = {
  explore: SITE_ROUTES.explore,
  research: SITE_ROUTES.missions,
  cargo: SITE_ROUTES.logistics,
  habitat: SITE_ROUTES.habitat,
  professional: SITE_ROUTES.networkInfrastructure,
  archive: SITE_ROUTES.archive,
  missions: SITE_ROUTES.missions,
};

export const DEFAULT_JOURNEY_PREFILL: JourneyEntryPrefill = {
  scenarioId: "first-lunar-visit",
  templateId: "first-lunar-visit",
};

export function adaptIntentToEntry(intent: Intent): IntentEntryDecision {
  if (intent === "travel") {
    return { kind: "journey", intent, prefill: DEFAULT_JOURNEY_PREFILL, href: SITE_ROUTES.journey };
  }
  if (intent === "unknown") return { kind: "neutral", intent, href: SITE_ROUTES.explore };
  return { kind: "browse", intent, href: BROWSE_DESTINATIONS[intent] };
}

export function createJourneyStartCommand(
  prefill: JourneyEntryPrefill = DEFAULT_JOURNEY_PREFILL,
): JourneyCommand {
  return { type: "SELECT_SCENARIO", scenarioId: prefill.scenarioId };
}

export function buildIntentEntryHref(decision: IntentEntryDecision, lang: "en" | "zh"): string {
  const query = new URLSearchParams({
    lang: lang === "zh" ? "zh-CN" : "en",
    intent: decision.intent,
  });
  if (decision.kind === "journey") {
    query.set("scenario", decision.prefill.scenarioId);
    query.set("template", decision.prefill.templateId);
  }
  return `${decision.href}?${query}`;
}

export function decodeJourneyEntryPrefill(query: URLSearchParams): JourneyEntryPrefill | null {
  const scenarioId = query.get("scenario");
  const templateId = query.get("template");
  if (
    scenarioId === null
    || templateId === null
    || !SCENARIO_IDS.includes(scenarioId as ScenarioId)
    || !JOURNEY_TEMPLATE_IDS.includes(templateId as JourneyTemplateId)
  ) return null;
  return { scenarioId: scenarioId as ScenarioId, templateId: templateId as JourneyTemplateId };
}
