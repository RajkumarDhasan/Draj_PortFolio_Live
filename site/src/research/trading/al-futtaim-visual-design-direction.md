---
title: "Al-Futtaim Fintech Visual Design Direction"
group: "Visual and bilingual design"
order: 3
---

28 November 2026 · **Baseline audit plus approved exploration update.** The original audit below was read-only. A subsequent bounded Figma exploration is now recorded in document 29; application and original design screens remain unchanged.

Authority: the latest stakeholder instruction preserves the existing project identity. Mobbin supplies interaction evidence, not styling. The file currently names its system **Amanah**; this document treats it as the existing project system, not as proof of an externally certified corporate brand library. No name, logo, palette or English typeface replacement is proposed.

## Existing system — verified read-only in Figma

Inspected variable aliases, 17 text styles, effect styles, active component/chart inventories and sampled constructions. Visually inspected Home and ENBD detail. This is a sampled visual-system audit, not exhaustive conformance testing.

### Colours and semantic roles

Primitive → Semantic → Component aliasing exists. Semantic and Component collections have Light/Dark modes; Measures is a separate collection. Values below are Light unless stated otherwise.

| Role | Current token / value | Proposed treatment |
| --- | --- | --- |
| Brand | `color/brand/primary` → blue/500 **#009EE2** | Preserve; no competitor colour imported |
| Primary action | `color/action/primary` → **#009EE2** | Preserve mapping pending separate brand decision |
| Action label | `color/action/text` → ink/900 **#111827** | Reuse intended semantic binding; sampled button text currently overrides it |
| Secondary action / links / information | blue/700 **#006B99**; white secondary surface with blue border | Preserve coherent distinction through treatment and label |
| Existing accents | yellow/500 **#FFC72C**, yellow/100 **#FFF4D0** | Preserve palette; do not globally reassign roles in this pass |
| Background | **#F9F8F8** | Preserve |
| Surface / elevated | **#FFFFFF** | Preserve; elevation is separate from fill |
| Secondary / blue-tinted surface | **#F3F4F6** / **#F3F8FD** | Preserve restrained contextual use |
| Border / divider family | **#E5E8EC** | Preserve subtle grouping; not a sole essential focus cue |
| Primary / secondary / tertiary text | **#111827 / #364152 / #667085** | Preserve hierarchy; important prices use primary text |
| Positive / success | green/700 **#16734B** | Add sign/arrow and explicit meaning; no colour-only status |
| Negative / error | red/700 **#A84343** | Distinguish investment loss from an input error through labels |
| Warning | amber/700 **#946111** | Explain condition and recovery |
| Neutral | ink/700 **#364152** | Explicit unchanged/unavailable labels; unavailable is not zero |
| Disabled | text/disabled → **#667085** | Label why progression is blocked where needed; full disabled treatment needs audit |
| Focus | focus/ring → **#006B99** | Existing token; button set lacks a named focus variant |
| Selected | nav/active → text/link **#006B99**; chart/selected → action/primary | Preserve existing semantic structure; specify selected outline/label as well as fill |
| Primary chart | **#009EE2** | Preserve; verify essential marks against their actual surface |

Other existing blue primitives include #003365, #003F7E and #E5F0FB. Dark-mode aliases exist, but a full Dark specimen/contrast audit has not been completed. Success/positive resolves to blue in Dark mode; explicit labels remain essential.

**Decision-history conflict:** earlier direction specified #004F9E brand and yellow actions; current brand/action variables use #009EE2. Home's Add money instance additionally uses legacy `Collection 1 / Color/Brand color/Dark` (#F9DC5C), rather than Amanah yellow/500. The latest preservation instruction means retain the current appearance for now. Do not silently restore the earlier palette, remove yellow overrides, or certify either mapping as the final corporate standard. A later token-ownership decision must precede palette-wide changes.

### Typography

All 17 local styles use **DM Sans**. Keep the English system. Style sizes/line heights in px:

