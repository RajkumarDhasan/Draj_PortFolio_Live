---
title: "Mobbin Pattern Research — Evidence Pass 1"
group: "Competitive research"
order: 1
---

Research date: 28 November 2026, Asia/Dubai. Phase: **Audit + Product Discovery + Research**. No Figma, application, navigation or design-system changes were made. This is a bounded first evidence pass, not a completed survey of every requested product or state.

## Access, method and evidence limits

Mobbin access succeeded in the existing signed-in Chrome session. The discovery URL and authenticated app/flow galleries were verified. Revolut iOS and Lightyear iOS screen sequences were visually inspected. These are Mobbin captures: they establish what is shown in that captured version, not current production behavior, backend validity, accessibility semantics, gesture timing or performance. No real financial action was performed. References are linked; proprietary screens/assets have not been copied into the project.

Robinhood was searched, but that attempt returned a general screen search rather than a verified Robinhood app entry. No Robinhood pattern is claimed. Trading 212, eToro, Webull, Interactive Brokers, Fidelity and Charles Schwab have not been inspected in this pass; availability is unverified. Revolut and Lightyear are **investment interaction references**, not verified direct ADX/DFM competitors. DFM's official app is a **local domain reference**; its published capabilities are distinguished from directly observed mobile UX.

Evidence labels used below:

- **M — observed Mobbin capture:** visible screen/sequence in the linked collection.
- **F — existing Figma audit:** inherited verified baseline, not re-inspected or changed in this pass.
- **D — official domain/platform source:** published exchange or platform information.
- **I — confirmed intent:** UAE, ADX + DFM, English + Arabic/RTL, mobile-only, both experience levels, intended live data.
- **R — recommendation:** proposed adaptation/test, not an approved requirement.
- **U — unknown:** implementation, research coverage or stakeholder decision not verified.

The F baseline remains 31 primary + 8 edge-state frames, 163 linked prototype reactions, illustrative financial data, and no verified application source/runtime. Brokerage, execution, authentication, live feeds, RTL implementation and tests remain U.

## Reference register

