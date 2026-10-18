import {
  JOURNEY_STORE_SCHEMA_VERSION,
  decodeJourneySession,
  decodeJourneyStoreEnvelope,
  parseJourneyStoreJson,
  type JourneyDecodeResult,
  type JourneySerializationError,
  type JourneyStoreEnvelopeV1,
} from "@/lib/journey/serialization";

export type JourneyStoreDecodeFailure = Readonly<{
  ok: false;
  reason: "invalid" | "future-version";
  error: JourneySerializationError;
  rawPreserved: true;
}>;

export type JourneyStoreDecodeResult =
  | Readonly<{
    ok: true;
    envelope: JourneyStoreEnvelopeV1;
    migratedFrom: 0 | null;
  }>
  | JourneyStoreDecodeFailure;

function failure(
  reason: JourneyStoreDecodeFailure["reason"],
  error: JourneySerializationError,
): JourneyStoreDecodeFailure {
  return { ok: false, reason, error, rawPreserved: true };
}

function invalidShape(path: string, message: string): JourneySerializationError {
  return { code: "INVALID_SHAPE", path, message };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasExactKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return Object.keys(value).length === keys.length
    && keys.every((key) => Object.prototype.hasOwnProperty.call(value, key));
}

function isTimestamp(value: unknown): value is string {
  return typeof value === "string"
    && value.length > 0
    && value.length <= 64
    && Number.isFinite(Date.parse(value));
}

/**
 * v0 was an intentionally narrow pre-release fixture shape with one session.
 * Migration validates that session through the current replay boundary before
 * it may enter the v1 multi-session envelope.
 */
function migrateV0(value: Record<string, unknown>): JourneyDecodeResult<JourneyStoreEnvelopeV1> {
  if (!hasExactKeys(value, ["schemaVersion", "session", "updatedAt"])) {
    return { ok: false, error: invalidShape("store", "Legacy v0 store has unknown or missing fields.") };
  }
  if (!isTimestamp(value.updatedAt)) {
    return {
      ok: false,
      error: { code: "INVALID_TIMESTAMP", path: "store.updatedAt", message: "Legacy updatedAt is invalid." },
    };
  }
  if (value.session === null) {
    return {
      ok: true,
      value: {
        schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
        sessions: [],
        activeSessionId: null,
        updatedAt: value.updatedAt,
      },
    };
  }
  const session = decodeJourneySession(value.session, "store.session");
  if (!session.ok) return session;
  return {
    ok: true,
    value: {
      schemaVersion: JOURNEY_STORE_SCHEMA_VERSION,
      sessions: [session.value],
      activeSessionId: session.value.sessionId,
      updatedAt: value.updatedAt,
    },
  };
}

export function decodeStoredJourneyEnvelope(raw: string): JourneyStoreDecodeResult {
  const parsed = parseJourneyStoreJson(raw);
  if (!parsed.ok) return failure("invalid", parsed.error);
  if (!isRecord(parsed.value)) {
    return failure("invalid", invalidShape("store", "Stored Journey data must be an object."));
  }

  const version = parsed.value.schemaVersion;
  if (typeof version !== "number" || !Number.isInteger(version) || version < 0) {
    return failure("invalid", invalidShape("store.schemaVersion", "Store schemaVersion is missing or invalid."));
  }
  if (version > JOURNEY_STORE_SCHEMA_VERSION) {
    return failure("future-version", {
      code: "INVALID_SHAPE",
      path: "store.schemaVersion",
      message: "Stored Journey data uses a newer unsupported schema.",
    });
  }
  if (version === 0) {
    const migrated = migrateV0(parsed.value);
    return migrated.ok
      ? { ok: true, envelope: migrated.value, migratedFrom: 0 }
      : failure("invalid", migrated.error);
  }

  const decoded = decodeJourneyStoreEnvelope(parsed.value);
  return decoded.ok
    ? { ok: true, envelope: decoded.value, migratedFrom: null }
    : failure("invalid", decoded.error);
}
