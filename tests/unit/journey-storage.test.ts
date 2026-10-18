import { describe, expect, it } from "vitest";

import {
  JOURNEY_STORE_KEY,
  JOURNEY_STORE_MAX_RAW_BYTES,
  JOURNEY_STORE_MAX_SESSIONS,
  MemoryJourneyStorageAdapter,
  composeJourneyPlan,
  createJourneyStore,
  dispatchJourneyCommand,
  projectJourneySession,
  serializeJourneyStoreEnvelope,
  type JourneyCommand,
  type JourneyEventDependencies,
  type JourneySessionV1,
  type JourneyStoragePort,
} from "@/lib/journey";
import { MINIMAL_HANDOFF_PARAMETERS } from "../fixtures/journey-profiles";

const STORE_TIME = "2040-04-30T12:00:00.000Z";

function eventDependencies(prefix = "storage-event"): JourneyEventDependencies {
  let sequence = 0;
  return {
    createId: () => `${prefix}-${String(++sequence).padStart(2, "0")}`,
    now: () => `2040-04-${String(sequence).padStart(2, "0")}T00:00:00.000Z`,
  };
}

function apply(
  session: JourneySessionV1 | null,
  command: JourneyCommand,
  dependencies: JourneyEventDependencies,
): JourneySessionV1 {
  const result = dispatchJourneyCommand(session, command, dependencies);
  expect(result).toMatchObject({ ok: true });
  if (!result.ok) throw new Error(result.error.message);
  return result.session;
}

function plannedSession(sessionId = "session-storage-demo"): JourneySessionV1 {
  const composition = composeJourneyPlan(MINIMAL_HANDOFF_PARAMETERS);
  if (!composition.ok) throw new Error(composition.error.message);
  const dependencies = eventDependencies(sessionId);
  let session: JourneySessionV1 | null = null;
  session = apply(session, { type: "CREATE_SESSION", sessionId }, dependencies);
  session = apply(session, { type: "SELECT_SCENARIO", scenarioId: "first-lunar-visit" }, dependencies);
  session = apply(session, { type: "UPDATE_PARAMETERS", parameters: MINIMAL_HANDOFF_PARAMETERS }, dependencies);
  session = apply(session, { type: "CONFIRM_BOUNDARY" }, dependencies);
  session = apply(session, { type: "ATTACH_PLAN", plan: composition.plan }, dependencies);
  return session;
}

function store(adapter: JourneyStoragePort, timestamp = STORE_TIME) {
  return createJourneyStore(adapter, { now: () => timestamp });
}

function storedEnvelope(session: JourneySessionV1): string {
  const result = serializeJourneyStoreEnvelope({
    schemaVersion: 1,
    sessions: [session],
    activeSessionId: session.sessionId,
    updatedAt: STORE_TIME,
  });
  if (!result.ok) throw new Error(result.error.message);
  return result.value;
}

