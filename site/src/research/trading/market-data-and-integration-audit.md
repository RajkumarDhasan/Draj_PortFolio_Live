---
title: "Live Market Data Audit"
group: "Discovery and market evidence"
order: 5
---

**Result:** live ADX and DFM market data is confirmed product intent, but no running application, source code, API configuration or provider agreement was available to verify implementation. Figma is a static prototype. Its reference board explicitly states that all quotes, balances, order references and market moves are illustrative. The visible “Data delayed 15 min” labels are prototype copy, not evidence of a connected delayed feed.

| Audit check | Current status |
| --- | --- |
| Provider and exchange entitlement | Unverified |
| API/WebSocket and refresh cadence | Unverified |
| Historical depth for 1D–5Y and other periods | Unverified |
| Quote timestamp, source and stale threshold | Unverified |
| ADX/DFM venue coverage | Confirmed intent; implementation unverified |
| FX conversion and portfolio valuation | Unverified |
| Market closure, suspension and holiday feed | Unverified |
| Network/API error and reconnection behavior | Static Figma specimens only |
| Accurate fee and order calculations | Illustrative Figma values only |

The next code audit must trace one displayed quote from provider response through normalization, cache/state, formatting, screen label and chart points. Test live, delayed, historical, sample and unavailable states separately. DFM and ADX public data can be delayed, while real-time access depends on provider/entitlement; see [DFM providers](https://www.dfm.ae/the-exchange/market-information/marketdata-providers) and [ADX data service](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-features).

## Brokerage and order integration discovery

No broker partner, third-party trading API, backend order route, investor-account link, order-status feed or order-authentication mechanism could be identified because there is no source to inspect. Figma has visual market-buy, review, pending, failed and funding screens; they do not establish real, paper or sandbox trading. **Execution model: unknown.** A market-data contract must be evaluated separately from a brokerage/order contract.

When source is available, trace the buy action from UI event to request, backend, broker adapter, idempotency key, order reference, status updates and transaction record. Verify sell separately. Check whether a timeout leaves an unknown status rather than permitting an immediate duplicate submission. Confirm business/legal ownership before describing any trade as operational. [ADX broker guidance](https://www.adx.ae/en/investors/become-an-investor/how-to-invest), [DFM broker guidance](https://www.dfm.ae/investing/services/how-to-trade).

## English/Arabic integration checks

No application resources were available to check translation keys, locale persistence, RTL layout, formatting libraries, bidirectional isolation or Arabic screen-reader labels. The Figma prototype has no Arabic screen specimen. See `06-localisation-and-rtl-strategy.md`.