| Group | Existing styles |
| --- | --- |
| Headings | Display 40/48; H1 32/40; H2 24/32 (Bold); H3 20/28; H4 18/26 (SemiBold) |
| Reading | Body Large 18/28; Body 16/24; Body Small 14/20; Caption 12/16 (Regular) |
| Controls | Label 14/20; Button 16/24 (SemiBold) |
| Financial | Hero 40/48; Portfolio 36/44; Price 30/38; Percentage 14/20 (SemiBold); Currency 18/26; Market Value 16/24 (Medium) |

Reading/control styles use −0.2 px tracking; financial styles use zero. Dedicated numeric styles do not prove tabular-number OpenType settings. Arabic pairing, glyph coverage, weight matching, line height and numeral conventions remain extension work; do not apply Latin tracking indiscriminately to Arabic.

### Layout, components and iconography

- Frame **440×956**; page margins **24**; usable width **392**. Spacing: 4/8/12/16/20/24/32/40/48/64. Gutter 16; minimum touch token 44.
- Existing shell tokens: top safe 24, header 64, content 756, navigation/action region 80, bottom safe 32. These sum to 956; they are a design specimen, not universal device insets.
- Radius: 4/8/12/16/24/999; card 16; button 14. Preserve 14 rather than normalising it to a newly invented scale.
- Header has five variants; bottom navigation has five active destinations. Buttons have Primary/Secondary/Tertiary/Destructive × Default/Pressed/Disabled/Loading/Success. Sample button is 56 px high with 20 px side padding and centred 16/24 text.
- Search and amount inputs each have six states. Search sample: 392×52, radius 12, 16 px side padding. Stock cards: six size/movement combinations, white fill, subtle border, radius 16 and 16 px padding.
- Existing portfolio balance, section headers, market context, transaction/settings rows, notices, contextual banners, order summary and fee breakdown should be reused.
- Chart library includes line/bar/sparkline/area/scatter; mobile line has Stock/Portfolio/Holding contexts; a comparison-bar component already exists. **A comparison component is not a complete stock-comparison journey.** Six period variants exist (1D/1W/1M/3M/1Y/5Y). No separate tab component was found in the inspected active component page; distinguish timeline control from content tabs.
- Icons are reusable 24 px components; sampled home vector uses 1.8 px rounded stroke/caps/joins. Keep this approach; further asset-wide consistency remains unverified.
- Elevation styles: None; Subtle y2/blur8/5%; Card y4/blur16/7%; Floating y8/blur24/11%; Modal y16/blur32/16%. Sample cards/buttons have no shadows. Keep elevation exceptional.

## Keep

The existing palette and semantic tiers, DM Sans hierarchy, financial styles, page grid, spacing/radius scale, line-icon approach, reusable header/navigation, white surfaces, restrained borders, line charts and horizontal allocation bars. Keep five primary destinations. Preserve useful explanatory content and the submitted/pending distinction. No pie/donut, competitor fonts or new brand assets.

## Improve — proposed, not applied

1. **Repair bindings rather than recolour the brand.** Main primary button `1080:248` uses white surface token `1037:368` for its label despite the dedicated dark label chain. White/#009EE2 is approximately **3.005:1**; intended #111827/#009EE2 is **5.904:1**. Propose rebinding to existing button/primary/text, then audit variants/instances. This is an accessibility correction, not a new palette. Normal text requires 4.5:1 under [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
2. **Normalise shell geometry.** Home has 64 px status + 51 px header, nav y859–939 and indicator y922–956: 17 px overlap. Propose one inset-aware shell with a reserved bottom area, preserving the 440×956 artboard. Device-specific status-bar/inset fidelity must be tested, not assumed from blank padding.
3. **Clarify financial context.** Detail already says “Market open · Data delayed 15 min.” Keep both concepts but make their independent states, timestamp and source explicit. Add selected-point value/time and range context to existing chart patterns.
4. **Audit boundaries and states.** #009EE2 on white measures about 3.005:1 for essential chart marks, close to the 3:1 threshold; verify actual opacity/background and selected focus. #006B99 on white is 5.894:1. Do not round failing pairs up. See [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).

