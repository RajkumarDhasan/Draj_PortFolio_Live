---
title: "Foundation design explorations — review package"
group: "Visual and bilingual design"
order: 4
---

28 November 2026 · **Design exploration, awaiting direction approval**

**4 December 2026 restoration note:** The original `1184:*` links below did not resolve in the live Design-Practice file. The approval page contained only its read-first frame, local components and decision frame. The 19 exploration frames have now been **reconstructed as top-level frames on that same page**. Their new node IDs are listed below. This restores reviewable visual evidence, not the original node identity or a verified interactive prototype. No direction or design-system migration has been approved.

The stakeholder approved the bounded foundation proposal and requested three genuinely different directions before a complete redesign. This pass creates editable Figma explorations in the existing file. It does not replace the application, existing screen library, navigation architecture, trading flows or global tokens.

## Open the work

The bounded Direction C signed-value, Price history and 360-width correction pass is documented in [31-direction-c-range-and-360-check.md](/trading/research/direction-c-range-and-360-check/). Ten separate EN/AR range-detail screen clones were replaced by one six-variant component set; prototype range interactions remain for the stakeholder to wire.

- Review page
- A — Daily brief: Home · Markets · Search · Stock Detail
- B — Research workspace: Home · Markets · Search · Stock Detail
- C — Connected context, English: Home · Markets · Search · Stock Detail
- C — Connected context, Arabic: Home · Markets · Search · Stock Detail
- Search states: Entry · No results · Connection error

Deliverables: 12 English core explorations (three directions × Home, Markets, Search, Stock Detail), four Arabic C specimens and three English search continuation states. **All 19 restored frames are 440 × 956.** The reconstructed frames are reviewable compositions; prototype links from the lost nodes have not been restored or verified. Search entry uses a labelled example query; it is not a functioning text-search backend.

## Evidence boundaries

| Evidence | What it establishes | What it does not establish |
| --- | --- | --- |
| Existing Figma audit | Original 31 primary + eight edge screens; local variables/components; observed gaps | Running application behavior |
| Current exploration | Editable compositions, explicit layout structure and bounded prototype links | Production readiness, real search, actual chart gestures or feed integration |
| Mobbin M01–M10 in document 07 | Visible Revolut/Lightyear patterns in captured versions | Proven task performance, complete competitor coverage or UAE applicability |
| Confirmed intent | ADX + DFM, English + Arabic, mobile-only, two experience levels | Brokerage, feed entitlement, legal authorization or execution |
| Official exchange research | Domain constraints and terminology described in the cited sources | An operational market-status service or verified quote connection |

Financial figures, index values and chart observations are **sample data**, including “closed” scenario states. They are not current market assertions. No real financial action is connected. The existing system is named Amanah in Figma; this is an Al-Futtaim project direction, not a claim of certified corporate brand assets or an official launched product.

## Three meaningful directions

| Screen | A — Daily brief | B — Research workspace | C — Connected context |
| --- | --- | --- | --- |
| Home | Market narrative and index context before personal balance | Portfolio value followed by immediate search and compact watchlist | Contained personal balance, two next actions, venue context, then relevant holdings/watchlist |
| Markets | Sector-led explanation and curated research entry | Dense quote list, venue/sort controls and column headings | One clearly selected exchange, its index and session context, then company exploration |
| Search | Guided market browsing and recent research before a query | Immediate ticker/company results with minimal explanation | Explicit result identity, cross-exchange scope and a clear recovery path |
| Stock Detail | Company understanding before price history | Compact snapshot, chart and direct financial metrics | Snapshot → independent market/freshness context → scaled performance → optional research/actions |
| Interaction emphasis | Read, understand, then browse | Scan, filter, inspect | Orient, choose a question, then investigate |
| Density / surface philosophy | Editorial sections, little containment | Tightly grouped data rows | One meaningful white personal-value surface; open market lists and quiet contextual tint |
| Main trade-off | Personal relevance and chart access fall lower | Vocabulary and simultaneous options burden beginners | Requires disciplined disclosure and clear routes into deeper metrics |

These are hierarchy and interaction hypotheses, not three colour schemes. All retain the same existing identity. A/B remain comparison concepts; their visible controls are not all wired.

## Recommendation — C, Connected context

**User benefit:** the default experience answers “how am I doing?” without hiding the two local markets. A result identifies company, symbol and venue; detail separates the quote from the market session and freshness. Experienced users can scan stable numeric rows and continue into deeper analysis without a separate application.

**Business benefit:** a single bilingual component language can support both audiences and both exchanges, reducing divergent product branches. This is an expected maintenance and comprehension benefit, not a measured conversion claim.

