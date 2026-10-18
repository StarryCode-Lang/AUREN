import type { JourneySessionV1 } from "@/lib/journey/model";
import { decodeStoredJourneyEnvelope } from "@/lib/journey/migrations";
import {
  JOURNEY_STORE_KEY,
  JOURNEY_STORE_MAX_SESSIONS,
  JOURNEY_STORE_SCHEMA_VERSION,
  createEmptyJourneyStoreEnvelope,
  normalizeJourneySession,
  serializeJourneyStoreEnvelope,
  type JourneySerializationError,
  type JourneyStoreEnvelopeV1,
} from "@/lib/journey/serialization";

export interface JourneyStoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export type JourneyStoreDependencies = Readonly<{
  now: () => string;
}>;

export const JOURNEY_STORE_ERROR_CODES = [
  "NOT_READY",
  "STORAGE_UNAVAILABLE",
  "INVALID_SESSION",
  "SESSION_NOT_FOUND",
  "SESSION_LIMIT_REACHED",
  "SERIALIZATION_FAILED",
  "WRITE_FAILED",
] as const;
export type JourneyStoreErrorCode = (typeof JOURNEY_STORE_ERROR_CODES)[number];

export type JourneyStoreError = Readonly<{
  code: JourneyStoreErrorCode;
  message: string;
  serializationError?: JourneySerializationError;
}>;

export type JourneyStoreSnapshot =
  | Readonly<{ status: "loading"; envelope: null; error: null; migratedFrom: null }>
  | Readonly<{ status: "ready"; envelope: JourneyStoreEnvelopeV1; error: null; migratedFrom: 0 | null }>
  | Readonly<{ status: "unavailable"; envelope: null; error: JourneyStoreError; migratedFrom: null }>
  | Readonly<{
    status: "corrupt";
    envelope: null;
    error: JourneyStoreError & { serializationError: JourneySerializationError };
    migratedFrom: null;
    rawPreserved: true;
  }>;

export type JourneyStoreActionResult<T = void> =
  | Readonly<{ ok: true; value: T }>
  | Readonly<{ ok: false; error: JourneyStoreError }>;

export type JourneyExport = Readonly<{
  filename: string;
  mediaType: "application/json";
  content: string;
}>;

const LOADING_SNAPSHOT: JourneyStoreSnapshot = {
  status: "loading",
  envelope: null,
  error: null,
  migratedFrom: null,
};

function actionFailure<T = never>(error: JourneyStoreError): JourneyStoreActionResult<T> {
  return { ok: false, error };
}

function isTimestamp(value: string): boolean {
  return value.length > 0 && value.length <= 64 && Number.isFinite(Date.parse(value));
}

function storageError(code: JourneyStoreErrorCode, message: string): JourneyStoreError {
  return { code, message };
}

export class MemoryJourneyStorageAdapter implements JourneyStoragePort {
  private readonly values = new Map<string, string>();

  constructor(seed: Readonly<Record<string, string>> = {}) {
    for (const [key, value] of Object.entries(seed)) this.values.set(key, value);
  }

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }

  snapshot(): Readonly<Record<string, string>> {
    return Object.fromEntries(this.values);
  }
}

export function createBrowserJourneyStorageAdapter(
  resolveStorage: () => Storage = () => window.localStorage,
): JourneyStoragePort {
  return {
    getItem: (key) => resolveStorage().getItem(key),
    setItem: (key, value) => resolveStorage().setItem(key, value),
    removeItem: (key) => resolveStorage().removeItem(key),
  };
}

export class JourneyStore {
  private snapshot: JourneyStoreSnapshot = LOADING_SNAPSHOT;
  private readonly listeners = new Set<() => void>();

  constructor(
    private readonly storage: JourneyStoragePort,
    private readonly dependencies: JourneyStoreDependencies,
  ) {}

  getSnapshot = (): JourneyStoreSnapshot => this.snapshot;

  getServerSnapshot = (): JourneyStoreSnapshot => LOADING_SNAPSHOT;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private publish(snapshot: JourneyStoreSnapshot): void {
    this.snapshot = snapshot;
    for (const listener of this.listeners) listener();
  }

  private currentTime(): JourneyStoreActionResult<string> {
    const value = this.dependencies.now();
    return isTimestamp(value)
      ? { ok: true, value }
      : actionFailure(storageError("SERIALIZATION_FAILED", "Storage boundary produced an invalid timestamp."));
  }