## Extend — reuse first

| Needed behavior | Existing base | Minimal proposed extension |
| --- | --- | --- |
| Market phase + quote freshness | Market context / Notice | Independent text/status fields; as-of/source; no invented live feed |
| Bilingual stock header/results | Stock card / identity row / Search | Venue/name/symbol hierarchy and locale-aware content |
| Range changes and selected chart point | Line / timeline | Interaction/state contract, tooltip and accessible summary |
| Comparison | Comparison bar / metric rows | Two-instrument selection and aligned metric table before extra charts |
| Sell net proceeds | Fee breakdown / order summary | Gross, charges and net-credit labels; broker-dependent rules |
| Arabic/RTL | Existing tokens and typography roles | Arabic text styles, logical alignment and paired states; retain English styles |
| Focus and feedback | Buttons / notices | Extend existing state model if a verified gap requires it; avoid parallel button families |

No component or token is approved for creation by this table alone. Inspect usage and properties before implementing an extension.

## Avoid

Competitor branding, arbitrary blues/purples, glowing charts, card-within-card overload, oversized pills, decorative gradients, random shadows and colours as the only status signal. Do not hide source/fees to reduce density or add advanced tools before their data and user need are known. Do not claim brand certification, live integration or accessibility compliance from Figma.

Next review: [proposed UX architecture](/trading/research/ux-architecture-proposal/) and [low-fidelity structures](/trading/research/low-fidelity-structural-recommendations/). Approval requested is structural; palette migration and trading implementation remain separate decisions.

## Approved exploration — original product language

The stakeholder subsequently approved the bounded foundation and requested three directions across four core screens, plus a bilingual recommendation. See [29-foundation-design-explorations.md](/trading/research/foundation-design-explorations/) for the actual Figma links, evidence, evaluation and approval scope.

Recommended language: **Connected context**. A personal-value anchor introduces the experience; venue and source context establish what the data means; clean financial rows enable scanning; deeper research follows an explicit user question.

- **Rhythm:** 24px grid, 24px section spacing, compact 4–8px relationships inside data groups. Density comes from grouping rather than smaller text.
- **Containment:** white surface for the personal balance; open lists for comparisons; pale information surface for market/freshness context. No universal card wrapper or nested-card system.
- **Typography:** existing DM Sans roles; numbers lead only when they answer the screen's primary question. Arabic explores Noto Sans Arabic without replacing English styles. No arbitrary new display scale.
- **Colour:** existing semantic aliases retained, including #009EE2 brand, #006B99 information/link and #F9F8F8 canvas. Signed movement plus text communicates gain; colour reinforces meaning. No silent migration to earlier #004F9E/yellow roles.
- **Chart language:** thin bound blue series, explicit currency/time/scale, restrained reference line. Arabic labels adapt while chronology remains intact. No gradients, glow or pie/donut.
- **Icons:** reuse the existing family. Reverse directional back behavior; retain search, portfolio and other non-directional meanings.
- **Status language:** market phase and quote freshness remain two fields. “Sample” is explicit. A closed market does not prove a quote is fresh or delayed.
- **Interaction:** stable global destinations; contextual back; explicit search entry/result/recovery; progressive research disclosure. Concept links do not claim backend behavior.
- **Motion proposal:** immediate feedback for selection; brief, interruptible transitions for navigation; preserve scroll on return where appropriate; respect reduced-motion settings. No gain celebration or animated urgency. Timing has not been validated on a device; current bounded walkthrough uses immediate transitions.

Keep the original system; promote only the selected and validated local extensions. Avoid treating exploration-only RTL duplicates as a finished multilingual library. The long-term component model should share logical content properties while varying locale-aware layout.
