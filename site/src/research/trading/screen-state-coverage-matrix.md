---
title: "Screen, State & Edge-Case Coverage Matrix"
group: "Validation and outcomes"
order: 5
---

Fintech trading app (ADX + DFM) · v1.0 · 4 Dec 2026 · Owner: Draj · Supervisor: Claude · Builder: Codex

**Purpose:** nothing is missed. Every screen Codex builds must cover every applicable row below. Claude audits each phase against this file. Anything deliberately left out is listed in section 7, so a gap is always a decision, never an accident.

**Sources:** spec v0.2 (features, IA, rules) · Direction C (layout hierarchy) · Mobbin iOS Finance category, 116 apps, and its flow and screen taxonomy (pattern references) · `07-mobbin-pattern-research.md`.

**How to use Mobbin:** for each screen, open Mobbin → iOS → Finance and filter by the screen category named in the "Mobbin reference" column (for example *Charts*, *Empty State*, *Verification*). Pick 2–3 references, note them in the screen's description, adapt the pattern, and never copy a layout or palette.

---

## 1. Universal state checklist (applies to EVERY screen)

A screen is not done until each applicable state exists as a frame or variant, in EN + AR, Light + Dark, at 440 and 360.

| # | State | Required when | Rule |
|---|---|---|---|
| U1 | Default (populated) | Always | Realistic sample data, labelled "Sample" |
| U2 | Loading | Screen fetches data | Skeleton with the same layout and size; no spinners on full screens |
| U3 | Empty | A list or collection can be empty | Says why it's empty + one next action |
| U4 | Error | Any fetch can fail | Says what failed, in plain words + Retry; never shows 0 in place of missing data |
| U5 | Offline | Any network screen | Banner: "You're offline. Showing data from {time}." Actions that need network are disabled with a reason |
| U6 | Stale / delayed data | Any price or balance | Freshness label always visible; delayed badge when not real-time |
| U7 | Market closed / pre-open / holiday | Any price screen | Market status block shows session; prices use "At close · {time}" |
| U8 | Partial data | Screen combines sources | Show what loaded; mark the missing part in place |
| U9 | Long content | All text | Long company names, Arabic expansion (+30%), 2-line wrap tested at 360 |
| U10 | Large numbers | Money and quantities | e.g. ⃃ 12,450,000.00 and 6-decimal quantities fit without clipping |
| U11 | Negative / zero / flat values | Any change value | Loss (−, red), flat (no sign, grey), zero balance |
| U12 | Accessibility | Always | Dynamic Type at 200% doesn't clip key data; screen-reader labels for prices, charts and icons; focus order; 44pt targets |
| U13 | RTL | Always | Layout mirrors; numbers, symbols, tickers and chart time direction don't |
| U14 | Dark mode | Always | Via variable modes, no separate designs |

---

## 2. Global / system screens

| Screen | Key states (beyond U1–U14) | Mobbin reference |
|---|---|---|
| Splash | Cold start, slow start | Splash Screen |
| Force update | Required vs optional update | Feature Info, Action Option |
| Maintenance | Scheduled window with end time | Error |
| No connection (full screen) | First launch with no network | Error |
| Session expired / timeout | Re-authenticate, unsaved order warning | Login, Confirmation |
| Permission prompts (pre-prompt) | Notifications, camera (KYC), biometrics; denied → how to enable in Settings | Permission |
| Deep link landing | Logged out → login → return to target; target unavailable | Login, Error |
| Generic success / confirmation | Reusable pattern | Acknowledgement & Success, Confirmation |
| Bottom-sheet patterns | Confirm, destructive confirm, info | Action Option, Confirmation |
| Toasts / inline banners | Success, info, warning, error | Feedback |

---

## 3. Flows and screens by phase

### Phase 2 · Core flow (research)

