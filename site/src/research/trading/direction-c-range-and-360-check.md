---
title: "Direction C correction pass — signed values, price history, 360 check"
group: "Visual and bilingual design"
order: 5
---

4 December 2026 · Design-Practice approval page. This is a bounded Figma exploration update, not an implementation or market-data verification.

## Figma review links

- Direction C review page
- Price history component set
- 360 check section
- 440 review: EN Home · EN Stock Detail · AR Home · AR Stock Detail

## Signed financial changes

The EN and AR Home and Stock Detail specimens display a single visual line in this order: leading sign, official Dirham symbol, amount and signed percentage, for example `+⃃ 0.18 (+1.47%)`. The sign, symbol and numeric run share the existing investment-positive semantic colour. The Arabic numeric amount and percentage use a separate LTR run with Western digits; the percentage reads `+2.01%`. Context such as “Previous close” and its Arabic equivalent is on a separate line. The Arabic watchlist's symbol–digit spacing is now 8 px. Arabic DFM index movement has its signed number and percentage in one LTR line with the comparison basis separately below it; index points do not carry a currency symbol.

The specimens show sample positive changes. Loss and flat examples were not added in this pass, so their colour bindings and bidi behavior still need a dedicated state check before promotion to a production component.

## Price history architecture

One local `Price history` component set has `Range=1D`, `1W`, `1M`, `3M`, `1Y`, and `5Y` variants. Each variant contains its chart, range-specific title and date labels, and a six-chip row with exactly one selected chip. The EN and AR 440 Stock Detail screens use the `1M` variant as an instance. Arabic text overrides keep chronological chart order and Western digits. The ten superseded separate range-detail frames were removed; the component set is the review surface for all six states.

Each range now has a distinct illustrative price path and y-axis scale: 1D 12.26–12.46, 1W 12.00–12.60, 1M 11.40–12.60, 3M 11.60–13.20, 1Y 11.00–14.00, and 5Y 7.00–15.00. All six end at the same illustrative current price of 12.40, and each retains its `Sample` date/source label. These are **not** verified historical datasets. No `On tap → Change to` reactions were added; the stakeholder will connect those interactions. Chart-range taps and data updates are therefore not claimed to work yet.

## Small pre-validation correction

All visible signed-change groups now keep the period on the same line as the value: `+⃃ 2,450.20 (+2.01%) · Today` in English, with `اليوم` in the same aligned line in Arabic. The sign directly adjoins the official Dirham symbol. The amount and percentage remain one isolated LTR numeric run on Arabic screens, and the sign, symbol, numbers and period share the positive semantic colour. Compact security rows show their signed daily percentage and period together; EN prices pack the symbol next to the number instead of leaving a separate visual column. Index movements show the daily period inline, while the previous-close comparison basis remains separately legible.

The eight core 440 screens and their eight 360 specimens were visually rechecked for one-line movement, symbol placement and clipping. No period line wrapped or clipped in the inspected renders. The 360 Arabic Stock Detail company name still wraps naturally to two lines. The sample set contains gains only, so negative and flat signed lines remain unvalidated states rather than claimed completed variants.

## 360 check

All eight Direction C core screens were duplicated at **360 × 956** inside the separate `360 check` section: Home, Markets, Search and Stock Detail in EN and AR. Their 440 × 956 sources remain at the review size. The 360 copies use 24 px horizontal margins and 312 px content width. Fixed-width two-button rows, search internals, source-context text and the detailed price chart were adjusted in the 360 specimens. Those specimen-only nested instances were detached where Figma prevented width overrides; the 440 source component instances remain intact.

| Screen pair | 360 observation after correction |
| --- | --- |
| Home EN/AR | Portfolio value and signed movement fit inside the white card; index rows and watchlist price fit. The watchlist continues below the visible viewport and remains in the scroll area. |
| Markets EN/AR | Venue buttons and market-state information fit. The Arabic index movement remains one signed LTR line, followed by its Arabic comparison context. |
| Search EN/AR | Query text, search icon, filter buttons and result rows fit. No horizontal clipping observed in the rendered specimens. |
| Stock Detail EN/AR | Chart plot, three price ticks, dates and all six range chips fit at 360. The Arabic company name wraps naturally to two lines. Lower actions continue through the scroll viewport. |

Visual inspection was performed on all eight 360 specimens and the four 440 screens linked above. This does not validate dynamic type, live data, native RTL input, assistive technology or a running mobile build.

## Portfolio destination

The Direction C Home portfolio surfaces in EN and AR have **no prototype reaction**. The AR layer was renamed `Portfolio surface / unlinked` so the layer name does not imply a working route. Keep both unlinked until a Direction C Portfolio screen exists and its destination is reviewed. The 360 copies are also unlinked.