  private readyEnvelope(): JourneyStoreActionResult<JourneyStoreEnvelopeV1> {
    if (this.snapshot.status !== "ready") {
      return actionFailure(storageError("NOT_READY", "Journey store is not ready for this operation."));
    }
    return { ok: true, value: this.snapshot.envelope };
  }

  private persist(envelope: JourneyStoreEnvelopeV1, migratedFrom: 0 | null = null): JourneyStoreActionResult<JourneyStoreEnvelopeV1> {
    const serialized = serializeJourneyStoreEnvelope(envelope);
    if (!serialized.ok) {
      return actionFailure({
        code: "SERIALIZATION_FAILED",
        message: serialized.error.message,
        serializationError: serialized.error,
      });
    }
    try {
      this.storage.setItem(JOURNEY_STORE_KEY, serialized.value);
    } catch {
      return actionFailure(storageError("WRITE_FAILED", "Local Journey data could not be written."));
    }
    this.publish({ status: "ready", envelope, error: null, migratedFrom });
    return { ok: true, value: envelope };
  }

  hydrate = (): JourneyStoreSnapshot => {
    let raw: string | null;
    try {
      raw = this.storage.getItem(JOURNEY_STORE_KEY);
    } catch {
      const error = storageError("STORAGE_UNAVAILABLE", "Local Journey storage is unavailable.");
      const snapshot: JourneyStoreSnapshot = {
        status: "unavailable",
        envelope: null,
        error,
        migratedFrom: null,
      };
      this.publish(snapshot);
      return snapshot;
    }

    if (raw === null) {
      const timestamp = this.currentTime();
      if (!timestamp.ok) {
        const snapshot: JourneyStoreSnapshot = {
          status: "unavailable",
          envelope: null,
          error: timestamp.error,
          migratedFrom: null,
        };
        this.publish(snapshot);
        return snapshot;
      }
      const snapshot: JourneyStoreSnapshot = {
        status: "ready",
        envelope: createEmptyJourneyStoreEnvelope(timestamp.value),
        error: null,
        migratedFrom: null,
      };
      this.publish(snapshot);
      return snapshot;
    }

    const decoded = decodeStoredJourneyEnvelope(raw);
    if (!decoded.ok) {
      const snapshot: JourneyStoreSnapshot = {
        status: "corrupt",
        envelope: null,
        error: {
          code: "SERIALIZATION_FAILED",
          message: decoded.error.message,
          serializationError: decoded.error,
        },
        migratedFrom: null,
        rawPreserved: true,
      };
      this.publish(snapshot);
      return snapshot;
    }

    if (decoded.migratedFrom === 0) {
      const persisted = this.persist(decoded.envelope, 0);
      if (!persisted.ok) {
        const snapshot: JourneyStoreSnapshot = {
          status: "unavailable",
          envelope: null,
          error: persisted.error,
          migratedFrom: null,
        };
        this.publish(snapshot);
        return snapshot;
      }
      return this.snapshot;
    }

    const snapshot: JourneyStoreSnapshot = {
      status: "ready",
      envelope: decoded.envelope,
      error: null,
      migratedFrom: null,
    };
    this.publish(snapshot);
    return snapshot;
  };

  loadSession(sessionId: string): JourneyStoreActionResult<JourneySessionV1 | null> {
    const ready = this.readyEnvelope();
    if (!ready.ok) return ready;
    return {
      ok: true,
      value: ready.value.sessions.find((session) => session.sessionId === sessionId) ?? null,
    };
  }

  listSessions(): JourneyStoreActionResult<readonly JourneySessionV1[]> {
    const ready = this.readyEnvelope();
    return ready.ok ? { ok: true, value: ready.value.sessions } : ready;
  }

