---
title: "Mobbin references for the lo-fi wireframes"
group: "Competitive research"
order: 2
---

The live Mobbin MCP returned iOS captures from Wealthfront, Lightyear, Stake, Wealthsimple, Fidelity and other financial apps. The search tool supports iOS and a text query. Finance was specified through banking and investing queries because the tool has no category-filter parameter. M-series links are from the [previous inspected captures](/trading/research/mobbin-pattern-research/). L-series links were inspected in this pass.

For each screen, the inventory identifies the specific state and its reference links. References establish visible interaction patterns. The [coverage matrix](/trading/research/screen-state-coverage-matrix/) supplies product requirements.

## 1. Onboarding & KYC

Identity capture, rework and verification decisions.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [M06 · Revolut — Onboarding](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) | Collect one decision at a time and validate at the field. | Foreign identity schemes or jurisdiction-specific consent. |
| [M10 · Lightyear — Onboarding and holding performance collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) | Offer a clear identity method and mark unavailable values. | Local biometrics policy or assumed language support. |
| [L01 · Wise — Selfie retake](https://mobbin.com/screens/cec44b57-f6e5-48c4-9f62-4813aae5370c) | Name the capture problem and give a specific retry instruction. | Biometric imagery or the comparison photos. |
| [L02 · Apple Wallet — Application not approved](https://mobbin.com/screens/1ce671c3-30bb-48d0-92e9-465d600af5d8) | State the decision and identify a next contact. | US bank branding, phone numbers and rejection policy. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| ONB-01 | Welcome | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) |
| ONB-02 | Sign up | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-03 | Login | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L02 · Apple Wallet](https://mobbin.com/screens/1ce671c3-30bb-48d0-92e9-465d600af5d8) |
| ONB-04 | Forgot password | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-05 | PIN and biometrics | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-06 | Identity document | [L01 · Wise](https://mobbin.com/screens/cec44b57-f6e5-48c4-9f62-4813aae5370c) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-07 | Liveness check | [L01 · Wise](https://mobbin.com/screens/cec44b57-f6e5-48c4-9f62-4813aae5370c) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-08 | Personal details and address | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-09 | Tax residency | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-10 | Risk profile | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-11 | Disclosures and terms | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ONB-12 | KYC status | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L02 · Apple Wallet](https://mobbin.com/screens/1ce671c3-30bb-48d0-92e9-465d600af5d8) |

## 2. Home

Personal value followed by the market context.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [M05 · Revolut — Home](https://mobbin.com/screens/a2e597fa-50af-426b-93ba-5726fc0ef3da) | Lead with the personal balance and a labelled period. | The account carousel and unrelated destinations. |
| [M09 · Lightyear — Portfolio and Explore collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) | Separate account value, cash and market discovery. | Feed ordering, palette and commercial placements. |
| [L03 · Wealthfront — Stock investing account](https://mobbin.com/screens/8af58f7c-6418-44d9-a01d-3639178302aa) | Distinguish securities and cash and give performance a period. | Risk-specific investment recommendations or layout. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| HOM-01 | Home | [L03 · Wealthfront](https://mobbin.com/screens/8af58f7c-6418-44d9-a01d-3639178302aa) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M05 · Revolut](https://mobbin.com/screens/a2e597fa-50af-426b-93ba-5726fc0ef3da) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |

## 3. Markets & Search

Venue, company identity and query recovery.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [M07 · Lightyear — Searching](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) | Preserve the query and offer a way out of an empty result. | An instrument request service. |
| [M09 · Lightyear — Portfolio and Explore collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) | Separate account value, cash and market discovery. | Feed ordering, palette and commercial placements. |
| [L04 · Wealthsimple — Price at market close](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) | Explain closure and last quote time separately. | US session times and chart styling. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| MKT-01 | Markets | [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L04 · Wealthsimple](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) |
| MKT-02 | Sector and movers | [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L04 · Wealthsimple](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) |
| MKT-03 | Search | [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L04 · Wealthsimple](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) |

## 4. Stock Detail

Exchange identity, price, freshness and time range.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [M01 · Revolut — Stock detail](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) | Keep company, quote and reporting period together. | Analyst emphasis and the original tab arrangement. |
| [M04 · Revolut — Chart settings](https://mobbin.com/flows/d06eecf3-eed9-45d5-bb7b-94c103613386) | Keep the selected range and chart context together. | Candlesticks and indicators outside MVP. |
| [L04 · Wealthsimple — Price at market close](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) | Explain closure and last quote time separately. | US session times and chart styling. |
| [L16 · TradingView — Out-of-session order rejected](https://mobbin.com/screens/8fdc80b5-ca47-473c-8af3-b45314d709ec) | Explain the exchange’s reason at the decision point. | Stop orders, extended hours or candlesticks. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| STK-01 | Stock detail | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [M04 · Revolut](https://mobbin.com/flows/d06eecf3-eed9-45d5-bb7b-94c103613386) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L04 · Wealthsimple](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) |
| STK-02 | Overview | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L04 · Wealthsimple](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47) |
| STK-03 | Financials | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| STK-04 | Dividends | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| STK-05 | News | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| STK-06 | About | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |

## 5. Watchlist

A meaningful first action for an empty list.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [L05 · Stake — Empty watchlist](https://mobbin.com/screens/6caa6474-0c4a-4982-81ec-1471dcc46b1c) | Keep list identity and one action to find stocks. | Proprietary selection styling and US market labels. |
| [L06 · QuestMobile — No watchlist yet](https://mobbin.com/screens/99356088-f233-4a24-b019-9f8839d7fa6f) | Explain what saving a company enables. | The illustration and market ticker strip. |
| [M07 · Lightyear — Searching](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) | Preserve the query and offer a way out of an empty result. | An instrument request service. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| WAT-01 | Watchlist | [L05 · Stake](https://mobbin.com/screens/6caa6474-0c4a-4982-81ec-1471dcc46b1c) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L06 · QuestMobile](https://mobbin.com/screens/99356088-f233-4a24-b019-9f8839d7fa6f) |

## 6. Portfolio

Holdings, cash and performance for the selected period.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [L03 · Wealthfront — Stock investing account](https://mobbin.com/screens/8af58f7c-6418-44d9-a01d-3639178302aa) | Distinguish securities and cash and give performance a period. | Risk-specific investment recommendations or layout. |
| [M09 · Lightyear — Portfolio and Explore collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) | Separate account value, cash and market discovery. | Feed ordering, palette and commercial placements. |
| [M10 · Lightyear — Onboarding and holding performance collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) | Offer a clear identity method and mark unavailable values. | Local biometrics policy or assumed language support. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| POR-01 | Portfolio | [L03 · Wealthfront](https://mobbin.com/screens/8af58f7c-6418-44d9-a01d-3639178302aa) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| POR-02 | Holding detail | [L03 · Wealthfront](https://mobbin.com/screens/8af58f7c-6418-44d9-a01d-3639178302aa) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |

## 7. Trading & Orders

Estimated totals, partial execution and cancellation.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [M02 · Revolut — Buying a share](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) | Show fees and the estimated debit before confirming. | The executed receipt as a promise of immediate execution. |
| [M03 · Revolut — Selling a share](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) | Separate owned quantity, gross proceeds, fees and net credit. | Settlement timing or percentage shortcuts without local rules. |
| [L07 · Crypto.com — Active order 20% filled](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) | Show the executed fraction alongside pending cancel status. | Crypto instruments, time-weighted order types and colour treatment. |
| [L08 · Stake — Cancel active order](https://mobbin.com/screens/0f9429ca-d1d6-43be-8bbd-97b38d54cd7d) | Expose the remaining order and an explicit keep-order choice. | Extended-hours terms and sample fees. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| TRD-01 | Trade ticket | [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) / [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L07 · Crypto.com](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) |
| TRD-02 | Order review | [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L07 · Crypto.com](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) |
| TRD-03 | Requote | [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L07 · Crypto.com](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) |
| TRD-04 | Order submitted | [L07 · Crypto.com](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| TRD-05 | Order status | [L07 · Crypto.com](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L08 · Stake](https://mobbin.com/screens/0f9429ca-d1d6-43be-8bbd-97b38d54cd7d) |
| TRD-06 | Confirm identity | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| TRD-07 | Orders list | [L07 · Crypto.com](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [L08 · Stake](https://mobbin.com/screens/0f9429ca-d1d6-43be-8bbd-97b38d54cd7d) |

## 8. Cash

Available cash and transfer milestones.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [L09 · Lightyear — Pending withdrawal](https://mobbin.com/screens/bc40b4de-9e9e-41a4-a388-b2d5b7e22ddd) | Separate requested and complete milestones. | UK settlement timing and bank details. |
| [L10 · Public — Pending deposit](https://mobbin.com/screens/8b461aac-e685-4bf8-95fa-d12920464004) | Separate initiated time, settlement estimate and destination. | US account types and settlement promises. |
| [M09 · Lightyear — Portfolio and Explore collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) | Separate account value, cash and market discovery. | Feed ordering, palette and commercial placements. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| CSH-01 | Deposit | [L10 · Public](https://mobbin.com/screens/8b461aac-e685-4bf8-95fa-d12920464004) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| CSH-02 | Withdraw | [L09 · Lightyear](https://mobbin.com/screens/bc40b4de-9e9e-41a4-a388-b2d5b7e22ddd) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| CSH-03 | Linked bank accounts | [L09 · Lightyear](https://mobbin.com/screens/bc40b4de-9e9e-41a4-a388-b2d5b7e22ddd) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| CSH-04 | Cash balance and activity | [L09 · Lightyear](https://mobbin.com/screens/bc40b4de-9e9e-41a4-a388-b2d5b7e22ddd) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |

## 9. Alerts & Notifications

A clear threshold and a dated trigger event.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [L11 · Fidelity — Alerts inbox](https://mobbin.com/screens/0582a109-fb1c-4062-ab7f-3d679ca0507b) | Identify the instrument, threshold and trigger time. | Retention periods and visual arrangement. |
| [L12 · Yahoo Finance — Empty alerts and trigger preview](https://mobbin.com/screens/e482b5fb-8ff7-4f88-8f9d-261f4f98f390) | Explain the alert by showing its trigger condition. | A duplicated system push message. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| ALT-01 | Notifications inbox | [L11 · Fidelity](https://mobbin.com/screens/0582a109-fb1c-4062-ab7f-3d679ca0507b) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ALT-02 | Create price alert | [L12 · Yahoo Finance](https://mobbin.com/screens/e482b5fb-8ff7-4f88-8f9d-261f4f98f390) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ALT-03 | Price alerts | [L12 · Yahoo Finance](https://mobbin.com/screens/e482b5fb-8ff7-4f88-8f9d-261f4f98f390) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ALT-04 | Edit price alert | [L12 · Yahoo Finance](https://mobbin.com/screens/e482b5fb-8ff7-4f88-8f9d-261f4f98f390) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| ALT-05 | Notification preferences | [L12 · Yahoo Finance](https://mobbin.com/screens/e482b5fb-8ff7-4f88-8f9d-261f4f98f390) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |

## 10. Profile & Settings

Language, access controls and account verification.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [M10 · Lightyear — Onboarding and holding performance collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) | Offer a clear identity method and mark unavailable values. | Local biometrics policy or assumed language support. |
| [L13 · OKX — Language selection](https://mobbin.com/screens/c4bd0e86-152a-4c9b-b25d-ae0986a9fdd2) | Mark one selected language and clarify the scope. | Unverified regional language coverage. |
| [M06 · Revolut — Onboarding](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) | Collect one decision at a time and validate at the field. | Foreign identity schemes or jurisdiction-specific consent. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| PRF-01 | Profile and account | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| PRF-02 | Security | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| PRF-03 | Documents | [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| PRF-04 | Language | [L13 · OKX](https://mobbin.com/screens/c4bd0e86-152a-4c9b-b25d-ae0986a9fdd2) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) |
| PRF-05 | Appearance | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) |
| PRF-06 | Help and support | [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| PRF-07 | Legal | [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| PRF-08 | Log out | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| PRF-09 | Close account | [M09 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |

## 11. System & Global

Recovery and retained context.

| Primary iOS capture | What to adopt | What to leave out |
|---|---|---|
| [L14 · OKX — Loading placeholders](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) | Reserve the content footprint while loading. | Literal placeholder arrangement. |
| [L15 · Binance — Connection failed](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) | Pair the network explanation with a recovery action. | The branded illustration and palette. |
| [M08 · Lightyear — Trading hours](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) | Expose session details separately from price freshness. | Foreign opening hours and badge styling. |
| [M10 · Lightyear — Onboarding and holding performance collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) | Offer a clear identity method and mark unavailable values. | Local biometrics policy or assumed language support. |

| Screen ID | Screen | Default and state reference keys |
|---|---|---|
| SYS-01 | Splash | [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M05 · Revolut](https://mobbin.com/screens/a2e597fa-50af-426b-93ba-5726fc0ef3da) |
| SYS-02 | Force update | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| SYS-03 | Maintenance | [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| SYS-04 | No connection | [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) / [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) |
| SYS-05 | Session expired | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| SYS-06 | Permission prompt | [M10 · Lightyear](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows) / [M06 · Revolut](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c) |
| SYS-07 | Deep link landing | [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [M01 · Revolut](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb) / [L14 · OKX](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7) / [L15 · Binance](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a) |
| SYS-08 | Confirmation | [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) |
| SYS-09 | Decision sheet | [M08 · Lightyear](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784) / [M03 · Revolut](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733) |
| SYS-10 | Feedback | [M07 · Lightyear](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb) / [M02 · Revolut](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805) |

## Evidence limits

The 20% fill on L07 and pending withdrawal on L09 directly establish those states. L01 shows a selfie retake, and L02 shows a declined savings application. Neither capture supplies the final KYC rejection rules for this product. L04 shows market closure and L16 an order outside trading hours. Neither is an exchange halt. The halt wireframe follows the matrix. L13 shows language selection. The searches did not verify a UAE Arabic RTL screen. All market, identity, cash and execution examples in the wireframes are illustrative.

## Reference key

- [M01 · Revolut — Stock detail](https://mobbin.com/flows/b923ce64-a1a6-42db-a89a-0227c8bb3dfb). Keep company, quote and reporting period together. Omit analyst emphasis and the original tab arrangement.
- [M02 · Revolut — Buying a share](https://mobbin.com/flows/fd2354cf-480a-42f7-ae2a-22e8e45d1805). Show fees and the estimated debit before confirming. Omit the executed receipt as a promise of immediate execution.
- [M03 · Revolut — Selling a share](https://mobbin.com/flows/ec99d375-2f66-4507-830e-202d6b0b3733). Separate owned quantity, gross proceeds, fees and net credit. Omit settlement timing or percentage shortcuts without local rules.
- [M04 · Revolut — Chart settings](https://mobbin.com/flows/d06eecf3-eed9-45d5-bb7b-94c103613386). Keep the selected range and chart context together. Omit candlesticks and indicators outside MVP.
- [M05 · Revolut — Home](https://mobbin.com/screens/a2e597fa-50af-426b-93ba-5726fc0ef3da). Lead with the personal balance and a labelled period. Omit the account carousel and unrelated destinations.
- [M06 · Revolut — Onboarding](https://mobbin.com/flows/7291bae9-7b5a-4b40-a911-316447f4437c). Collect one decision at a time and validate at the field. Omit foreign identity schemes or jurisdiction-specific consent.
- [M07 · Lightyear — Searching](https://mobbin.com/flows/73eb925a-8d3f-48d7-851c-c444536f27bb). Preserve the query and offer a way out of an empty result. Omit an instrument request service.
- [M08 · Lightyear — Trading hours](https://mobbin.com/flows/a8a5edf4-9c5a-4fc4-bac3-83af56cef784). Expose session details separately from price freshness. Omit foreign opening hours and badge styling.
- [M09 · Lightyear — Portfolio and Explore collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/screens). Separate account value, cash and market discovery. Omit feed ordering, palette and commercial placements.
- [M10 · Lightyear — Onboarding and holding performance collection](https://mobbin.com/apps/lightyear-ios-9a77dca6-c0c3-4279-a74b-c84995940e6a/09c519c7-9e6f-5228-89d0-7071f7750b7f/flows). Offer a clear identity method and mark unavailable values. Omit local biometrics policy or assumed language support.
- [L01 · Wise — Selfie retake](https://mobbin.com/screens/cec44b57-f6e5-48c4-9f62-4813aae5370c). Name the capture problem and give a specific retry instruction. Omit biometric imagery or the comparison photos.
- [L02 · Apple Wallet — Application not approved](https://mobbin.com/screens/1ce671c3-30bb-48d0-92e9-465d600af5d8). State the decision and identify a next contact. Omit uS bank branding, phone numbers and rejection policy.
- [L03 · Wealthfront — Stock investing account](https://mobbin.com/screens/8af58f7c-6418-44d9-a01d-3639178302aa). Distinguish securities and cash and give performance a period. Omit risk-specific investment recommendations or layout.
- [L04 · Wealthsimple — Price at market close](https://mobbin.com/screens/6088a5ed-b23d-48de-8862-367df6f1dc47). Explain closure and last quote time separately. Omit uS session times and chart styling.
- [L05 · Stake — Empty watchlist](https://mobbin.com/screens/6caa6474-0c4a-4982-81ec-1471dcc46b1c). Keep list identity and one action to find stocks. Omit proprietary selection styling and US market labels.
- [L06 · QuestMobile — No watchlist yet](https://mobbin.com/screens/99356088-f233-4a24-b019-9f8839d7fa6f). Explain what saving a company enables. Omit the illustration and market ticker strip.
- [L07 · Crypto.com — Active order 20% filled](https://mobbin.com/screens/743ab5ad-30e9-486b-bf64-7d2e5601cf2c). Show the executed fraction alongside pending cancel status. Omit crypto instruments, time-weighted order types and colour treatment.
- [L08 · Stake — Cancel active order](https://mobbin.com/screens/0f9429ca-d1d6-43be-8bbd-97b38d54cd7d). Expose the remaining order and an explicit keep-order choice. Omit extended-hours terms and sample fees.
- [L09 · Lightyear — Pending withdrawal](https://mobbin.com/screens/bc40b4de-9e9e-41a4-a388-b2d5b7e22ddd). Separate requested and complete milestones. Omit uK settlement timing and bank details.
- [L10 · Public — Pending deposit](https://mobbin.com/screens/8b461aac-e685-4bf8-95fa-d12920464004). Separate initiated time, settlement estimate and destination. Omit uS account types and settlement promises.
- [L11 · Fidelity — Alerts inbox](https://mobbin.com/screens/0582a109-fb1c-4062-ab7f-3d679ca0507b). Identify the instrument, threshold and trigger time. Omit retention periods and visual arrangement.
- [L12 · Yahoo Finance — Empty alerts and trigger preview](https://mobbin.com/screens/e482b5fb-8ff7-4f88-8f9d-261f4f98f390). Explain the alert by showing its trigger condition. Omit a duplicated system push message.
- [L13 · OKX — Language selection](https://mobbin.com/screens/c4bd0e86-152a-4c9b-b25d-ae0986a9fdd2). Mark one selected language and clarify the scope. Omit unverified regional language coverage.
- [L14 · OKX — Loading placeholders](https://mobbin.com/screens/842c1739-0e58-4e42-9a13-33d7eb1003d7). Reserve the content footprint while loading. Omit literal placeholder arrangement.
- [L15 · Binance — Connection failed](https://mobbin.com/screens/a33dc2c8-dae8-463d-9d62-4a2b1b563f0a). Pair the network explanation with a recovery action. Omit the branded illustration and palette.
- [L16 · TradingView — Out-of-session order rejected](https://mobbin.com/screens/8fdc80b5-ca47-473c-8af3-b45314d709ec). Explain the exchange’s reason at the decision point. Omit stop orders, extended hours or candlesticks.