| Screen | Key states (beyond U1–U14) | Mobbin reference |
|---|---|---|
| Home | New user with no holdings (empty portfolio + fund prompt), funded but no holdings, holdings up / down / flat, KYC pending banner, market closed | Home, Dashboard, Wallet & Balance |
| Markets | ADX / DFM selected, session open / closed / pre-open / holiday, index loading / error, sector list | Browse & Discover, Charts |
| Sector / list (movers, most traded) | Sort and filter, empty filter result | Filter & Sort |
| Search | Entry (recent searches, empty recent), typing (live results), results with exchange labels, no results, connection error, symbol vs name match, delisted / suspended result | Search, Empty State, Error |
| Stock detail | Live / closed / pre-open, delayed quote, **trading halted / suspended**, no chart data, Shariah badge yes / no / unknown, on watchlist / not, holding / not holding, long name | Product Detail, Charts |
| Stock detail · tabs (Overview, Financials, Dividends, News, About) | Each tab: loading, empty ("No dividends paid"), error | Article Detail, Charts |
| Watchlist | Empty (how to add), one item, many items, reorder, remove (undo), multiple lists | Bookmarks & Collections, Reorder, Delete |
| Portfolio | No holdings, holdings, allocation (horizontal bars, never pie / donut), performance vs benchmark, realised vs unrealised, pending orders section | Dashboard, Charts, Wallet & Balance |
| Holding detail | Position, average cost, P&L (gain / loss / flat), dividends received, transaction history | Order Detail, Timeline & History |

### Phase 3 · Trading

| Screen | Key states (beyond U1–U14) | Mobbin reference |
|---|---|---|
| Trade sheet (Buy / Sell) | Market vs limit, amount vs shares, fractional (if allowed), fees + estimate, **insufficient funds**, **sell more than held**, min / max order value, tick-size validation, market closed (queue order or blocked + reason), KYC incomplete (blocked + reason) | Transfer & Send Money, Checkout |
| Order review | Fee breakdown, estimated total, risk disclosure, price may change notice | Checkout, Confirmation |
| Price moved / requote | Price changed beyond tolerance → confirm new price | Confirmation |
| Order submitted | Pending, filled, **partially filled**, rejected (with reason), expired | Order Confirmation, Acknowledgement & Success, Error |
| Order status / detail | Status timeline, cancel (if open), modify (if allowed), cancel failed | Order Detail, Timeline & History |
| Orders list | Open / filled / cancelled tabs, empty per tab | Order History, Empty State |
| Biometric / PIN confirm | Success, fail, too many attempts, fallback to PIN | Verification |

### Phase 4 · Onboarding, KYC & money in / out

| Screen | Key states (beyond U1–U14) | Mobbin reference |
|---|---|---|
| Welcome / value intro | First launch, returning user | Welcome & Get Started, Guided Tour |
| Sign up | Email / phone, OTP (resend, expired, wrong code), existing account | Signup, Verification |
| Login | Password, biometrics, wrong credentials, locked account | Login |
| Forgot password | Request, check inbox / SMS, reset, link expired | Forgot Password |
| Create PIN / enable biometrics | Mismatch, biometrics unavailable | Account Setup, Permission |
| KYC: Emirates ID / passport capture | Camera permission denied, blurry / glare retake, expired ID, wrong document | Camera & Scanner, Verification |
| KYC: liveness / selfie | Fail and retry, poor lighting | Camera & Scanner, Verification |
| KYC: personal details, address | Validation errors, pre-filled from ID | Account Setup |
| Tax residency (FATCA / CRS) | US person yes / no branches | Account Setup |
| Risk profile questionnaire | Progress, back, result (profile assigned) | Quiz, Progress |
| Disclosures & T&C | Scroll-to-accept, version changed → re-accept | Terms & Conditions |
| KYC status | Submitted / in review / **more info needed** / **rejected** (with reason + next step) / approved | Progress, Acknowledgement & Success, Error |
| Fund account (deposit) | Bank transfer details (copy IBAN), card (if offered), pending, received, failed | Transfer & Send Money, Payment Method |
| Withdraw / cash out | Amount > withdrawable, pending settlement explained (T+2 for ADX / DFM, to confirm), bank not verified, 2FA, submitted, failed | Transfer & Send Money, Wallet & Balance |
| Linked bank accounts | Add, verify, verification failed, remove | Payment Method, Connecting & Linking |
| Cash balance & activity | Available vs pending vs withdrawable, empty history | Wallet & Balance, Timeline & History |

