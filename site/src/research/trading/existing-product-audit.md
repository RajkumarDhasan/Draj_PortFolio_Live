---
title: "Existing Product UX/UI Audit"
group: "Discovery and market evidence"
order: 2
---

Audit date: 28 November 2026; updated after stakeholder clarification. Scope: the empty local workspace, likely local project folders, the supplied earlier design brief, the linked Amanah Figma file, and official UAE exchange sources. This is a design-prototype audit, not an audit of a running application. No app code or RSD was available; no code or Figma design was changed.

## Evidence and limits

- The baseline review had a Figma prototype and no runnable application.
- The stakeholder confirmed beginner and experienced investors/traders, ADX and DFM as intended exchanges, English and Arabic, mobile-only scope, intended live market data, partial development, and that the RSD is unavailable. Actual exchange coverage and data connection remain unverified.
- Figma has 31 primary frames on `11 — Mobile Screens`, eight state frames on `13 — States & Edge Cases`, 28 top-level entries on `08 — Components`, and 163 prototype reactions on primary screens. All 39 mobile frames inspected are 440×956. All inspected reaction destinations resolve to nodes in the file.
- Inspectable examples: Home, Markets, Stock detail, Portfolio.

## Implemented and working in the Figma prototype only

| Area | Evidence | Limit |
| --- | --- | --- |
| Primary IA | Home, Markets, Watchlist, Portfolio, Profile in the bottom bar; Activity under Portfolio | Findability is visible in prototype, not user tested |
| Core buying path | ENBD and Apple detail → amount → order review → submitted/pending → Activity | Screens and links only; no real order execution verified |
| Trading transparency | Investment amount, estimated shares, estimated fee and total, funding source, pending receipt and reference | Fee rules, calculations and backend status unknown |
| Market context | Quote delay labels, market status, price history headings, risk note | All figures are illustrative per the Figma reference board |
| Recovery specimens | Empty watchlist, no results, insufficient balance, failed order, market closed, loading, offline and partial data | Most are isolated specimens, not validated runtime behavior |
| Reusable visual system | Header, bottom navigation, buttons, stock cards, inputs, notices, banners, charts, semantic variables and measure tokens | Component reuse and token binding are present, but require detailed visual QA |

## Implemented but incomplete in the Figma prototype

| Area | Finding | Priority |
| --- | --- | --- |
| Search | Markets search links to a browse screen; no typed query, filtering, results or keyboard behavior can be demonstrated | P1 |
| Chart time controls | 1D–5Y controls appear on detail and portfolio, but no reactions or data changes were found | P1 |
| Profile navigation | Only the sign-in related settings row has a prototype destination; most visible rows have none | P1 |
| Watchlist | Add/remove is represented by linked frames, not persistent state | P1 |

## Technically present but UX-deficient in the Figma prototype

| Area | Finding | Priority |
| --- | --- | --- |
| Screen shell | Home uses a 64 px iPhone status bar and 34 px home indicator; the other 30 primary screens use a blank 24 px top safe area and 32 px bottom safe area. On Home, the indicator begins at y=922 while navigation ends at y=939, so their frames overlap by 17 px. This creates a visibly different header/footer system | P1 |
| Primary action color | Yellow action token exists, but the observed Invest, Review order and Submit order buttons are blue. This conflicts with the user's earlier blue=identity/yellow=action direction | P1 |
| Scrolling | Content frames declare vertical overflow and clip. Stock detail, Apple detail, Portfolio and Profile contain more content than the initial viewport; actual prototype/device scrolling needs direct validation | P1 |
| Data labeling | A reference board says all values are illustrative; Apple detail says “Illustrative quote,” but many other quote and portfolio views do not label sample data in context | P0 before external presentation as real product data |
| Bilingual experience | No Arabic text was found in 1,151 inspected active-project text nodes; Profile has no language control; all 17 Amanah local text styles use DM Sans | P0 for a bilingual release |

## Missing from the available prototype evidence

- Stock comparison and a sell flow are absent from the 31-screen inventory. They are stated desired journeys in the stakeholder brief; first-release scope still needs confirmation.
- Search results driven by a query, interactive chart selection/tooltips, editable investment amount/quantity and validation, persistent watchlist, and real authentication cannot be demonstrated in Figma.
- No available code, API integration, market-data provider, price timestamp source, fee schedule, trading rules, state management, automated tests, or runtime error handling.
- No evidence of user research, usability results, or measured product outcomes. Persona language in the strategy board is a design assumption.
- No verified screen-reader behavior, dynamic text, keyboard behavior, Arabic/RTL implementation, or live contrast audit.

## Unverified until evidence is supplied

- Approved business, detailed functional, technical, security and regulatory requirements. Beginner and experienced audiences, ADX/DFM intent, English/Arabic, mobile-only scope and live-data intent are confirmed; actual implementation and any US-market scope are not.
- Whether the working application is in another repository or local folder, and how to run it.
- Whether the financial data, trading, funding and identity journeys are mock, sandbox or production-backed.
- Whether the Figma screens correspond to implementation, and whether any interactions work in the application.

## Prioritized findings

| ID | Priority | Finding | Why it matters | Next verification |
| --- | --- | --- | --- | --- |
| A01 | P0 | Application source unavailable; RSD confirmed unavailable | Cannot verify functionality or trace approved requirements | Obtain source location; reconstruct provisional scope from verified evidence |
| A02 | P0 | Financial values are illustrative but not consistently labeled per screen | Users or reviewers may mistake mock prices and portfolio values for live data | Inventory all sample figures; add visible context in the eventual design pass |
| A03 | P0 | No verified trading/data logic | Order totals, funding, execution and failure safety cannot be validated | Inspect code and data contracts after access |
| A09 | P0 | Intended live data conflicts with illustrative and “delayed 15 min” prototype copy | Data status and entitlement must be explicit before a trading decision | Verify provider, exchange entitlement, quote timestamps and stale-data handling |
| A10 | P0 | Bilingual requirement has no Arabic/RTL screen evidence | Half the confirmed language scope cannot be evaluated in the prototype | Inspect code resources, then design/test paired Arabic specimens |
| A04 | P1 | Primary CTA color contradicts stated action system | Weakens learned action meaning | Confirm current brand decision, then correct shared token/component |
| A05 | P1 | Home safe-area shell differs from other screens | Inconsistent header and bottom positioning | Compare shared shell and normalize after approval |
| A06 | P1 | Search, chart period and many settings controls lack meaningful prototype behavior | Visible affordances promise actions they cannot complete | Specify state/interaction contracts |
| A07 | P1 | Comparison/sell journeys have no visible frames | Stated capabilities may be unmet | Trace against RSD before adding scope |
| A08 | P2 | Edge states and accessibility mostly documented as specimens | Runtime recovery and assistive use remain unproven | Test with runnable build and assistive technology |

## Recommended next action

Locate the application source and run it. Use the provisional PRD to reconcile stakeholder intent, Figma evidence and actual implementation, then verify ADX/DFM coverage, market-data/broker arrangements and English/Arabic support. Validate a single complete task—stock research through order review—in both languages before approving any major design or code change. See `03-provisional-product-requirements.md`, `uae-market-research.md`, `02-market-data-and-integration-audit.md` and `06-localisation-and-rtl-strategy.md`.
