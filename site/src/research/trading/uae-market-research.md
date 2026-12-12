---
title: "UAE Exchange Research for Product Design"
group: "Discovery and market evidence"
order: 4
---

Research date: 28 November 2026. This is a design implications note based on official sources, not legal advice or a claim that Amanah has exchange access. The stakeholder confirmed ADX and DFM as intended exchanges; actual integration, launch sequence, broker, permissions and data entitlements remain unverified.

## ADX

- ADX describes a market spanning shares, bonds and ETFs, with sectors and other approved instruments. Its public market pages show symbol, bid/ask, last price, prior close, volume and market status. The product must identify the **exchange and instrument**, not rely on ticker alone. [ADX overview](https://www.adx.ae/About%20ADX/About%20ADX/overview), [ADX equities](https://www.adx.ae/en/all-equities).
- The official trading-system guideline describes pre-opening 09:30–10:00, continuous trading 10:00–14:45, pre-closing 14:45–14:55, trade-at-last 14:55–15:00, and close at 15:00. An “open” badge alone would hide meaningful session differences for order entry and price interpretation. [ADX trading guideline](https://www.adx.ae/-/media/adx/related-documents/adx-electronic-trading-system-guideline---eng_202501.pdf).
- ADX explains that an investor obtains an investor number and appoints a licensed broker before placing buy/sell orders. The app's operator and brokerage arrangement must be confirmed before a real trading flow is specified. [ADX how to invest](https://www.adx.ae/en/investors/become-an-investor/how-to-invest).
- ADX public pages can show 15-minute-delayed data; official data services describe real-time, delayed or batch access according to package and licensing. A public page is not evidence of an app's live-data entitlement. [ADX delayed-data example](https://www.adx.ae/en/toptov?sort=tov), [ADX data-service description](https://www.adx.ae/market-data-services/model-context-protocol/adx-mcp-features).
- Holiday and suspension status must be driven by official exchange information. ADX displayed a dated 2026 National Day closure notice during this research; static weekday rules alone would be insufficient. [ADX market notice](https://www.adx.ae/en/).

## DFM

- DFM's official investor guidance lists the same broad session stages: pre-opening 09:30–10:00, trading 10:00–14:45, pre-closing 14:45–14:55 and trading-at-last 14:55–15:00. It tells investors to appoint a broker to trade. [DFM how to trade](https://www.dfm.ae/investing/services/how-to-trade).
- DFM lists equities, sukuk, bonds, funds, ETFs and REITs. If the product says “stocks and ETFs,” discovery and filters must avoid implying every listed instrument is an ordinary share. [DFM listed securities](https://www.dfm.ae/the-exchange/market-information/listed-securities).
- DFM identifies authorized distributors for real-time, delayed, historical and summary data. The public market-watch page labels guest data as delayed by 15 minutes. A live Amanah feed requires a verified provider, entitlement and display terms. [DFM market-data providers](https://www.dfm.ae/the-exchange/market-information/marketdata-providers), [DFM market watch](https://marketwatch.dfm.ae/ext/watch/en).
- DFM publishes a trading/settlement calendar and circulars, including changing tick-size rules. Order validation, price increments, holidays and market status should come from an approved rules/data source rather than fixed UI copy. [DFM calendar](https://www.dfm.ae/the-exchange/news-disclosures/settlement-trading-calendar), [DFM circulars](https://www.dfm.ae/the-exchange/regulation/circulars).
- DFM market-watch notes AED as the default unit unless stated otherwise and distinguishes Nasdaq Dubai USD examples. Amanah's Apple/NASDAQ example is a separate US-market scope question, not proof that DFM trading covers it. [DFM market watch](https://marketwatch.dfm.ae/en/).

## Regulatory ownership and product implications

ADX uses “UAE Capital Markets Authority (previously known as Securities and Commodities Authority)” in its overview. Relevant license category, broker permissions, data redistribution and required disclosures need confirmation by business and legal/compliance stakeholders. The app's Figma buy flow is not evidence of authorization. [ADX overview](https://www.adx.ae/About%20ADX/About%20ADX/overview), [CMA/SCA regulations](https://www.sca.gov.ae/en/regulations/regulations-listing.aspx?id=59).

Design consequence: the data model should distinguish venue, instrument type, currency, quote time, session phase, holiday/suspension and quote status. Search results and detail screens should display these facts when they affect decisions. Order screens need brokerage-supported quantity, price increment, fee and execution rules. Whether the current app supports either exchange is an open implementation question.

## Local reference extension — 28 November 2026

DFM publishes mobile-app capabilities including market information, watchlists, portfolio/statement access and investor services, and distinguishes guest delayed data from real-time access. Its developer listing declares English and Arabic. These are published product capabilities, not a direct usability evaluation or an entitlement for Amanah. They justify investigating a local bilingual reference alongside international Mobbin patterns. [DFM app overview](https://www.dfm.ae/investing/services/mobile-app/reg), [official developer listing](https://apps.apple.com/ae/app/dfm-dubai-financial-market/id997641752).

The ADX Mobile developer listing describes market watch and investor-service functions. No direct ADX Arabic UI or execution journey was inspected; do not infer either from an app name or marketing text. [ADX Mobile listing](https://apps.apple.com/ae/app/adx-mobile/id6504854914).

### Reconciliation with observed Mobbin patterns

| Evidence type | Finding | Amanah implication |
| --- | --- | --- |
| Industry capture | Lightyear shows exchange trading hours behind a market-status badge | Candidate explanatory disclosure, not a copied schedule |
| Official exchange sources above | ADX/DFM have multiple session phases and exceptional calendars | A binary open/closed badge may be insufficient; order eligibility needs authoritative rules |
| Official product publication | DFM describes delayed guest data separately | Show quote freshness independently from session status; do not label all logged-in data live without entitlement |
| Industry capture | Revolut examples use foreign instruments, fractional amounts and particular fees | None establishes UAE fractional eligibility, fees, settlement or order types |
| UX recommendation | Separate quote state, market phase and order state | Test a fresh delayed quote during an open session, an old quote while closed, and a pending order independently |

Regulatory/operator questions remain with business and compliance owners. This pass adds local-reference and state-model evidence; it does not introduce a legal rule, verify licenses or change the existing session findings.