**Financial UX benefit:** status and freshness are independent; sample labels appear near financial values; signed movement identifies direction; price history has currency, dates and scale. The exploration offers research/watchlist actions and makes no unsupported execution promise.

**Al-Futtaim appropriateness:** restrained surfaces, existing blue information roles, existing DM Sans numeric hierarchy, purposeful containment and explicit financial language. The identity comes from a consistent information rhythm, not a competitor composition recoloured blue.

Use A's brief explanations where a concept is unfamiliar. Use B's efficient rows for experienced scanning. C governs the overall hierarchy; do not merge all three inventories into a larger dashboard.

### Expert evaluation, not usability-test scores

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Beginner orientation | Strong explanatory framing | Needs more contextual help | Essential context near the decision |
| Experienced scanning | More reading and scrolling | Strongest immediate density | Efficient lists with deeper investigation available |
| Personal versus market distinction | Market dominates Home | Home/Markets can feel similar | Clearest separation of purpose |
| Financial trust | Context strong; key data lower | Data visible; terminology burden higher | Source/status and decision layers explicit |
| Bilingual expansion | Long headlines consume height | Dense controls need expansion testing | Demonstrated in four Arabic specimens |
| Recommendation | Borrow explanation principles | Borrow compact comparison discipline | Advance to moderated validation |

No direction is called “best-performing”: no participant study has been conducted.

## Decision chain and multiple-reference reconciliation

| Current problem → user impact | Evidence / references | Al-Futtaim adaptation → expected outcome |
| --- | --- | --- |
| Existing Home module competition and safe-area overlap → orientation and final-content access suffer | Figma baseline; Revolut M05 balance hierarchy; Lightyear M09 separates portfolio and exploration | One personal-value anchor, independent market context, fixed shell and scrolling content → clearer first decision |
| Search behaves as a visual link → users cannot evaluate retrieval/recovery | Figma audit; Lightyear M07 query/results/no-results; Revolut's official stock-search entry documentation | Company + symbol + venue, explicit query, empty/error recovery → precise ADX/DFM selection without inventing instrument-request service |
| Stock detail mixes delayed quotes and session status → ambiguous interpretation | Figma sample; Revolut M01 layered research; Lightyear M08 market-status explanation; Robinhood documented detail/advanced-chart distinction | Snapshot and independent freshness block, followed by chart and optional depth → context before action |
| Existing chart period appears selectable but behavior is unverified → false interaction confidence | Figma audit; Revolut M04 chart settings; Robinhood documentation distinguishes basic/advanced charts | Preserve line-first model and existing timeline, add explicit sample scale and period. Touch/tooltip and real range changes remain validation work |

Supplemental published references reviewed on 28 November 2026:

