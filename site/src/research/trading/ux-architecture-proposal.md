---
title: "Proposed UX Architecture — Review Draft"
group: "Architecture and interaction"
order: 9
---

28 November 2026. **Not implemented.** Existing Figma and working functionality are preserved. Requirements C/P IDs refer to [traceability](/trading/research/requirements-traceability-matrix/); M IDs refer to [observed Mobbin captures](/trading/research/mobbin-pattern-research/). The current visual system is defined in [26](/trading/research/al-futtaim-visual-design-direction/). Expected outcomes below are hypotheses, not measured gains.

## Decision model and boundaries

User need → requirement → UAE/data constraint → observed pattern (if available) → existing system → proposed decision. Missing Mobbin evidence is explicitly marked; a pattern need not be copied or found in Mobbin to be a valid testable recommendation.

Confirmed: ADX/DFM, English/Arabic RTL, mobile-only, beginner and experienced audiences, intended live data. Unknown: source/runtime, provider entitlement, trading mode, broker/legal entity, fees/order rules and authentication. Trading is provisional. Comparison architecture is proposed; launch inclusion remains open. Funding and existing US-stock examples are retained in the inventory but their operational/market scope is not inferred.

## Proposed IA and navigation

Keep **Home / Markets / Watchlist / Portfolio / Profile**. Search is a task entered from Markets and contextual discovery links, not a sixth tab. Preserve entry-point context on return. Activity stays reachable from Portfolio; research must establish whether its prominence is insufficient before any relocation. Stock detail is shared across entry points. Comparison is entered from detail or a selected security, not promoted to a top-level destination without validation.

```mermaid
flowchart TD
  Shell[Five-destination mobile shell]
  Shell --> H[Home]
  Shell --> M[Markets: ADX / DFM]
  Shell --> W[Watchlist]
  Shell --> P[Portfolio]
  Shell --> S[Profile]
  H --> D[Stock detail]
  M --> Q[Search and results]
  M --> D
  Q --> D
  W --> D
  P --> Hold[Holding]
  Hold --> D
  P --> A[Activity and order details]
  S --> Lang[Language and preferences]
  D --> Analysis[Chart / metrics / company / news]
  D --> C[Comparison proposal]
  D -. broker scope gate .-> B[Buy proposal]
  Hold -. broker scope gate .-> Sell[Sell proposal]
  B --> Review[Review]
  Sell --> Review
  Review --> Status[Order lifecycle]
  Status --> A
```

Navigation behavior to validate: each tab restores its own location; Back restores query/filter/scroll/selected chart period; closing a sheet returns focus to its trigger. During active search, the keyboard has priority over global navigation. A dedicated order review has Back/Edit and a reserved action area rather than competing persistent tab actions; this follows the existing detail/action-area approach and is a proposed behavior, not an implemented change. Warn about discarding only meaningful unsaved order entry; never introduce confirmation for ordinary browsing.

## Screen contracts

| Area | Purpose and first information | Actions / deeper information | States, exits and dependencies |
| --- | --- | --- | --- |
| **Home** | Answer how my portfolio is doing; value, period change, cash context and as-of status | View portfolio; Explore; existing funding path retained conditionally; compact ADX/DFM summary, watchlist, one relevant education module | No holdings is different from unavailable portfolio; initial load, partial/stale data; browse remains possible if portfolio fails |
| **Markets** | Understand each venue's current context; venue names, session phases, index change with period/time | Search; choose ADX/DFM context; browse factual sectors/instruments; movers with neutral explanation | One venue unavailable must not blank the other; holiday, auction phase, halt as supported by feed; retry preserves selected venue |
| **Search** | Find the intended instrument; query, company, symbol, exchange and type | Suggestions/recent history if useful; results; clear query/filter; select → shared detail | Empty query, loading, results, no match, filter exclusion, unavailable/offline; modify query or retry; bilingual security master required |
| **Stock detail** | Company + symbol + venue; quote/currency, absolute and percentage move, market phase, source/as-of/freshness | Save; chart/range; metric explanation; company/financials/news through disclosure; compare candidate; conditional Buy/Sell | Missing quote never becomes zero; stale data may allow research but must not masquerade as executable price; return to origin |
| **Charts / analysis** | Answer change over an explicit time range; units, dates, reference/current value and calculation basis | Existing range control; selected point + time/value; optional expanded analysis; accessible data summary/table | Changing period shows loading in chart region; retain old data only with its old range label; no history, partial series, error; advanced OHLC not approved |
| **Watchlist** | Monitor saved instruments without implying ownership | Open detail, add via search, remove with undo; preserve venue and quote status | Empty, saved, removal/undo, failed save, offline/stale; persistence unknown; optional alerts not newly approved |
| **Comparison** | Compare two explicit instruments on the same basis | Choose/replace second instrument; aligned table; common-period return comparison only with valid data | One instrument selected, duplicate selection, incompatible currencies/periods, missing metric; exit returns selection context; P-03 scope remains candidate |
| **Portfolio** | Current value, invested capital, available cash, period return and valuation time | Holdings; line performance; horizontal allocation bars; Activity; holding detail | Cash flows versus investment return must be distinguished; empty, partial valuation, stale quote, missing cost basis; holding can be known while valuation unavailable |
| **Buy — provisional** | Instrument/side/venue, available funds, supported order type, amount or quantity, quote context | Enter value → review debit/fees/quantity/conditions → submit only in verified trading mode | Invalid increment/minimum, insufficient funds, stale/moved price, closed/restricted session, expired session, timeout/unknown state; Back preserves draft |
| **Sell — provisional** | Instrument/side, available-to-sell holding, quantity, estimated gross and net proceeds | Enter quantity → review gross − charges = net proceeds → submit only in verified mode | Exceeds available position, restricted holding, zero/negative net proceeds, quote change, timeout; shortcut quantities only if broker rules support them |

