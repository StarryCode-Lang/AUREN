"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { JourneyStore } from "@/lib/journey/storage";

/**
 * Thin React projection over the local store. The storage adapter remains the
 * source of truth across full-page navigation; this hook owns no business data.
 */
export function useJourneyStore(store: JourneyStore) {
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  useEffect(() => {
    if (store.getSnapshot().status === "loading") store.hydrate();
  }, [store]);

  return snapshot;
}
