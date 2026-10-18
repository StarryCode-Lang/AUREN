---
type: "query"
date: "2026-08-24T02:25:56.177448+00:00"
question: "How does PLAN 04 preserve deterministic Journey continuity and reject unsafe local data?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["JourneyStore,decodeJourneySession,Versioned Local Continuity"]
---

# Q: How does PLAN 04 preserve deterministic Journey continuity and reject unsafe local data?

## Answer

PLAN 04 persists only the formal JourneySessionV1 allow-list in a versioned local envelope, restores state only after strict runtime decoding and reducer event replay equality, migrates only validated v0 data, preserves corrupt or future-version raw values until explicit reset, and exposes browser state through a thin subscription rather than Context truth. Unit and static-browser checks prove reload recovery, preference isolation, export/delete boundaries, storage failures, and corrupt-data preservation.

## Outcome

- Signal: useful

## Source Nodes

- JourneyStore,decodeJourneySession,Versioned Local Continuity