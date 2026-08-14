---
type: "query"
date: "2026-08-14T01:53:52.619371+00:00"
question: "How is PLAN 02 deterministic Journey state implemented and handed to Batch 03?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["PLAN-02-JOURNEY-ENGINE.md", "JOURNEY_STAGES"]
---

# Q: How is PLAN 02 deterministic Journey state implemented and handed to Batch 03?

## Answer

JourneySessionV1, command/event contracts and injected factories live under src/lib/journey. reduceJourneyEvent is the only state transition entry, validates canonical scenario/service/route/stage IDs, explicit status and five-stage graphs, typed failures, replay idempotency, and completion reopen. Batch 03 must create JourneyPlanReference values and attach them through PLAN_ATTACHED rather than mutate sessions.

## Outcome

- Signal: useful

## Source Nodes

- PLAN-02-JOURNEY-ENGINE.md
- JOURNEY_STAGES