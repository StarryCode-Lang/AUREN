"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  createBrowserJourneyStorageAdapter,
  createJourneyStore,
  type JourneyStore,
  type JourneyStoreSnapshot,
} from "@/lib/journey/storage";
import { useJourneyStore } from "@/lib/journey/use-journey-store";

type JourneyContextValue = Readonly<{
  store: JourneyStore;
  snapshot: JourneyStoreSnapshot;
}>;

const JourneyContext = createContext<JourneyContextValue | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => createJourneyStore(
    createBrowserJourneyStorageAdapter(),
    { now: () => new Date().toISOString() },
  ));
  const snapshot = useJourneyStore(store);

  return (
    <JourneyContext.Provider value={{ store, snapshot }}>
      {children}
    </JourneyContext.Provider>
  );
}

export function useJourneyContext(): JourneyContextValue {
  const value = useContext(JourneyContext);
  if (!value) throw new Error("useJourneyContext must be used within JourneyProvider");
  return value;
}
