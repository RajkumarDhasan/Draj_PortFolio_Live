---
title: "User Journey Maps"
group: "Architecture and interaction"
order: 1
---

These are prototype-observed stages, not research-backed emotional maps.

| Journey | Current Figma stages | Friction or uncertainty |
| --- | --- | --- |
| Discover/research | Home or Markets → stock card → detail → explanation | Search cannot accept a query; chart period does not change |
| Watch | Detail bookmark → Watchlist → removed state | Persistence and undo unverified |
| Buy | Detail → amount → review → submitted/pending → Activity | Input validation, live pricing, execution and retry unknown |
| Portfolio monitor | Home → Portfolio → holding/performance/activity | Chart period static; long content requires scroll validation |
| Compare | No primary path | Scope and interaction unresolved |
| Sell | No primary path | Scope and interaction unresolved |

After research, add each stage's user goal, touchpoint, evidence of emotion or confusion, failure path and opportunity. Do not invent emotions from the screen layout.

## Proposed journeys — 28 November review draft

These refinements use confirmed intent and observed patterns; emotions and success rates remain unmeasured.

| Journey / goal | Proposed stages | Failure / alternative / recovery | Decision gate |
| --- | --- | --- | --- |
| Discover the correct security | Markets → venue/search → identified result → shared detail | No match → edit/filter reset; unavailable → retry retained query | Catalogue and bilingual aliases |
| Understand performance | Detail → quote/status → range → selected point/summary → metric explanation | Missing range or stale series explained; other research remains available | Historical feed and calculation basis |
| Compare alternatives | Detail A → choose B → common-period table → optional return chart | Incompatible basis/missing metric; replace B or exit to A | Launch inclusion and data comparability |
| Monitor saved interest | Search/detail → save feedback → Watchlist → detail | Failed persistence, removal + undo, empty recovery | Account/persistence model |
| Monitor owned assets | Home → Portfolio → holding → performance/activity → detail | Partial valuation is not no holdings; show known position and unknown price | Positions, cost basis, cash-flow methodology |
| Buy / sell safely | Instrument/holding → validated entry → review → submit → reconcile status → Activity | Funds/holding limits, changed quote, expiry, uncertain submit, partial/cancel | Provisional: broker and trading mode |

At each entry, preserve language and instrument identity; Back returns to the previous query/period/context. Full screen contracts and exits are in [27](/trading/research/ux-architecture-proposal/). No application journey is claimed operational.