### Phase 5 · Account, alerts & support

| Screen | Key states (beyond U1–U14) | Mobbin reference |
|---|---|---|
| Notifications inbox | Empty, unread / read, deep link target gone | Notifications, Empty State |
| Price alerts: create / list / edit | Above / below / % move, duplicate alert, alert limit reached, alert triggered | Set, Reminder |
| Notification preferences | Push off at OS level (how to enable), per-category toggles | Settings & Preferences |
| Profile / account | KYC level, personal details (some locked after KYC) | My Account & Profile |
| Security | Change PIN, biometrics on / off, devices list (sign out device), 2FA | Settings & Preferences |
| Documents | Statements, trade confirmations, tax docs: list, empty, download, download failed | Downloads & Available Offline |
| Language | EN ↔ AR switch, app re-layouts RTL | Changing Language (flow) |
| Appearance | Light / Dark / System | Switching to Dark Mode (flow) |
| Help & support | FAQ search, contact, ticket status | Help & Support |
| Legal | Privacy, terms, risk disclosure | Privacy Policy, Terms & Conditions |
| Log out | Confirm | Logging Out (flow) |
| Close account | Blocked while holdings or cash > 0 (explain), confirm, submitted | Delete & Deactivate Account |

---

## 4. Fintech edge cases (must be designed, not assumed)

| Area | Edge case | Where it shows |
|---|---|---|
| Market | Pre-open, open, closed, weekend, public holiday, early close | Market status, Stock detail, Trade sheet |
| Market | Trading halted / suspended / delisted security | Search result, Stock detail, Holding |
| Data | Delayed quote (badge + delay), stale data (last updated), feed outage | Every price |
| Orders | Partial fill, rejected (reason), expired, cancel failed, price moved | Order flow, Orders list |
| Money | Insufficient funds, unsettled cash (pending vs available), withdrawal pending / failed | Trade sheet, Cash, Withdraw |
| Corporate actions | Dividend received, stock split adjusts position and history | Holding, Notifications, Activity |
| Account | KYC pending / more info / rejected / ID expired, session timeout, new device sign-in | Home banner, Profile, Login |
| Security | Too many PIN / biometric failures, OTP expired, suspicious login | Login, Confirm |
| Currency | Dirham symbol before amount; AED code only in currency labels; instrument currency always stated | Everywhere |
| Numbers | Very large values, 6-decimal quantities, 0.00, negative P&L, true minus sign (−) | Everywhere |

---

## 5. Interaction rules (apply to every build)

- **Every choice is really selectable:** chips, tabs, segmented controls, range selectors, toggles and lists are built as interactive variants. Selecting one clears the others, and the choice carries through to every screen that shows it.
- Destructive actions (remove from watchlist, cancel order, log out, close account) confirm first or offer Undo.
- Buy / Sell never use destructive (red) styling.
- Every change shows its period ("· Today", "1M").
- Market status and quote freshness are always shown separately.

## 6. Definition of done per phase

1. Every screen in the phase exists with all applicable U1–U14 states.
2. Every phase-specific state in section 3 and edge case in section 4 is present.
3. Built only from Fintech-App components and tokens; no raw values.
4. EN + AR, Light + Dark, 440 + 360 checked.
5. Codex reports a filled copy of the phase's checklist (screen × state = done / not applicable + reason).
6. Claude reviews in Figma and signs off before the next phase.

## 7. Deliberately out of scope (MVP)

Social / copy trading, crypto, options, margin, advanced candlestick charts (V3), recurring investing plans (V2), screener (V2), education hub (V2), IPO access (V2), referral programme, chat support. Each one stays out unless the product owner adds it.

## 8. Open items affecting coverage

- Settlement cycle for ADX / DFM (assumed T+2, to confirm) → withdraw and cash states
- Fractional shares allowed? → trade sheet
- Order types at launch (market + limit assumed) → trade sheet
- Card deposits offered? → fund account
- Licensing model (own licence vs partner) → disclosures, onboarding copy
