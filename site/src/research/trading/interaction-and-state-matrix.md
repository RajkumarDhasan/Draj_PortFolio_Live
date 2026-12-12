---
title: "Interaction and State Matrix"
group: "Architecture and interaction"
order: 8
---

Evidence is from Figma prototype reactions only. The 31 primary frames contain 163 reactions; inspected destinations resolve to nodes. A linked transition is not proof of state persistence or backend behavior.

| Task/control | Prototype status | Missing verification |
| --- | --- | --- |
| Bottom navigation | Linked across primary destinations | App navigation/back stack |
| ENBD and Apple buy paths | Detail → amount → review → pending → Activity | Input editing, validation, execution, duplicate prevention |
| Watchlist add/remove | Linked representations | Persistent saved state, undo, failure |
| Search field | Routes to Discover | Typed query, results, no-results behavior |
| Chart period selector | Visible 1D–5Y | No period reactions or chart/data changes found |
| Profile rows | One settings row routes to sign-in | Most visible destinations absent |
| Funding | Add money → review → requested | Transfer integration and status reconciliation |
| Insufficient balance | Specimen and recovery frame | Runtime trigger and recalculation |
| Failed order | Specimen and recovery frame | Failure reason, funds release, safe retry |
| Market closed/offline/partial data | State specimens | Runtime triggers and recovery |
| Session expiration/partial fill | No specific frame found | RSD scope and state design |
| ADX/DFM holiday or session transition | Static market-closed specimen only | Official exchange status and venue-specific trigger |
| Stale quote/API timeout | Partial-data and offline specimens | Timestamp threshold, quote freeze and safe order behavior |
| Duplicate order attempt | No specific frame found | Idempotency and uncertain-response recovery |
