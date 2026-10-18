---
type: "query"
date: "2026-08-24T03:09:29.007660+00:00"
question: "How does PLAN 07 unify AIRouter and manual Journey entry while preserving privacy and conceptual context?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["AIRouter", "intent-adapter", "JourneyContextCard", "RouteGuide", "journey", "network", "service-detail"]
---

# Q: How does PLAN 07 unify AIRouter and manual Journey entry while preserving privacy and conceptual context?

## Answer

AIRouter deterministically maps travel to allow-listed First Lunar Visit IDs and static intents to existing routes, discards raw text immediately, and removes route pseudo-state. Both travel and manual starts call startJourneySession. JourneyContextCard recomposes an attached plan for read-only Network and Service handover projection, and RouteGuide hides during active business progress. Unit and browser tests prove parity, explicit start/confirmation, URL/history/storage/export/log privacy, cargo browsing, context round trips, and no empty dashboard.

## Outcome

- Signal: useful

## Source Nodes

- AIRouter
- intent-adapter
- JourneyContextCard
- RouteGuide
- journey
- network
- service-detail