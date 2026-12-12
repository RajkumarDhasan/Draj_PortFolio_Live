---
title: "Provisional Product Requirements Document — Amanah"
group: "Discovery and market evidence"
order: 6
---

**Status:** provisional reconstruction, 28 November 2026. This is not an approved RSD. Sources are the stakeholder statements in this chat, the inspected Figma prototype, and official exchange research. No application source or runtime was available. Each section separates confirmed intent, prototype evidence, and unresolved decisions.

## 1. Product overview

Confirmed stakeholder context: a mobile-only UAE stock market application for beginner and experienced investors/traders, intended to cover ADX and DFM in English and Arabic, with live market data as a goal; development is said to be partial. Figma presents an Amanah investment prototype with Home, Markets, Watchlist, Portfolio, Profile and linked research-to-order paths. The actual app technology, exchange coverage and operational status are unverified.

## 2. Business objectives

No approved business objective, success target, revenue model, legal entity or launch date was supplied. The earlier design direction aims to make investing understandable and trustworthy; treat that as product positioning, not a measured business target.

## 3. Target users

**Confirmed:** beginners and experienced traders; UAE focus; English and Arabic. **Unverified:** their relative priority, research-backed behaviors, eligibility and account types. Use progressive disclosure as a design hypothesis, not an approved feature.

## 4. Functional requirements

Prototype evidence: stock discovery cards, stock detail, watchlist, portfolio, activity, market buy review, pending receipt, add-money review, explanation screens. Earlier stakeholder instructions request search, comparison and sell journeys, but the current Figma inventory has no comparison or sell screen. Their delivery scope needs confirmation. None of the prototype paths proves app functionality.

## 5. Non-functional requirements

Stakeholder intent includes accessible, trustworthy, responsive mobile UX in English LTR and Arabic RTL. The Figma target is 440×956. Performance, availability, observability, data-retention and supported device ranges are not specified. No Arabic Figma screen or app implementation could be verified.

## 6. Financial data requirements

**Confirmed intent:** live ADX/DFM market data. **Observed prototype:** 15-minute-delay labels and a Figma note stating all quotes, balances and market moves are illustrative. Provider, entitlements, refresh rate, historical depth, timestamps, stale-data thresholds and actual exchange coverage are unknown. Any eventual quote needs exchange, symbol, currency, source, as-of time and live/delayed/sample/unavailable status.

## 7. Trading requirements

Figma depicts market buys with estimated shares, AED 2 fee, total, cash source and a pending receipt. These are illustrative, not confirmed fees or trading rules. Broker, investor-number requirements, supported order types, quantity increments, fractional shares, price movement handling, execution/partial-fill/cancel states and duplicate prevention are unresolved. Do not claim trading is operational.

## 8. Security requirements

The prototype includes a Secure sign-in frame and a verified-account label. Identity, authentication, session management, order authorization, encryption and audit-log requirements are unknown without the app source and stakeholder/security input.

## 9. Regulatory questions

Who is the legal product operator, which licensed broker executes orders, and what permissions apply to market data and trading? Which disclosures, suitability, investor identity and recordkeeping rules apply to the approved product? The UAE Capital Market Authority is the current name used by ADX for the authority previously known as SCA. Legal/compliance owners must answer; the prototype cannot establish authorization.

## 10. Integrations

No code integration could be inspected. Potential interfaces implied by the desired product include market data, brokerage/order status, identity, funding and notifications, but no vendor or API is confirmed. Do not choose one from design screenshots.

## 11. Assumptions requiring validation

- One shared experience with progressive disclosure may serve both user groups.
- Figma emphasizes ENBD/DFM; ADX is confirmed intended scope but no ADX security detail was found in the active mobile screens.
- Apple/NASDAQ examples may signal US-market ambition or may be only comparison fixtures.
- A market buy example does not establish fractional-share or market-order support in the intended brokerage.

## 12. Open questions

1. Where is the existing app source and how is it run?
2. What launch sequence is planned for the confirmed ADX and DFM scope, and are US equities in scope?
3. Which market-data provider and entitlement will support the intended live experience?
4. Which licensed entity/broker will submit and execute orders?
5. Are comparison and sell in the first release?
6. What fees, currencies, quantities and order states are contractually supported?

## 13. Out-of-scope features

Desktop/web is outside the confirmed mobile-only scope. Advanced indicators, configurable dashboards, derivatives, international markets and AI explanations must be treated as recommendations or prototype material until stakeholders define release scope. Do not remove any working mobile feature on this basis.

## 14. Accessibility and localisation requirements

English LTR and Arabic RTL are confirmed. The eventual app should make financial status understandable without color alone and support readable text, touch interaction, assistive labels, mixed-script symbols and locale-aware money/date formatting. Actual acceptance thresholds and test devices need approval; no runtime conformance can be claimed from Figma documentation.

## 15. Performance expectations and technical dependencies

No target latency, startup time, quote-refresh interval, offline cache lifetime or supported device matrix was supplied. Dependencies to investigate in source are market-data entitlement, historical chart API, brokerage/order service, authentication, funding, translation resources and telemetry. These are dependency categories, not confirmed vendors.

## 16. Success metrics

No baseline or target is approved. Candidate measures include stock search completion, chart comprehension, watchlist adoption, order-review comprehension, error recovery and task completion in both languages. Trading conversion is relevant only if real trading becomes verified scope.
