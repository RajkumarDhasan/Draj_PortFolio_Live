---
title: "Low-Fidelity Structural Recommendations"
group: "Architecture and interaction"
order: 10
---

28 November 2026 · **Review artifacts only.** No existing Figma screen or application has been modified. The diagrams are information blocks, not finished UI or functional prototype screens. Grayscale is a review convention, not a palette change. Block labels and alternative-state notes are reviewer annotations, not proposed end-user copy.

Open the ten-artboard review gallery. Each diagram is exactly **440×956** and is also available as SVG and PNG. These diagrams make the proposal inspectable before approval; they do not increase the existing 31-primary/8-edge Figma inventory.

## Shared structural contract

Use 24 px page margins (392 px content), existing spacing and component roles. These review diagrams show the current 24/64/756/80/32 shell split; the 756 px content region includes a 24 px trailing clearance. The shell must use real device insets when implemented. Existing Home's 64 px status bar means its content height must be recalculated rather than appended to this specimen. No claim that a 24 px blank region accommodates every device status bar.

Header is stable; content is scrollable; navigation or contextual action has reserved space; bottom inset is separate. White outlined blocks indicate grouping, not a requirement to wrap every section in cards. Heights are exploratory emphasis allocations, not new component tokens or fixed runtime heights. Text wrapping, Arabic and keyboard conditions must be tested before committing to a Figma layout.

## Proposed structures and annotations

| Draft | Structure / change | Why / acceptance question |
| --- | --- | --- |
| 01 Home | Portfolio context → primary routes → ADX/DFM overview → watchlist → restrained learning | Preserve the current portfolio anchor; can users explain value, period and freshness before exploring? |
| 02 Markets | Search → venue context → market overview → factual discovery → instrument list | Replace an undifferentiated market story with explicit venue context; can users locate either exchange? |
| 03 Search | Query/clear → filters → identifiable results → shared detail | No-match/loading/unavailable are alternative states, not concurrent result panels; can users recover while retaining query? |
| 04 Stock detail | Identity → quote + separate status/freshness → chart → period → progressive detail | Keep decision-critical context visible; can both audiences explain price/time/status and find deeper metrics? |
| 05 Chart analysis | Range/basis → interactive chart region → period → accessible values | Does a period change update series, dates, reference and summary consistently? Expanded analysis is optional, not a mandatory extra step. |
| 06 Watchlist | Add route → saved instrument rows → feedback/recovery | Reuse stock rows; does the user distinguish saved interest from ownership and understand undo/failure? |
| 07 Comparison | Two selectors → shared basis → aligned table → optional comparable-return chart | Candidate scope; can users compare without confusing raw prices, currencies or absent metrics? |
| 08 Portfolio | Value/cash/return → performance → holdings → allocation/activity | Does the user distinguish deposits from gains and find transactions? Allocation remains horizontal bars. |
| 09 Buy | Side/instrument → supported entry → cost estimate → validation → review | **Provisional/non-executing.** Can the user explain total debit, source and estimated quantity? Broker rules gate implementation. |
| 10 Sell | Available holding → quantity → gross − fees = net → conditions → review | **Provisional/non-executing.** Can the user explain net credit, including fees exceeding proceeds? |

Buy/sell entry and review remain separate stages in the architecture. The diagrams show the information needed during entry and the transition contract; they do not propose combining entry and final confirmation into one consequential action.

## State storyboard to build after review

Search: entry → typed query/loading → matches → detail, with branches for no match, excluded results and request failure. Chart: default range → selecting/loading → selected point, with missing/partial/stale history branches. Watchlist: saved → removal → undo or failed persistence. Portfolio: available positions + partial valuation must be distinct from zero holdings. Order: draft → review → submitting → authoritative pending/executed/rejected/partial/cancel states; uncertain submission reconciles the original request.

Do not build every state as an unrelated new frame/component. Reuse existing variants and state specimens, creating paired flow frames only where needed to explain transitions. Follow [architecture and flows](/trading/research/ux-architecture-proposal/).

## Arabic counterpart contract

The diagrams currently use English reviewer labels. **They are not Arabic UI deliverables.** The approved next wireframe pass should pair Search, detail and shell states in Arabic and English. Mirror structural navigation and logical alignment, retain ticker and number order, and test signed currency/percentages, dates, long labels and numeric keyboards. Arabic typography must match existing roles without replacing DM Sans in English. Do not mark bilingual work complete from mirrored boxes alone.

## Reviewer decisions

1. Approve the bounded foundation structure: five destinations, exchange-aware Search, status/freshness separation, progressive stock detail and early bilingual state design.
2. Keep comparison as a candidate pending launch-scope confirmation.
3. Keep trading provisional until the broker/execution and business rules are verified.
4. Treat token-binding/contrast repairs as a scoped system correction, separate from any palette migration. Preserve the actual current palette meanwhile.

After approval, assemble the first bilingual low-fidelity Figma journey using existing components/roles, test comprehension, and then request review of the resulting structure before high-fidelity changes.