| ID | Product / inspected evidence | Reference |
| --- | --- | --- |
| M01 | Revolut stock detail, 10-screen sequence; overview, metrics, financial statements, transactions and actions visible | [Stock detail](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) |
| M02 | Revolut buy: amount entry, invalid minimum, review and executed receipt | [Buying a share](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) |
| M03 | Revolut sell: owned quantity, percentage shortcuts, review, settlement date and executed receipt | [Sell stock](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) |
| M04 | Revolut chart settings: line/candlestick selection and dependent indicator availability | [Chart settings](https://mobbin.com/flows/d06eecf3-eed9-45d5-bb7b-94c103613386) |
| M05 | Revolut home balance hierarchy, account context and adjacent actions | [Home capture](https://mobbin.com/screens/a2e597fa-50af-426b-93ba-5726fc0ef3da) |
| M06 | Revolut onboarding capture: phone/country, identity method, birth-date validation, address lookup | [Onboarding](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) |
| M07 | Lightyear Explore → search, recently viewed, matching result and no results | [Searching Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) |
| M08 | Lightyear stock market-status badge → open/closed hours sheet | [Trading hours](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) |
| M09 | Lightyear highlights: portfolio value/period/cash, Explore, stock and order-entry hierarchy | [Inspected screen collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) |
| M10 | Lightyear onboarding: visible EN language affordance, password criteria, optional Face ID; holding-performance list includes unavailable values | [Inspected flow collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) |

Only the visible portions described above were inspected. A flow catalogue label alone is not evidence of that flow's interaction details. Dates, currencies, fees and US/Singapore/European instruments in the captures belong to those examples, not Amanah or ADX/DFM.

## 1. Navigation

**Product/pattern — M01/M05:** Revolut labels Home, Invest, Payments, Crypto and Lifestyle in bottom navigation; detail uses back navigation and contextual tabs. **Problem:** separate global destinations from information within an instrument. **Strength:** stable named destinations and contextual depth. **Weakness:** unrelated financial/lifestyle categories would broaden our scope unnecessarily. **Beginner:** text labels support recognition. **Experienced:** direct destination switching reduces repeated backtracking. **UAE:** the model is reusable; the destination set is not. **RTL:** mirror structural order and back direction with a consistent reading/focus order. **Recommendation — Adapt:** retain our five destinations while testing Activity findability. Do not add Crypto or Lifestyle because the reference contains them.

Designer learning: IA describes where information belongs; navigation exposes routes to it. Test whether users find Activity before proposing a sixth tab.

## 2. Home / market overview

**Product/pattern — M05/M09:** prominent balance/value, labelled account or period, then actions; Lightyear Explore separates search, market strip, updates and watchlist. **Problem:** orient users before detail. **Strength:** a dominant financial number answers a primary question. **Weakness:** a moving market strip or news module can compete with the user's holdings; screenshots do not establish comprehension. **Beginner:** clear balance and period can reduce ambiguity. **Experienced:** summaries provide scanning shortcuts. **UAE:** use explicit AED and venue context; distinguish market movement from recommendations. **RTL:** mirror grouping, not digits or financial meaning. **Recommendation — Adapt:** preserve Home's portfolio anchor and test module priorities; remove no existing feature on this evidence alone.

Designer learning: hierarchy is the order of questions answered, not simply the size of a card.

## 3. Search

**Product/pattern — M07:** entry from Explore; recently viewed instruments; typed company result with ticker/category; query-specific no-results message and a request-instrument option. **Problem:** support known-item retrieval and recovery. **Strength:** the query remains visible and no results is explained. **Weakness:** a request-instrument action creates an operational promise; do not add it without ownership. **Beginner:** company names and recent context reduce recall. **Experienced:** ticker and compact result identity aid precision. **UAE:** propose company name + ticker + venue and approved bilingual aliases, validated against a security master. **RTL:** Arabic and Latin query input, isolated ticker/venue, appropriate keyboard, predictable clearing/back behavior. **Recommendation — Adapt:** design query/result/no-result states later; **Investigate** request-instrument service separately. Figma currently links search to browse without an actual query interaction.

Designer learning: search is a stateful journey, not an input-shaped rectangle.

## 4. Stock discovery

**Product/pattern — M01/M07/M09:** Revolut groups instrument types and movers; Lightyear offers popular instruments and recently viewed items. **Problem:** provide entry points when users have no exact query. **Strength:** categories reduce an unstructured catalogue. **Weakness:** popularity or first-purchase framing can be mistaken for suitability; performance ranking is not advice. **Beginner:** explain category meaning. **Experienced:** venue/type filters are more useful than promotional popularity. **UAE:** distinguish ADX/DFM and instrument type; do not infer US or fractional scope. **RTL:** translate categories and retain instrument identifiers. **Recommendation — Adapt:** factual filters; **Avoid** treating popularity as endorsement. Sorting/filter interactions were not exercised in the source products.

Designer learning: taxonomy must come from supported instruments and user retrieval needs.

## 5. Stock details

**Product/pattern — M01/M08:** price and change precede chart; Revolut has Overview/Financials/News with further metric detail; Lightyear exposes market status near instrument identity. **Problem:** balance quick comprehension and deeper analysis. **Strength:** progressive disclosure supports both audiences. **Weakness:** analyst ratings can dominate judgment; buried risk/source text may be missed. **Beginner:** explain unfamiliar metrics without forcing every metric into the first view. **Experienced:** allow efficient access to deeper financials. **UAE:** exchange, quote timestamp, entitlement status and instrument type must inform interpretation. **RTL:** mirror text layout, isolate ticker/amount and test tab-label expansion. **Recommendation — Adapt:** test a primary price/status layer with optional detail. Do not add analyst recommendations merely because observed.

Designer learning: progressive disclosure postpones secondary detail without hiding decision-critical facts.

## 6. Charts

**Product/pattern — M04:** chart-type settings choose line or candlestick; buy/sell markers are labelled as line-only and disabled with candlesticks. **Problem:** offer richer analysis without making the default chart complex. **Strength:** dependencies are communicated at the control. **Weakness:** candle interpretation requires knowledge and OHLC data; capture does not prove crosshair, scrubbing, zoom or accessible behavior. **Beginner:** line-first is a candidate to test. **Experienced:** optional candles may help if research supports them. **UAE:** verify interval coverage, sessions, adjustments, OHLC/volume and provider licensing first. **RTL:** treat chart coordinates separately from UI mirroring; preserve chronology for the proposed financial convention and test with Arabic users. **Recommendation — Investigate:** advanced chart need/data contract; **Adapt:** explain disabled settings. Existing line/bar choice remains appropriate. No new chart type approved.

Designer learning: choose the question and data contract before a visual encoding. A visible timeframe control is not proof that data changes.

## 7. Watchlist

M07 shows a watchlist preview and M01/M08 show star/bookmark affordances. Addition, removal, undo and persistence were **not verified** in these source apps. Our Figma already links add/remove frames; its persistence remains unknown. **Recommendation — Investigate:** capture the entire save/unsave sequence and test whether users distinguish saved interest from ownership. For ADX/DFM, retain venue identity; for Arabic, mirror row structure without corrupting symbols. No claim that Mobbin proves a complete watchlist pattern yet.

Designer learning: an affordance, feedback and persisted state are different evidence points.

## 8. Comparison

No multi-stock comparison sequence was inspected. The existing Figma comparison gap remains. **Recommendation — Investigate:** clarify release scope and compare equal periods, return definitions, currencies and missing-data treatment; test a metric table before proposing an overlay chart. Do not attribute this proposal to Mobbin. Beginners need metric explanations; experienced users need aligned definitions and efficient selection. RTL tables need deliberate column/read order, not reversed numeric strings.

Designer learning: evidence gaps should become research questions, not invented competitor findings.

## 9. Portfolio

**Product/pattern — M09/M10:** Lightyear highlight shows value, period change, chart and separate cash; inspected holding-performance list explicitly marks unavailable performance. **Problem:** distinguish total value, performance and missing values. **Strength:** period and cash context support interpretation; missing values are not forced to zero. **Weakness:** capture does not establish whether returns exclude cash flows or how currency conversion is calculated. **Beginner:** explain value versus return. **Experienced:** expose calculation basis. **UAE:** valuation must reconcile positions, price times, AED/other currencies and fees. **RTL:** locale-format amounts; align comparable columns consistently. **Recommendation — Adapt:** explicit unavailable performance; **Investigate:** return methodology. Keep existing horizontal allocation bars; no pie/donut introduced.

Designer learning: portfolio balance change is not automatically investment return.

## 10. Buy

**Product/pattern — M02:** numeric amount, funding account/balance, estimated shares, fee and inline minimum-order feedback; Review disabled until a sufficient amount is entered. **Problem:** prevent invalid progression and show purchasing consequences. **Strength:** error is near the value it concerns. **Weakness:** small fee text can hide disproportionate costs. **Beginner:** needs explanation of amount versus shares and estimated execution. **Experienced:** efficient entry helps, but cannot remove the cost review. **UAE:** fractional shares, minimums, order types and account models are broker-dependent, not imported rules. **RTL:** align form reading order and isolate quantities/units. **Recommendation — Adapt**, conditional on confirmed trading scope. No execution functionality inferred.

Designer learning: prevent errors before confirmation, then explain the correction.

## 11. Sell

**Product/pattern — M03:** owned shares, 10/25/50% and sell-all shortcuts, destination account, review. **Problem:** size an exit relative to holdings. **Strength:** available ownership is contextual. **Weakness:** the captured very small sale has fees exceeding traded value and a negative estimated credit; presentation alone does not demonstrate adequate warning. **Beginner:** must understand net proceeds and settlement. **Experienced:** shortcuts save entry time but need precision. **UAE:** available-to-sell quantity, settlement, fees and increments require broker rules. **RTL:** isolate signed totals and ensure percentage shortcuts retain their meaning. **Recommendation — Adapt** quantity context; **Avoid** presenting negative net proceeds without an explicit explanation/review of eligibility. Selling remains absent from our Figma and operational scope unknown.

Designer learning: evaluate consequences, not just whether the button sequence looks polished.

## 12. Order review

**Product/pattern — M02/M03:** instrument/order label, amount or shares, fee, traded value, price, estimated shares or net credit, submit action; sell review includes settlement date. **Problem:** make the commitment inspectable. **Strength:** totals are decomposed. **Weakness:** estimates and unusually high proportional fees need interpretation, not merely rows. **Beginner:** plain-language debit/credit and fee explanation. **Experienced:** compact, precise breakdown. **UAE:** fee schedules, quote freshness, limit/market behavior and settlement must be verified. **RTL:** review signed amounts, currency and date together with Arabic readers. **Recommendation — Adapt:** use existing review as a base; propose acceptance tests, not a rebuild.

Designer learning: a confirmation should reveal what is consequential and give a path back to edit.

## 13. Order confirmation

M02/M03 show an executed receipt in the captured sequence. This is **not** evidence that submission always executes immediately. Revolut's buy receipt also promotes recurring purchase. **Recommendation — Adapt** a clear receipt; **Avoid** borrowing recurring-purchase promotion as a success requirement. Our existing pending receipt is a useful distinction to preserve. Both audiences need order reference and next step; Arabic translation must distinguish submitted, accepted and executed. Broker events must be authoritative.

Designer learning: feedback should describe the system's actual state, not offer premature reassurance.

## 14. Order status

Executed capture observed; rejected, cancelled, partial-fill and uncertain-submission sequences **not inspected**. Our eight edge specimens do not prove complete order lifecycle coverage. **Recommendation — Investigate:** event model, reconciliation after timeout, remaining quantity, cancellation availability and duplicate prevention with broker owners. These are proposed contracts, not claimed Mobbin behaviors or implementation findings.

## 15. Activity/history

M01 shows an instrument transaction row with buy identity, quantity, price and relative time. Complete filtering, details, pagination and failed/pending history were not inspected. Our Portfolio → Activity path exists. **Recommendation — Investigate:** task-based findability and whether order status/history need distinct concepts. Do not move Activity into primary navigation based on a competitor label alone. Arabic dates and relative times require localisation; immutable references need bidi isolation.

## 16. Profile/settings

M10 onboarding visibly includes an EN language affordance; the language menu and Arabic option were not opened or verified. No full settings destinations were inspected. Our Profile has many unlinked rows and no language control. **Recommendation — Investigate:** pre-auth language access, preference persistence, destination contracts and account/security grouping. Do not claim Lightyear supports Arabic from the EN label.

## 17. Onboarding

**Product/pattern — M06/M10:** staged data collection, validation-dependent Continue, country/identity choices in Revolut; Lightyear shows password requirements and an optional biometric step. **Problem:** explain and sequence setup requirements. **Strength:** focused steps and visible criteria. **Weakness:** Singapore identity methods and UK protection language are jurisdiction-specific; neither is a UAE requirement. **Beginner:** needs purpose and help. **Experienced:** needs efficient return/resume. **UAE:** identity/NIN/broker eligibility must be agreed with domain owners; do not copy Singpass, foreign coverage claims or assume UAE Pass integration. **RTL:** language must be available before comprehension-dependent consent. **Recommendation — Adapt** staged explanation; **Investigate** exact requirements and recovery.

Designer learning: a familiar pattern does not transfer its legal or identity assumptions.

## 18. Empty states

M07 includes an updates-empty message describing when content will appear, and query-specific no results with a recovery suggestion. **Strength:** explains absence; **risk:** instrument requests imply a service. **Recommendation — Adapt:** distinguish no saved items, no matching query and unavailable data. Figma has empty-watchlist/no-results specimens; connect triggers and recovery after approval. Translate and test concise Arabic recovery copy.

## 19. Loading states

No investment-app loading sequence was verified. Mobbin's own skeletons are not evidence about a referenced app. **Recommendation — Investigate:** first load, period change, refresh and submission separately. Our loading-portfolio specimen alone does not prove state coverage. Both audiences need to know whether existing values are stale while refresh runs.

## 20. Error states

Observed: M02 invalid minimum and M07 no matching query. Not observed: offline, API timeout, session expiry, rejected/partial orders or stale feeds. **Recommendation — Adapt** local validation; **Investigate** recovery and reconciliation. Keep existing order-failed/offline specimens but do not call their behavior operational. Error copy must identify the problem and safe next step in both languages.

## 21. Arabic/RTL observations

No Arabic financial screen was inspected in Mobbin. No RTL quality claim is made about Revolut or Lightyear. DFM's official App Store listing declares English and Arabic, making it a candidate for a later direct bilingual walkthrough; listing metadata does not establish RTL quality. See [DFM listing](https://apps.apple.com/ae/app/dfm-dubai-financial-market/id997641752) and [localisation strategy](/trading/research/localisation-and-rtl-strategy/).

Proposed treatment: **Mirror** structural navigation, back arrows, logical padding and text alignment. **Do not mirror** logos, ticker character order, numeric digits or the meaning of gain/loss. **Special handling** for currencies/signs/percentages/dates, mixed company names, chart chronology, input keyboards, bottom sheets, validation and screen-reader order. These are testable recommendations, not an observed Mobbin RTL implementation.

## Comparison with Amanah and prioritised gaps

Figma links use existing audit IDs. Priorities below are proposed research/design priorities, not an approval to implement.

| Area | Current Figma evidence | Mobbin evidence | Confirmed intent / UAE constraint | Gap and recommended next test | Priority |
| --- | --- | --- | --- | --- | --- |
| Navigation | Five destinations; Activity under Portfolio | M01 labelled global navigation vs contextual detail | Mobile; both audiences | Preserve structure; test Activity retrieval in both languages | P2 |
| Home | Strong portfolio anchor; 17 px bottom safe-area overlap on Home 1082:727 | M05 dominant value, contextual actions | Mobile usability | Fix overlap in a later approved correction pass; verify on real device | P1 |
| Search | Browse link, no query behavior | M07 recently viewed → results → no results | ADX/DFM + bilingual intent | Prototype name/ticker/venue queries and no-results recovery | P1 |
| Stock detail | Metrics/explanation exist; DFM + Apple examples, no ADX specimen | M01 tabs; M08 market status | Two venues; live data intended | Test price/source/time/status comprehension using an ADX and DFM example | P1 |
| Chart | Line and period controls; no change reaction/tooltip verified | M04 optional chart-type settings | Data periods/entitlement unknown | Specify range, units, reference, selected-point and unavailable state first | P1 |
| Comparison | Missing | No comparison inspected | Candidate P-03; release timing unknown | Clarify scope; benchmark a complete comparison task before design | P2 |
| Watchlist | Linked add/remove specimens | Preview/bookmark observed only | Low-commitment monitoring | Validate feedback, undo, persistence and venue identity | P2 |
| Portfolio | Value, line, allocation bars; illustrative data | M09 separates cash; M10 marks unavailable performance | Trustworthy live-data intent | Define cash-flow-adjusted return and missing-value contracts | P1 |
| Buy/review | Detail → amount → review → pending; fee rows exist | M02 inline validation + fee breakdown | Execution unknown | Keep conditional; test fee comprehension and stale-quote review | P0 dependency |
| Sell | Missing | M03 available quantity, shortcuts, net-credit review | Brokerage/positions unknown | Confirm scope and net-proceeds rules before design | P0 dependency |
| Order states | Pending and failed specimens; no full lifecycle | Executed only inspected | Broker event authority unresolved | Map status/retry/partial fill with integration owner | P0 dependency |
| Profile/language | Most rows unlinked; language missing | M10 pre-auth EN affordance only | English + Arabic required | Define destinations and language persistence; test discovery | P1 |
| Arabic | No Arabic specimens/styles evidenced | None observed; DFM lists both languages | Confirmed RTL intent | Paired key journeys + mixed-script QA; do not delay research for code | P1 |

### What the existing Figma already does well

Reusable components and tokens, 440×956 framing, five-destination navigation, linked watchlist/buy journeys, explanatory stock content, visible fee review, separate pending receipt, line charts and horizontal allocation bars provide useful foundations. This research does not justify wholesale replacement. The priority is task/state completeness, financial context and bilingual comprehension.

### What to reject or defer

Reject copying foreign regulatory claims, identity providers, prices, fee amounts, fractional-share eligibility, promotional popularity or repeated-trade encouragement. Defer candlesticks, custom dashboards, alerts and instrument-request services until need/data/ownership is validated. Do not add features to compensate for unconnected existing controls.

## Learning topic for this review: evidence-based pattern adaptation

**Meaning:** extract the user problem and mechanism from a reference, then evaluate it against our users and constraints. **Why/when:** during discovery, before committing to wireframes or changing navigation. **Project example:** M07 shows a full search state sequence, whereas our prototype's search only leads to browse. The correction to investigate is retrieval/recovery behavior, not copying Lightyear's layout.

**Professional deliverable:** evidence ID → observed behavior → our gap → hypothesis → test → decision. Example hypothesis: displaying company name, ticker and exchange will help both groups identify the intended security. Test Arabic and English name/ticker queries, a repeated identifier across venues, and a no-match query. Record correct selection, hesitation, recovery and explanation of exchange identity. Targets must be agreed after baseline testing, not invented as achieved metrics.

**Exercise for the learner:** annotate our search journey with its entry, query, loading, result, no-result, unavailable and exit states. Mark which are Figma evidence and which are recommendations. Explain why no results and network failure need different messages.

**Interview framing:** “I compared a captured search journey against our prototype and found a behavioral gap. I proposed bilingual, exchange-aware search states, then defined a comprehension test. I separated observed patterns from approved requirements and working implementation.”

## Remaining research and review gates

1. Complete a second-source comparison, watchlist, history/settings and chart touch-interaction sample. Search availability must be verified per app; do not list uninspected products as benchmarked.
2. Inspect rejected, cancelled, partial-fill, stale-data, offline and expired-session examples where available. Lack of a Mobbin capture does not establish absence in a product.
3. Directly inspect DFM Arabic/English screens and validate mixed-script conventions with Arabic readers. Published language support is only a lead.
4. Resolve trading mode, broker/legal owner, data provider/entitlement and supported securities; source discovery remains a parallel dependency.
5. Review hypotheses and provisional requirements with the stakeholder before UX architecture/wireframing. Research does not authorize design changes.
