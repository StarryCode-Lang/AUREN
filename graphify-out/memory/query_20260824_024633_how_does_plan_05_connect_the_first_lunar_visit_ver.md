---
type: "query"
date: "2026-08-24T02:46:33.833888+00:00"
question: "How does PLAN 05 connect the First Lunar Visit vertical slice without bypassing deterministic state?"
contributor: "graphify"
outcome: "useful"
source_nodes: ["First Lunar Visit Vertical Slice", "dispatchJourneyCommand", "JourneyStore", "Journey Brief"]
---

# Q: How does PLAN 05 connect the First Lunar Visit vertical slice without bypassing deterministic state?

## Answer

PLAN 05 routes every user action through startJourneySession or dispatchJourneyCommand, persists only validated reducer output, recomposes rich display data from allow-listed parameters, and represents return-to-modify as RETURNED_TO_CONFIGURATION so stale confirmations, plans, results, and stages are invalidated before a new plan. Browser evidence covers four viewport/language/theme/motion paths, reload, minimal/guided differences, completion, and modification.

## Outcome

- Signal: useful

## Source Nodes

- First Lunar Visit Vertical Slice
- dispatchJourneyCommand
- JourneyStore
- Journey Brief