describe("versioned local Journey continuity", () => {
  it("restores the same deterministic session through a new store instance", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const firstStore = store(adapter);
    expect(firstStore.hydrate().status).toBe("ready");
    const original = plannedSession();
    expect(firstStore.saveSession(original)).toMatchObject({ ok: true });

    const reloadedStore = store(adapter, "2040-05-01T00:00:00.000Z");
    const restored = reloadedStore.hydrate();
    expect(restored).toMatchObject({
      status: "ready",
      envelope: { activeSessionId: original.sessionId },
    });
    const loaded = reloadedStore.loadSession(original.sessionId);
    expect(loaded).toMatchObject({ ok: true });
    if (!loaded.ok || !loaded.value) throw new Error("Expected restored session");
    expect(projectJourneySession(loaded.value)).toEqual(projectJourneySession(original));
  });

  it("migrates the validated single-session v0 fixture predictably", () => {
    const session = plannedSession("session-legacy");
    const adapter = new MemoryJourneyStorageAdapter({
      [JOURNEY_STORE_KEY]: JSON.stringify({
        schemaVersion: 0,
        session: projectJourneySession(session),
        updatedAt: "2040-04-01T00:00:00.000Z",
      }),
    });
    const migrated = store(adapter).hydrate();
    expect(migrated).toMatchObject({
      status: "ready",
      migratedFrom: 0,
      envelope: {
        schemaVersion: 1,
        activeSessionId: "session-legacy",
        sessions: [{ sessionId: "session-legacy", status: "planned" }],
      },
    });
    expect(JSON.parse(adapter.getItem(JOURNEY_STORE_KEY)!)).toMatchObject({ schemaVersion: 1 });
  });

  it("preserves future-version data unchanged and exposes a reset path", () => {
    const raw = JSON.stringify({ schemaVersion: 2, sessions: [] });
    const adapter = new MemoryJourneyStorageAdapter({ [JOURNEY_STORE_KEY]: raw });
    const journeyStore = store(adapter);
    expect(journeyStore.hydrate()).toMatchObject({
      status: "corrupt",
      rawPreserved: true,
      error: { serializationError: { path: "store.schemaVersion" } },
    });
    expect(adapter.getItem(JOURNEY_STORE_KEY)).toBe(raw);
    expect(journeyStore.reset()).toEqual({ ok: true, value: undefined });
    expect(adapter.getItem(JOURNEY_STORE_KEY)).toBeNull();
    expect(journeyStore.getSnapshot()).toMatchObject({ status: "ready", envelope: { sessions: [] } });
  });

  it.each([
    ["damaged JSON", "{"],
    ["missing fields", JSON.stringify({ schemaVersion: 1, sessions: [] })],
    ["unknown session ID field", (() => {
      const value = JSON.parse(storedEnvelope(plannedSession())) as { sessions: Array<Record<string, unknown>> };
      value.sessions[0].displayName = "private-name";
      return JSON.stringify(value);
    })()],
    ["unknown canonical ID", (() => {
      const value = JSON.parse(storedEnvelope(plannedSession())) as {
        sessions: Array<{ scenarioId: string }>;
      };
      value.sessions[0].scenarioId = "unknown-scenario";
      return JSON.stringify(value);
    })()],
    ["oversized raw record", `{"padding":"${"x".repeat(JOURNEY_STORE_MAX_RAW_BYTES)}"}`],
  ])("logically quarantines %s without overwriting the raw key", (_label, raw) => {
    const adapter = new MemoryJourneyStorageAdapter({ [JOURNEY_STORE_KEY]: raw });
    const snapshot = store(adapter).hydrate();
    expect(snapshot).toMatchObject({ status: "corrupt", rawPreserved: true });
    expect(adapter.getItem(JOURNEY_STORE_KEY)).toBe(raw);
  });

  it("rejects cyclic and non-serializable runtime input", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const journeyStore = store(adapter);
    journeyStore.hydrate();
    const unsafe = plannedSession() as JourneySessionV1 & Record<string, unknown>;
    unsafe.payment = 10n;
    unsafe.self = unsafe;

    expect(journeyStore.saveSession(unsafe)).toMatchObject({
      ok: false,
      error: { code: "INVALID_SESSION", serializationError: { code: "INVALID_SHAPE" } },
    });
    expect(adapter.getItem(JOURNEY_STORE_KEY)).toBeNull();
  });

  it("strips unknown free text and sensitive fields at the write allow-list", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const journeyStore = store(adapter);
    journeyStore.hydrate();
    const input = plannedSession() as JourneySessionV1 & Record<string, unknown>;
    input.aiRawInput = "secret prompt";
    input.displayName = "private name";
    input.health = "private health";
    input.payment = "private payment";
    expect(journeyStore.saveSession(input)).toMatchObject({ ok: true });
    const raw = adapter.getItem(JOURNEY_STORE_KEY)!;
    expect(raw).not.toMatch(/secret prompt|private name|private health|private payment|aiRawInput|displayName/i);
  });

  it("rejects state that does not match deterministic event replay", () => {
    const session = plannedSession();
    const tampered = { ...session, status: "completed" as const };
    const adapter = new MemoryJourneyStorageAdapter();
    const journeyStore = store(adapter);
    journeyStore.hydrate();
    expect(journeyStore.saveSession(tampered)).toMatchObject({
      ok: false,
      error: { serializationError: { code: "REPLAY_MISMATCH" } },
    });
  });

  it("enforces the bounded session collection", () => {
    const sessions = Array.from({ length: JOURNEY_STORE_MAX_SESSIONS }, (_, index) =>
      plannedSession(`session-limit-${String(index).padStart(2, "0")}`));
    const serialized = serializeJourneyStoreEnvelope({
      schemaVersion: 1,
      sessions,
      activeSessionId: sessions[0].sessionId,
      updatedAt: STORE_TIME,
    });
    if (!serialized.ok) throw new Error(serialized.error.message);
    const adapter = new MemoryJourneyStorageAdapter({ [JOURNEY_STORE_KEY]: serialized.value });
    const journeyStore = store(adapter);
    journeyStore.hydrate();
    expect(journeyStore.saveSession(plannedSession("session-over-limit"))).toMatchObject({
      ok: false,
      error: { code: "SESSION_LIMIT_REACHED" },
    });
  });
});

