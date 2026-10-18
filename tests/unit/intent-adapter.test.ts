import { describe, expect, it } from "vitest";

import {
  DEFAULT_JOURNEY_PREFILL,
  adaptIntentToEntry,
  buildIntentEntryHref,
  createJourneyStartCommand,
  decodeJourneyEntryPrefill,
  startJourneySession,
} from "@/lib/journey";
import type { Intent } from "@/lib/router";

describe("deterministic intent adapter", () => {
  it("maps travel to the public First Lunar Visit prefill and the same command used manually", () => {
    const decision = adaptIntentToEntry("travel");
    expect(decision).toEqual({
      kind: "journey",
      intent: "travel",
      href: "/journey",
      prefill: DEFAULT_JOURNEY_PREFILL,
    });
    if (decision.kind !== "journey") throw new Error("Expected Journey entry.");
    expect(createJourneyStartCommand(decision.prefill)).toEqual(createJourneyStartCommand());
    expect(createJourneyStartCommand()).toEqual({ type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" });

    const dependencies = {
      createId: (() => { let index = 0; return () => `entry-event-${++index}`; })(),
      now: () => "2040-01-01T00:00:00.000Z",
    };
    const manual = startJourneySession("session-manual", dependencies);
    const aiDependencies = {
      createId: (() => { let index = 0; return () => `entry-event-${++index}`; })(),
      now: () => "2040-01-01T00:00:00.000Z",
    };
    const ai = startJourneySession("session-manual", aiDependencies, decision.prefill);
    expect(ai).toEqual(manual);
  });

  it.each([
    ["explore", "/explore"],
    ["research", "/explore/missions"],
    ["cargo", "/services/logistics"],
    ["habitat", "/services/habitat"],
    ["professional", "/network/infrastructure"],
    ["archive", "/explore/archive"],
    ["missions", "/explore/missions"],
  ] as const)("keeps %s as a static browsing recommendation", (intent, href) => {
    expect(adaptIntentToEntry(intent)).toEqual({ kind: "browse", intent, href });
  });

  it("degrades unknown input to neutral browsing choices", () => {
    expect(adaptIntentToEntry("unknown")).toEqual({ kind: "neutral", intent: "unknown", href: "/explore" });
  });

  it("emits only allow-listed IDs and rejects partial or unknown Journey query state", () => {
    const decision = adaptIntentToEntry("travel");
    const href = buildIntentEntryHref(decision, "zh");
    const url = new URL(href, "https://auren.local");
    expect([...url.searchParams.keys()].sort()).toEqual(["intent", "lang", "scenario", "template"]);
    expect(decodeJourneyEntryPrefill(url.searchParams)).toEqual(DEFAULT_JOURNEY_PREFILL);
    expect(decodeJourneyEntryPrefill(new URLSearchParams("scenario=first-lunar-visit"))).toBeNull();
    expect(decodeJourneyEntryPrefill(new URLSearchParams("scenario=other&template=first-lunar-visit"))).toBeNull();
  });

  it("never accepts raw input as adapter data", () => {
    const decisions = (["travel", "explore", "research", "cargo", "habitat", "professional", "archive", "missions", "unknown"] as Intent[])
      .map(adaptIntentToEntry);
    const serialized = JSON.stringify(decisions);
    expect(serialized).not.toContain("private-test-phrase");
    expect(Object.keys(DEFAULT_JOURNEY_PREFILL).sort()).toEqual(["scenarioId", "templateId"]);
  });

  it("never emits route pseudo-state or raw text for any intent URL", () => {
    const decisions = (["travel", "explore", "research", "cargo", "habitat", "professional", "archive", "missions", "unknown"] as Intent[])
      .map(adaptIntentToEntry);
    for (const decision of decisions) {
      const href = buildIntentEntryHref(decision, "en");
      const url = new URL(href, "https://auren.local");
      expect(url.searchParams.has("route")).toBe(false);
      expect(url.href).not.toContain("private-test-phrase");
      expect([...url.searchParams.keys()].every((key) => ["lang", "intent", "scenario", "template"].includes(key))).toBe(true);
    }
  });
});
