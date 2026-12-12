---
title: "User Flow Diagrams"
group: "Architecture and interaction"
order: 2
---

The current Figma file has 163 linked reactions across primary frames, with no missing destinations in the inspection. The core illustrated order path is:

```mermaid
flowchart LR
  A[Stock detail] --> B[Invest amount]
  B --> C[Order review]
  C --> D[Order submitted: pending]
  D --> E[Activity]
```

Separate recovery frames exist for insufficient balance and failed order; isolated specimens exist for market closed, offline, partial data and loading. The available prototype does not show validated triggers for these states. Funding has Add money → Deposit review → Deposit requested. Session expiration, partial execution, duplicate submission and network uncertainty do not have complete flows in the primary inventory.

When the RSD and backend contract are available, add decisions and system responses for each failure. An order outcome must distinguish “submitted,” “executed,” “failed,” and “unknown after timeout.”

## Proposed flow extension — awaiting approval

[27-ux-architecture-proposal.md](/trading/research/ux-architecture-proposal/) now contains proposed Search and trading decision diagrams plus stock-research, watchlist, comparison and portfolio paths. Search success and no-results are separate branches. Trading distinguishes accepted/pending, executed, partial, rejected, cancellation request/result and uncertain submission. These diagrams are documentation-only hypotheses; no extra Figma reactions were created and the baseline 163 reactions is unchanged by this work.
