---
title: "Information Architecture"
group: "Architecture and interaction"
order: 0
---

The Figma bottom bar exposes Home, Markets, Watchlist, Portfolio and Profile. Activity is accessed from Portfolio. Stock detail branches from Markets, Watchlist and Home; investing branches from stock detail. This structure is visible in prototype links and the IA board.

## Findability audit

| User destination | Prototype path | Finding |
| --- | --- | --- |
| Markets and stocks | Bottom Markets → stock card | Visible |
| Watchlist | Bottom Watchlist; detail bookmark | Visible, persistence unknown |
| Stock analysis | Detail → Explain / Key metrics | Visible |
| Portfolio and holdings | Bottom Portfolio → holding | Visible |
| Orders and history | Portfolio → Activity | Present but less prominent than a top-level destination |
| Profile/settings | Bottom Profile | Visible, most rows lack destinations |
| Comparison and sell | No primary frame found | RSD scope unknown |

Keep this IA stable during the initial audit. Validate the Activity path and missing tasks with representative users and the RSD before reorganizing navigation.

The stakeholder confirms ADX and DFM as intended exchanges. The current cards identify ENBD as DFM and Apple as NASDAQ; no ADX company detail was found. Venue selection, ticker disambiguation and launch sequencing need implementation and stakeholder validation. English/Arabic navigation and Profile language selection are absent from the inspected Figma screens.

## Mobbin reconciliation — research only

Selected Revolut captures distinguish global destination navigation from contextual Overview/Financials/News tabs. Lightyear's inspected search sequence separates recently viewed, matching results and no results. These support testing our information grouping and retrieval states, not replacing the five-destination IA. Test Activity retrieval, exchange-aware instrument identification and language discovery with both audiences. Comparison and sell still require release-scope decisions; no new destination is approved. See [observations M01/M07](/trading/research/mobbin-pattern-research/).

## Proposed next architecture — awaiting review

The stakeholder now authorizes a structural proposal, preserving the existing identity. [Architecture proposal](/trading/research/ux-architecture-proposal/) contains the sitemap: retain five destinations, contextual Search and shared detail; keep Activity under Portfolio; comparison is a candidate child route and trading branches are conditional. This proposal is distinct from the observed IA above. [Ten structural diagrams](/trading/research/low-fidelity-structural-recommendations/) make the scope reviewable; no Figma navigation was changed.
