---
title: "Provisional Requirements Traceability Matrix"
group: "Discovery and market evidence"
order: 7
---

Status: provisional because the stakeholder confirmed no RSD is available. The local workspace contains no application source. The earlier pasted reconstruction brief is design direction, not an approved requirements baseline. **C** rows capture confirmed stakeholder intent; **P** rows are candidate behaviors or quality requirements. Priorities marked with an asterisk are proposed for review, not approval.

| ID | Description | User/business reason | Priority | Existing status | Journey | Screens | Dependencies | Acceptance criteria to confirm | Verification method | Confirmation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C-01 | Serve beginners and experienced investors/traders | Both audiences must understand and act efficiently | Must* | Figma has explanations and metrics; app unverified | Research → decide | Home, detail | User research | Both groups complete defined core tasks with acceptable comprehension and effort | Moderated tests by segment | Intent confirmed; criteria provisional |
| C-02 | Cover ADX and DFM | UAE market focus | Must* | Figma shows DFM example; ADX screen absent; app unverified | Explore market | Markets, detail | Venue catalog, status feed, permissions | Venue and symbol are explicit; supported securities and hours match approved feed | Source audit and exchange-specific tasks | Intent confirmed; implementation unknown |
| C-03 | Provide live market data | Timely, trustworthy decisions | Must* | Figma data illustrative with delay copy; app unverified | Monitor → research | Markets, detail, portfolio | Licensed provider, entitlement, cache | Quote states source, as-of time and live/delayed/stale/unavailable status accurately | Trace provider response to UI; stale/error tests | Intent confirmed; implementation unknown |
| C-04 | Support English LTR and Arabic RTL | Equal access in both languages | Must* | No Arabic Figma specimen; app unverified | All journeys | All screens | Translation resources, Arabic typography | Core tasks, amounts and status read correctly in both languages without clipping or direction errors | Bilingual device and assistive tests | Requirement confirmed; implementation unknown |
| C-05 | Mobile-only product | Complete tasks on phone | Must* | 39 Figma frames at 440×956; app unverified | All journeys | All screens | Mobile stack/device matrix | Approved phone sizes preserve safe areas, touch targets and content access | Device QA | Scope confirmed; supported sizes unknown |
| P-01 | Search and discover securities | Find a company or instrument | Must* | Search links to browse; no typed query in Figma | Discover | Markets, Discover | Instrument catalog | Name/ticker/venue queries return relevant results and recover from no results | Task test and integration test | Candidate behavior |
| P-02 | Review historical stock performance | Understand change over a selected period | Must* | Static line and period controls | Research | Stock detail | Historical feed | Period selection changes data, dates, units and accessible summary consistently | Chart interaction/data QA | Candidate behavior |
| P-03 | Compare securities | Evaluate alternatives on the same basis | Should* | No comparison frame | Compare | None | Approved metrics and currency rules | User can identify period, currency and metric differences without misleading scale | Task test and data QA | Candidate; release timing unknown |
| P-04 | Save and monitor a watchlist | Follow companies without placing an order | Should* | Linked add/remove frames; persistence unknown | Watch | Detail, Watchlist | Account state | Save/remove persists and gives reversible feedback | App journey test | Candidate behavior |
| P-05 | View portfolio and activity | Understand holdings, value and transactions | Must* | Figma screens; data illustrative | Monitor | Home, Portfolio, Activity | Positions, prices, FX, transactions | Values reconcile to source; as-of time and currency are visible | Calculation and journey test | Candidate behavior |
| P-06 | Buy a stock if trading is supported | Place an informed order | Conditional | Visual review/pending path only | Buy | Detail, amount, review, receipt | Broker, identity, funding, fees | Before submission show instrument, quantity, order type, fees, total and funding; return unambiguous status | Broker sandbox and failure-path test | Operational scope unknown |
| P-07 | Sell a holding if trading is supported | Reduce or exit a position | Conditional | No sell frame | Sell | Holding detail (entry only) | Broker, positions, order rules | Quantity cannot exceed available position; review and status are explicit | Broker sandbox and failure-path test | Operational scope unknown |
| P-08 | Secure account access | Protect financial information and orders | Must* | One sign-in Figma frame | Sign in → any protected task | Sign-in, Profile | Identity/session service | Protected actions require valid session and recover safely from expiry | Security and UX tests | Candidate behavior |
| P-09 | Accessible financial status | Understand values without color or vision assumptions | Must* | Figma guidance and arrow/percentage cues; app unknown | All journeys | All screens | Semantics and assistive support | Status, errors, chart summaries and focus order work in both languages | WCAG and assistive QA | Candidate quality requirement |

## Classification and missing baseline

- **Business requirements** define the outcome the organization seeks, such as responsible investment adoption. No approved business targets were found.
- **User requirements** describe the job a person needs to complete, such as understanding a stock before investing. The user brief proposes this, but research has not validated a segment.
- **Functional requirements** specify system behavior, such as searching by ticker or submitting a market order. The prototype shows intent but cannot verify backend behavior.
- **UX requirements** specify how a user can understand and complete a task, such as seeing fees before submission and a clear pending state.
- **UI requirements** specify presentation and interaction detail, such as the 440×956 frame, 24 px margin, and button states. These were given in earlier design direction.
- **Technical, security, regulatory and integration requirements** are unknown without the RSD and application source. No market-data or broker integration should be inferred from the mock figures.

## Example decomposition: “Buy a stock”

Candidate user goal: buy a selected stock with confidence. Possible acceptance criteria to validate with product and compliance: the review identifies instrument, order type, amount, estimated quantity, fees, estimated total, funding source and quote timestamp; an insufficient-balance state blocks submission; submission returns a unique reference and unambiguous status; retry after network uncertainty cannot create a duplicate order. The Figma prototype covers the review and pending receipt visually. Validation, quote freshness, duplicate prevention and execution are unknown.

## Open requirement questions

1. Where is the existing application source and how is it run?
2. Are comparison and selling in the first release?
3. What is the launch sequence for the confirmed ADX/DFM scope, and are US securities in scope?
4. Which provider and entitlement will deliver the intended live data?
5. Is trading a simulation, sandbox or production-connected service, and which broker executes orders?
6. Which legal/compliance stakeholders own disclosures and trading restrictions?

Do not mark any candidate behavior “implemented” without source/runtime evidence or “approved for launch” without a stakeholder decision.

## Research evidence links — 28 November 2026

These links refine candidate acceptance criteria; they do not change confirmation or implementation status above. M identifiers refer to [Mobbin pattern research](/trading/research/mobbin-pattern-research/).

| Requirement | New evidence | Proposed test / implication | Status |
| --- | --- | --- | --- |
| P-01, C-02, C-04 | M07 search states and no-results recovery | Find instrument by Arabic/English name or ticker; disambiguate venue; recover without confusing no-match with feed failure | Recommend for validation |
| P-02, C-01 | M04 optional chart types and disabled dependent setting | Validate period/data contract first; investigate advanced chart need with experienced users | No candlestick requirement added |
| C-03 | M08 market-status detail; DFM publishes guest delayed-data mode | Distinguish quote freshness from exchange session; show as-of/source independently | Provider still unknown |
| P-06 | M02 invalid amount → review; fee breakdown | Explain invalid values and total debit before submission | Conditional trading scope unchanged |
| P-07 | M03 owned quantity and net-credit review | Validate available quantity and comprehension when fees exceed proceeds | Conditional trading scope unchanged |
| C-04 | M10 pre-auth language affordance; DFM listing declares Arabic/English | Test pre-auth language discovery, persistence and mixed-script amounts | No Arabic app behavior verified |
