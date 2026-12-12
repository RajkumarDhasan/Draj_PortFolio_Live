---
title: "Data Visualisation Strategy"
group: "Architecture and interaction"
order: 5
---

Existing Figma views use line charts for stock and portfolio change over time and horizontal bars for portfolio allocation. The observed allocation view has 45% UAE stocks, 30% US stocks, 15% ETFs and 10% cash, presented as illustrative case-study data. No active pie or donut view was found among primary screens.

| User question | Current encoding | Gap |
| --- | --- | --- |
| How did a stock change over time? | Line, price, 1M title and date anchors | 1D–5Y control is static; no tooltip or selected-point value evidenced |
| How did my portfolio change? | Line, current value and date anchors | Calculation, contributions/withdrawals and period behavior unknown |
| How is money allocated? | Horizontal bars and percentages | Category amounts and valuation time/source need verification |
| How do two stocks compare? | No comparison view | RSD scope and comparable metric definitions unknown |

The Figma reference board explicitly labels every quote, portfolio value, reference and market move as illustrative. The eventual product must carry source, as-of time, currency and delay near decisions; charts need accessible text summaries. Do not add candlesticks or extra metrics without a user question and data contract.

The stakeholder has confirmed **live ADX and DFM data as an intention**, not as an implemented feed. Official ADX and DFM sources distinguish delayed public data from real-time access. Before chart interaction is designed as operational, verify provider entitlement and available historical periods. Arabic layout should mirror surrounding controls without reversing time chronology. See `uae-market-research.md`, `02-market-data-and-integration-audit.md` and `06-localisation-and-rtl-strategy.md`.

## Mobbin evidence and proposed tests

Revolut's captured chart-settings flow offers line/candlestick selection and explains that buy/sell markers apply to the line chart only (M04 in 07-mobbin-pattern-research.md). This is evidence of progressive disclosure and a communicated dependency, not proof that Amanah needs candles. Scrubbing, crosshair, zoom, volume and comparison were not verified. Lightyear's captured portfolio shows period context and cash separately; a holding-performance list marks some values unavailable. These support candidate tests for period comprehension and missing-data treatment, not assumptions about return calculations.

Before approving chart changes, specify: user question; source/entitlement; currency; date range and timezone; frequency; price adjustment; reference value; missing intervals; and accessible summary. Proposed comparison should align periods and definitions rather than compare raw prices with incompatible scales. Keep the current line and horizontal-bar approach; no pie/donut or decorative chart is introduced. Financial chart chronology is an explicit proposed convention to validate with Arabic users, not a universal rule inferred from RTL mirroring guidance.
