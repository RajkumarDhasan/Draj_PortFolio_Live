---
title: "Screen Inventory"
group: "Architecture and interaction"
order: 6
---

Source: Figma `11 — Mobile Screens` and `13 — States & Edge Cases`, inspected 28 November 2026. All listed frames are 440×956. These are prototype frames, not verified application screens.

## Primary page: 31 frames

Home; Markets; Watchlist; Stock detail (ENBD); Invest amount (ENBD); Order review (ENBD); Order submitted (ENBD); Portfolio; Holding detail; Activity; Profile; Explain this stock; Banking sector; Watchlist removed; Portfolio allocation; Portfolio performance; Market context; Discover browse; Secure sign in; Company analysis; Learn P/E ratio; Apple detail; Apple invest amount; Apple order review; Apple order submitted; Explain Apple; Insufficient balance recovery; Order failed recovery; Add money; Deposit review; Deposit requested.

## State page: 8 frames

Watchlist empty; No search results; Insufficient balance; Order failed; Market closed; Loading portfolio; Offline mode; Partial market data.

## Inventory gaps and overlaps

- No visible comparison or sell frames.
- Insufficient balance and order failure each appear as both state specimens and linked recovery screens.
- Secure sign-in is a single illustrative frame; full authentication and session recovery are not represented.
- Stock detail and order flow have ENBD and Apple examples, suitable for checking reuse, but they do not prove data-driven rendering.

## Proposed inventory delta — not existing Figma frames

| Area | Proposed treatment | Reuse / addition boundary |
| --- | --- | --- |
| Home / Markets / detail / Portfolio | Refine structure and context | Reuse existing frames and shell; no replacement approved |
| Search | Entry, query/results, no match, unavailable and recovery | Reuse Search states and no-results specimen; add task transitions after approval |
| Charts | Range loading, selected point, no history/partial history | Extend existing line/timeline; expanded view optional |
| Watchlist | Persistence feedback and undo | Reuse existing add/remove/empty specimens |
| Comparison | A/B selection and common-basis table | New journey candidate; existing comparison bar does not constitute it |
| Sell | Available quantity, net-proceeds review and lifecycle | New provisional journey; reuse amount/fee/order patterns |
| Buy / order states | Validate entry, changed quote and uncertain/partial/cancel outcomes | Existing buy/review/pending base; broker contract gates operational design |
| Arabic / language | Paired foundation states and language entry | Confirmed design gap; translation/type/behavior require validation |

Ten local 440×956 structural diagrams exist under `wireframes/`; they are proposal artifacts, not ten additional product screens. Existing 31 primary + 8 edge-state Figma inventory remains unchanged.