  saveSession(session: JourneySessionV1, options: Readonly<{ makeActive?: boolean }> = {}): JourneyStoreActionResult<JourneySessionV1> {
    const ready = this.readyEnvelope();
    if (!ready.ok) return ready;
    const normalized = normalizeJourneySession(session);
    if (!normalized.ok) {
      return actionFailure({
        code: "INVALID_SESSION",
        message: normalized.error.message,
        serializationError: normalized.error,
      });
    }
    const existingIndex = ready.value.sessions.findIndex((candidate) => candidate.sessionId === normalized.value.sessionId);
    if (existingIndex === -1 && ready.value.sessions.length >= JOURNEY_STORE_MAX_SESSIONS) {
      return actionFailure(storageError("SESSION_LIMIT_REACHED", "The local Journey session limit was reached."));
    }
    const sessions = [...ready.value.sessions];
    if (existingIndex === -1) sessions.push(normalized.value);
    else sessions[existingIndex] = normalized.value;
    const timestamp = this.currentTime();
    if (!timestamp.ok) return timestamp;
    const envelope: JourneyStoreEnvelopeV1 = {
      schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
      sessions,
      activeSessionId: options.makeActive === false
        ? ready.value.activeSessionId
        : normalized.value.sessionId,
      updatedAt: timestamp.value,
    };
    const persisted = this.persist(envelope);
    return persisted.ok ? { ok: true, value: normalized.value } : persisted;
  }

  setActiveSession(sessionId: string | null): JourneyStoreActionResult<void> {
    const ready = this.readyEnvelope();
    if (!ready.ok) return ready;
    if (sessionId !== null && !ready.value.sessions.some((session) => session.sessionId === sessionId)) {
      return actionFailure(storageError("SESSION_NOT_FOUND", "The requested Journey session does not exist."));
    }
    const timestamp = this.currentTime();
    if (!timestamp.ok) return timestamp;
    const persisted = this.persist({
      ...ready.value,
      activeSessionId: sessionId,
      updatedAt: timestamp.value,
    });
    return persisted.ok ? { ok: true, value: undefined } : persisted;
  }

  deleteSession(sessionId: string): JourneyStoreActionResult<void> {
    const ready = this.readyEnvelope();
    if (!ready.ok) return ready;
    if (!ready.value.sessions.some((session) => session.sessionId === sessionId)) {
      return actionFailure(storageError("SESSION_NOT_FOUND", "The requested Journey session does not exist."));
    }
    const timestamp = this.currentTime();
    if (!timestamp.ok) return timestamp;
    const sessions = ready.value.sessions.filter((session) => session.sessionId !== sessionId);
    const persisted = this.persist({
      schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
      sessions,
      activeSessionId: ready.value.activeSessionId === sessionId ? null : ready.value.activeSessionId,
      updatedAt: timestamp.value,
    });
    return persisted.ok ? { ok: true, value: undefined } : persisted;
  }

  clear(): JourneyStoreActionResult<void> {
    const timestamp = this.currentTime();
    if (!timestamp.ok) return timestamp;
    try {
      this.storage.removeItem(JOURNEY_STORE_KEY);
    } catch {
      return actionFailure(storageError("WRITE_FAILED", "Local Journey data could not be cleared."));
    }
    this.publish({
      status: "ready",
      envelope: createEmptyJourneyStoreEnvelope(timestamp.value),
      error: null,
      migratedFrom: null,
    });
    return { ok: true, value: undefined };
  }

  reset = (): JourneyStoreActionResult<void> => this.clear();

  exportData(): JourneyStoreActionResult<JourneyExport> {
    const ready = this.readyEnvelope();
    if (!ready.ok) return ready;
    const timestamp = this.currentTime();
    if (!timestamp.ok) return timestamp;
    const serialized = serializeJourneyStoreEnvelope(ready.value);
    if (!serialized.ok) {
      return actionFailure({
        code: "SERIALIZATION_FAILED",
        message: serialized.error.message,
        serializationError: serialized.error,
      });
    }
    const payload = {
      kind: "AUREN JOURNEY EXPORT",
      boundary: "SIMULATED",
      storageScope: "LOCAL DEVICE DATA",
      schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
      exportedAt: timestamp.value,
      store: JSON.parse(serialized.value) as unknown,
    };
    const day = timestamp.value.slice(0, 10).replace(/-/g, "");
    return {
      ok: true,
      value: {
        filename: `auren-simulated-local-device-data-${day}.json`,
        mediaType: "application/json",
        content: JSON.stringify(payload, null, 2),
      },
    };
  }
}

export function createJourneyStore(
  storage: JourneyStoragePort,
  dependencies: JourneyStoreDependencies,
): JourneyStore {
  return new JourneyStore(storage, dependencies);
}