Profile/support/onboarding remain supporting experiences. The current phase specifies their language/navigation dependencies; it does not expand their feature scope or replace existing rows.

## Highest-value improvements and reasoning

| Current problem → user impact | Evidence / requirement / UAE constraint | Mobbin pattern | Existing-system adaptation → solution → expected outcome |
| --- | --- | --- | --- |
| Search is a browse link → cannot retrieve or recover reliably | Figma audit; P-01, C-02/C-04; bilingual venue-aware catalogue | M07 query/results/no-results | Extend Search and compact Stock card; separate retrieval states and preserve query → more correct instrument selections |
| Status is static copy without source/time behavior → users may infer tradeable/live prices | Detail screenshot; C-03; licensed data and exchange sessions are separate | M08 status detail | Extend Market context/Notice; independent market and quote fields → clearer freshness comprehension |
| Stock content has limited verified disclosure behavior → both groups must use one fixed depth | Existing metrics/explanation; C-01, P-02 | M01 Overview/Financials/News | Keep existing Price typography and rows; prioritise identity/quote, progressively disclose financials → less initial load with detail still reachable |
| Period variants exist without data transitions → historical analysis is unverified | P-02; provider ranges unknown | M04 optional settings, not verified scrubbing | Extend current timeline/line states; range → loading → correct labels/summary → trustworthy period interpretation |
| Home geometry overlaps bottom safe area → persistent controls occupy conflicting space | Fresh coordinates; C-05 | No Mobbin claim needed | Reuse shell measures with residual content sizing → consistent usable bounds |
| Arabic specimens/language access absent → a confirmed audience cannot be assessed | C-04; existing audit; no Arabic runtime | M10 EN affordance only; no Arabic capture | Add locale contract to existing roles; paired task structures and translation review → early detection of bidi and expansion failures |
| Comparison absent → alternative assessment lacks a route | P-03 candidate; metric/currency definitions unknown | Not observed | Reuse metric/bar primitives; two selections + aligned table before chart → testable comparison without new visual identity |
| Fee display alone may obscure net outcome → sale could be misunderstood | P-06/P-07 conditional; fee and settlement rules unknown | M02/M03; tiny-sale example | Extend fee/order summary with gross/fees/net and explicit status → better cost comprehension; never imply execution |

## Search task and recovery flow

No-results is an alternative outcome of a query, **not a step after successfully opening stock detail**. This corrects the linear sequence in the brief without changing its intent.

```mermaid
flowchart TD
  E[Markets or contextual Search] --> Q[Empty query: recent items if enabled]
  Q --> Input[Type Arabic name, Latin name or symbol]
  Input --> L[Search loading]
  L --> R{Response}
  R -->|Matches| List[Name + symbol + venue results]
  List --> D[Stock detail]
  D -->|Back| List
  R -->|No matches| N[No results for retained query]
  N --> Edit[Modify query or remove filters]
  Edit --> Input
  R -->|Connection or API failure| X[Unavailable: retain query]
  X -->|Retry| L
  Q -->|Cancel| E
  List -->|Clear query| Q
```

Recent searches are a candidate convenience with clear-history/privacy behavior, not compulsory storage. Suggestions must come from the supported instrument catalogue; they must not imply investment advice. Matching/normalisation needs an approved bilingual alias set; do not invent transliterations or silently match the wrong venue.

## Stock research, watchlist and comparison paths