describe("local operations and privacy boundary", () => {
  it("lists, loads, selects, deletes one session, and clears the underlying key", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const journeyStore = store(adapter);
    journeyStore.hydrate();
    const first = plannedSession("session-first");
    const second = plannedSession("session-second");
    expect(journeyStore.saveSession(first)).toMatchObject({ ok: true });
    expect(journeyStore.saveSession(second)).toMatchObject({ ok: true });
    expect(journeyStore.listSessions()).toMatchObject({ ok: true, value: [{ sessionId: "session-first" }, { sessionId: "session-second" }] });
    expect(journeyStore.setActiveSession("session-first")).toEqual({ ok: true, value: undefined });
    expect(journeyStore.deleteSession("session-first")).toEqual({ ok: true, value: undefined });
    expect(journeyStore.loadSession("session-first")).toEqual({ ok: true, value: null });
    expect(journeyStore.loadSession("session-second")).toMatchObject({ ok: true, value: { sessionId: "session-second" } });
    expect(journeyStore.clear()).toEqual({ ok: true, value: undefined });
    expect(adapter.getItem(JOURNEY_STORE_KEY)).toBeNull();
    expect(store(adapter).hydrate()).toMatchObject({ status: "ready", envelope: { sessions: [], activeSessionId: null } });
  });

  it("exports only the allow-listed simulated local-device envelope", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const journeyStore = store(adapter);
    journeyStore.hydrate();
    journeyStore.saveSession(plannedSession());
    const exported = journeyStore.exportData();
    expect(exported).toMatchObject({
      ok: true,
      value: {
        filename: "auren-simulated-local-device-data-20400430.json",
        mediaType: "application/json",
      },
    });
    if (!exported.ok) throw new Error(exported.error.message);
    expect(JSON.parse(exported.value.content)).toMatchObject({
      kind: "AUREN JOURNEY EXPORT",
      boundary: "SIMULATED",
      storageScope: "LOCAL DEVICE DATA",
      schemaVersion: 1,
      store: { activeSessionId: "session-storage-demo", sessions: [{ status: "planned" }] },
    });
    expect(exported.value.content).not.toMatch(/prompt|displayName|health|payment|passport|email/i);
  });

  it("keeps language, theme, and URL-like preferences isolated from Journey state", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const firstStore = store(adapter);
    firstStore.hydrate();
    const session = plannedSession();
    firstStore.saveSession(session);
    adapter.setItem("auren-lang", "zh");
    adapter.setItem("auren-theme", "night");
    adapter.setItem("url-query", "?lang=zh-CN&intent=travel&scenario=first-lunar-visit");

    const restored = store(adapter).hydrate();
    expect(restored).toMatchObject({
      status: "ready",
      envelope: { activeSessionId: session.sessionId, sessions: [{ sessionId: session.sessionId }] },
    });
  });

  it("reports unavailable reads and quota-like write failures without claiming success", () => {
    const readFailure: JourneyStoragePort = {
      getItem: () => { throw new Error("disabled"); },
      setItem: () => {},
      removeItem: () => {},
    };
    expect(store(readFailure).hydrate()).toMatchObject({
      status: "unavailable",
      error: { code: "STORAGE_UNAVAILABLE" },
    });

    const writeFailure: JourneyStoragePort = {
      getItem: () => null,
      setItem: () => { throw new Error("quota"); },
      removeItem: () => {},
    };
    const writeStore = store(writeFailure);
    writeStore.hydrate();
    expect(writeStore.saveSession(plannedSession())).toMatchObject({
      ok: false,
      error: { code: "WRITE_FAILED" },
    });
    expect(writeStore.getSnapshot()).toMatchObject({ status: "ready", envelope: { sessions: [] } });
  });

  it("notifies thin client subscribers only when the store snapshot changes", () => {
    const adapter = new MemoryJourneyStorageAdapter();
    const journeyStore = store(adapter);
    const statuses: string[] = [];
    const unsubscribe = journeyStore.subscribe(() => statuses.push(journeyStore.getSnapshot().status));
    journeyStore.hydrate();
    journeyStore.saveSession(plannedSession());
    unsubscribe();
    journeyStore.clear();
    expect(statuses).toEqual(["ready", "ready"]);
  });
});