- [Revolut stock-search entry](https://www.revolut.com/stocks/) describes accessing stocks through Invest and searching. It is published product guidance, **not a newly observed Mobbin sequence**.
- [Robinhood stock detail](https://robinhood.com/us/en/support/articles/viewing-stock-detail-pages/) documents chart and information sections. It is a supporting reference, not evidence that its hierarchy performs better.
- [Robinhood basic and advanced charts](https://robinhood.com/us/en/support/articles/using-candlestick-charts/) describes differentiated chart experiences. This does not justify adding candlesticks without our user/data requirements.

Observed Mobbin references and their limitations remain in [07-mobbin-pattern-research.md](/trading/research/mobbin-pattern-research/). Markets/discovery has narrower direct evidence than stock detail. No claim is made that four competitor Markets experiences were observed.

**Deliberately not copied:** competitor navigation destinations, typography, colours, exact layouts, asset styling, illustrations, analyst ratings, popularity-as-suitability framing, crypto scope, foreign market hours, brokerage rules or stock-purchase copy. No proprietary screenshot or branded asset is embedded in these frames.

## First-principles screen contracts

| Screen | Goal / decision | Essential → useful → advanced | Actions | Risk / feedback |
| --- | --- | --- | --- | --- |
| Home | Understand personal position and decide what needs attention | Value/change → market context/watchlist → detailed portfolio analysis | Search; portfolio; instrument | Unknown/stale portfolio valuation requires explicit treatment in the next state pass |
| Markets | Understand a venue and select a research subject | Venue/session/index → companies/sectors → filters and deeper market data | Venue selection; search; company | Ranking is not suitability; no live state asserted from this specimen |
| Search | Identify the intended security | Query/company/symbol/venue → current result context → filters | Open result; change/clear query; retry | Empty results differ from connection failure; never replace missing prices with zero |
| Stock Detail | Understand a security before deeper research | Identity/price/change/status/freshness → price history/metrics/company → advanced analysis | Save; company context; detailed financials | Price movement is not advice. Trading remains conditional, not silently enabled |

## Bilingual check

| Treatment | Demonstrated / specified |
| --- | --- |
| Mirror | Global navigation order, contextual back direction, search icon placement, text alignment, security identity/value column order, paired action order |
| Do not mirror | Chart time progression, price signs, digits within amounts, security symbols, exchange codes and non-directional financial icons |
| Special handling | Arabic company labels use Noto Sans Arabic; English/financial runs retain DM Sans where appropriate. Dates and range labels receive Arabic specimens without reversing time. Mixed code/name fields are separate layers |
| Financial formatting | The restored Arabic specimens use Western digits (0–9) across values, percentages, dates and range labels, following spec v0.2 §4.1. Currency treatment still conflicts with that spec and remains a decision item. |
| Remaining validation | Native Arabic wording, preferred digit system and official security names; bidi behavior in actual inputs; dynamic type; keyboard/IME; voice output; modal/sheet focus and reading order |

The Arabic specimens are design evidence only. They do not close the application's Arabic/RTL implementation unknown. Existing Profile language control is not silently added outside this scope.

## Design-system impact

| Treatment | Assets | Why |
| --- | --- | --- |
| Reused | Primitive/Semantic/Component/Measures collections, DM Sans styles, Home/Page/Back header, secondary buttons, Search, bottom navigation, timeline, original vector icons | Maintain established identity and component relationships |
| Extended locally | RTL versions of existing header/search/nav/timeline; price-chart scale and Arabic labels | Existing components lacked demonstrated bilingual layout and precise scale context |
| New, exploration-scoped | Open security row with editable identity/price/movement; source-context block with separate market/freshness properties | Support surface-less financial lists and distinguish two independent trust concepts |
| Proposed pairing | Noto Sans Arabic, available font verified | Test Arabic readability against existing Latin roles; no global font migration |
| Not changed | Existing main components/screens, global palette, original five destinations, trading implementation | Outside approval scope |

Local extensions live beside the review boards, not in a replacement global library. Their promotion/consolidation is conditional on selecting a direction. The new chart is a reusable component with editable vector geometry and bound chart-colour token. It is not a screenshot or a decorative approximation of live data.

## Layout, chart and review checks

- All 19 screen frames measured at 440 × 956.
- Shell: top safe area 24; header 64; content y=88/h=756; navigation y=844/h=80; bottom safe area 32. Content left/right padding 24; bottom padding 32; vertical overflow enabled. This is the existing design-frame convention, not a hard-coded runtime promise for every device inset.
- Content is clipped to its scroll viewport, not covered by navigation. A partially visible last section signals continuation; its final content can scroll above the bar.
- Main compositions use Auto Layout. Absolute positioning is limited to canvas arrangement, chart marks/axis and intentional geometry.
- No pie/donut charts, competitor raster assets or flattened screen compositions were introduced.
- Visual review of A/B/C overview and recommended English/Arabic detail views. Corrected RTL navigation/back/search positioning, selected DFM appearance and price-series geometry against its labels.
- Sample chart covers 28 October–27 November 2026. Tick values are 11.40, 12.00 and 12.60 AED; final plotted value 12.40, previous-close example 12.22. Daily change 0.18 / 12.22 = 1.47% rounded. Portfolio change 2,450.20 / 122,130.20 = 2.01% rounded.
- Original prototype routes were documented before the frames disappeared. Their links are **not verified on the restored nodes**. All restored controls remain structural proposals. Chart ranges and gestures are not claimed operational; watchlist persistence and backend search are unverified.
- Figma font checks found DM Sans/Noto Sans Arabic on inspected editable text; no reported missing fonts. This is not assistive-technology testing or WCAG certification.
- No application code was available or modified. No build, runtime, feed, authentication or execution test is claimed.

## Approval and next test

Approve **C as the foundation direction**, or request specific ideas from A/B before refinement. Approval would allow a bounded validation/refinement pass for these four experiences, not wholesale redesign or real trading.

Next test: ask beginner and experienced participants to find ENBD, identify its exchange, explain whether the quote is live, describe the selected historical period, and recover from an unsuccessful query. Repeat with native Arabic readers. Observe errors and comprehension before promoting exploration components into the main library.

## Designer learning — distinguish a direction from a variation

A design direction is a hypothesis about which question deserves priority and how the user reaches a decision. A colour variation retains the same hypothesis. Here A prioritises market understanding; B prioritises efficient retrieval; C connects personal relevance with trustworthy research context.

Exercise: hide the board titles and compare the first viewport of the three Home screens. Write the first question each answers and the important question each postpones. Then explain why C's trade-off fits both intended audiences.

Interview framing: “I compared three different information and interaction models while holding the visual system constant. I recommended a context-led model based on our user decisions and local-market requirements, then checked the structure in Arabic. I treated the recommendation as a testable hypothesis, not proof from competitor screenshots.”