- Research: entry → identity/quote/status → chart range → loading/available/unavailable history → selected point or text summary → metric explanation → return to origin. Explain price return versus total return if dividends/adjustments change the meaning.
- Watch: detail → save request → saved feedback → watchlist; failure retains unsaved status and retry. Remove → list updates + Undo; restore failure is visible. A prototype can model these states without pretending to persist them to a service.
- Compare: detail A → choose B with existing Search → two labelled selections → same-period metric table → optional normalised-return chart. Replace/remove B or return to A. No raw-price overlay across incomparable units. Missing P/E or yield displays unavailable/not applicable with context, not 0. Currency conversion is unavailable until a verified FX source/rule exists.
- Monitor: Home → Portfolio → holding → performance or transactions → transaction detail. Separate holdings from open orders and transactions conceptually; exact tabs depend on verified backend entities.

## Provisional trading architecture and lifecycle

**This specifies a review hypothesis, not authorization to trade.** No broker order types, fees, quantity increments, fractional support, execution times or settlement dates are assumed.

```mermaid
flowchart TD
  Start[Buy from detail / Sell from holding] --> Gate{Verified supported trading mode?}
  Gate -->|No| Prototype[Clearly labelled non-executing prototype only]
  Gate -->|Yes, future| Entry[Instrument, side, supported order type and quantity]
  Entry --> Validate{Eligibility, funds or holdings, quantity, quote}
  Validate -->|Invalid| Error[Specific reason + correction]
  Error --> Entry
  Validate -->|Valid| Review[Review gross, fees, total debit or net credit]
  Review -->|Edit| Entry
  Review -->|Confirm| Send[Submitting: prevent duplicate submission]
  Send --> Result{Authoritative response}
  Result -->|Accepted| Pending[Pending / open order]
  Result -->|Rejected| Reject[Reason, edit or support]
  Result -->|Timeout| Unknown[Status unknown: reconcile existing order]
  Unknown --> Result
  Pending --> Partial[Partially filled: filled and remaining]
  Pending --> Filled[Executed]
  Partial --> Filled
  Pending --> Cancel[Cancel request if permitted]
  Partial --> Cancel
  Cancel --> Outcome[Confirmed cancellation or cannot cancel]
  Filled --> History[Activity + transaction detail]
  Outcome --> History
  Reject --> History
```

Network uncertainty must not send the user straight to a fresh submit. Reconcile by unique client/order reference using an approved backend contract. Session expiry preserves a safe draft and returns after re-authentication, but requires revalidation before review/submission. Price changes invalidate stale estimates; show what changed and require review as the approved order model dictates. Market closure does not universally mean rejection: explain queueing or blocking only if supported. A cancellation request is not a cancelled order. Partial fills affect holdings and remaining quantity. Funding failure must not imply cash is available. Sell proceeds are estimates until execution; negative/zero net proceeds need an explicit eligibility/warning decision with brokerage/compliance owners.

## Bilingual and mobile architecture

Treat language, layout direction, text, number/date formatting and quote/session metadata as separate inputs. Same routes and domain IDs across languages; switch language without losing an instrument/query/order draft where safe. Before sign-in, language must be discoverable; within Profile, use an existing settings row. Translation copy and persistence rules require review.

Mirror navigation and logical start/end layout, not digits, ticker identifiers, non-directional icons or chart meaning. Isolate mixed Arabic/Latin securities and signed financial amounts. Arabic type is an extension to current roles. Test long labels, numeric keyboard, decimal input, error position, modal focus, screen-reader order and selected chart value in both languages. See [RTL strategy](/trading/research/localisation-and-rtl-strategy/).

Primary review artboards remain 440×956 with 24 px margins. Reserve header, content, action/navigation and bottom-safe regions. Content scrolls inside its region with trailing clearance; it never needs to hide under persistent actions. Keyboard reduces available content height; primary form action remains reachable above it. Dynamic text may wrap, increase row height or scroll; financial precision is not truncated to preserve a composition. Gesture alternatives must be visible; no essential chart value is available only by dragging.

## Validation and approval scope

Proposed tests: find an ADX/DFM security by English/Arabic query; recover from no match and unavailable feed; distinguish market closed from stale quote; explain one-year stock performance; locate Activity; compare two securities on a common basis; explain gross/fees/net in a non-executing sell review. Recruit both knowledge groups and Arabic readers. Measure correct selection/comprehension, completion, wrong interpretations and recovery; no success targets or test results are claimed yet.

**Requested approval:** proceed to a bounded bilingual low-fidelity Figma pass for shell, Home, Markets, Search, stock detail/freshness and chart-state specification, using existing visual-system roles. Keep five destinations and current palette. Comparison can be explored as a clearly labelled candidate. Buy/Sell stay documentation/prototype hypotheses until trading mode and rules are confirmed. No high-fidelity replacement, application changes or palette migration is included.
