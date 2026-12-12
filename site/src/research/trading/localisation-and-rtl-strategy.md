---
title: "English and Arabic / RTL Strategy"
group: "Visual and bilingual design"
order: 0
---

Audit date: 28 November 2026. **Confirmed product requirement:** mobile app in English LTR and Arabic RTL. **Implementation status:** unknown because the application source and runnable build are unavailable. **Figma evidence:** zero Arabic text nodes among 1,151 text nodes inspected across the active mobile screens, state screens, components, tokens, accessibility and handoff pages; no language control was found on Profile. All 17 local Amanah text styles use DM Sans; no Arabic type style or Arabic screen specimen was found. The Figma accessibility board mentions Arabic/RTL, but that is documentation, not a bilingual implementation.

## Product rules to validate before implementation

| Area | Proposed rule | Evidence / open decision |
| --- | --- | --- |
| Language resources | Keep English and Arabic strings in central translation resources; identify missing keys in build/QA | Code architecture unknown |
| Layout direction | Mirror structural navigation, back/forward affordances and start/end alignment for Arabic | No RTL Figma specimen; test with real Arabic content |
| Financial direction | Keep ticker symbols, ISINs, prices and time series semantically ordered; do not reverse chronology merely to mirror layout | Mixed-script and chart behavior needs design review |
| Formatting | Format currency, percentages, dates and digits using locale-aware rules with explicit currency and market context | Decide Arabic numeral preference and AED display with stakeholders; test negative values |
| Text | Select and test an Arabic-capable type family, weight range and line heights; allow label expansion/wrapping | Existing styles are DM Sans only |
| Input | Support Arabic and Latin search terms, tickers and mixed-direction company names; set input direction according to content | Search is static in Figma |
| Preference | Provide a discoverable language control and persist the chosen language per approved account/device behavior | No Profile language control observed |
| Accessibility | Announce language changes, amounts, gains/losses and chart summaries correctly in both languages | Runtime screen-reader behavior unverified |

## Screen-level QA matrix

Review Home, Markets/search, stock detail/chart, watchlist, order amount, review, pending receipt, Portfolio, Activity, Profile and all recovery states separately in English and Arabic. Check 440×956 plus smaller supported devices once the actual mobile stack is known. For each screen record text clipping, mixed-script order, touch-target direction, navigation, numbers/dates/currency, chart chronology, focus/reading order and spoken output.

## Supporting guidance

W3C recommends setting the base direction at the structural level and using logical start/end layout properties, with appropriate isolation for mixed-direction text. Unicode CLDR documents locale-aware number and currency patterns and notes bidirectional formatting issues. These are implementation references, not proof of compliance. [W3C direction guidance](https://www.w3.org/International/questions/qa-html-dir.en), [W3C mixed-direction strings](https://www.w3.org/International/articles/strings-and-bidi/index.en.html), [Unicode CLDR number/currency patterns](https://cldr.unicode.org/translation/number-currency-formats/number-and-currency-patterns).

## Next design artifact

Prepare a mirroring specification and bilingual task/content test plan from existing Figma evidence now. Source availability is not a prerequisite for this research. Create paired screen specimens only after stakeholder review authorizes the design phase. Validate with Arabic readers before approving high-fidelity changes.

## Research extension — 28 November 2026

The DFM app's official developer listing declares English and Arabic. That makes it a useful local reference candidate, but no direct Arabic app walkthrough has occurred and RTL quality is unverified. Lightyear's Mobbin onboarding capture shows an EN affordance; its menu and Arabic support were not verified. Do not equate a language label with bilingual coverage. [DFM developer listing](https://apps.apple.com/ae/app/dfm-dubai-financial-market/id997641752).

Apple's platform guidance distinguishes layout mirroring from numeral order and asks number-focused products to consider locale conventions. It supports logical leading/trailing alignment and context-sensitive icon treatment. It does not select Amanah's Arabic digit preference or financial chart convention. [Apple RTL guidance](https://developer.apple.com/design/human-interface-guidelines/right-to-left), [W3C bidi strings](https://www.w3.org/International/articles/strings-and-bidi/index.en.html).

The following is a **proposed test specification**, not observed Arabic behavior in Mobbin:

| Treatment | UI element | Amanah example / test |
| --- | --- | --- |
| Mirror | Global navigation order and back/forward affordances | Home at logical start; Back points toward previous hierarchy; maintain logical focus/reading order |
| Mirror | Row alignment, field labels, modal and bottom-sheet content | Start/end padding remains 24 px at the page grid; long Arabic labels must wrap without hiding actions |
| Do not mirror | Logos, neutral icons, ticker character order, numeric digits | Preserve ENBD as an identifier; do not reverse 124,580.40; an upward gain arrow remains upward |
| Special handling | Price, currency, minus sign and percentage | Test illustrative AED 124,580.40 and −1.98% inside Arabic sentences; use locale formatting and bidi isolation, never string reversal |
| Special handling | Company name + Latin ticker + venue | Test Arabic company name followed by ENBD and DFM with punctuation and line wrapping; pronunciation must remain understandable |
| Special handling | Charts and period selectors | Proposed chronology stays consistent; UI labels/read order adapt. Validate drag direction, axis labels, dates and selected-point announcement with Arabic readers |
| Special handling | Search | Arabic company name, Latin ticker and mixed query; input direction follows content without reordering the result identity |
| Special handling | Amount/quantity forms | Numeric keyboard, decimal separators, paste, negative values and inline validation; distinguish invalid syntax from insufficient funds |
| Special handling | Dates, order references and status | Locale-aware visible date plus exchange timezone; isolate immutable order reference; distinguish pending from executed in translation |
| Special handling | Tabs, sheets, dialogs and errors | Test expansion, dismiss/back behavior, keyboard avoidance, focus return, language announcement and recovery copy |

Stakeholder/native-reader decisions still needed: numeral convention, AED presentation, approved terminology, language persistence and timestamp format. Draft vocabulary such as شراء (buy), بيع (sell), الكمية (quantity) and الرسوم (fees) requires financial-language review; it is not a compliance-approved glossary.
