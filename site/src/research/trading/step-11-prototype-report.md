---
title: "Step 11 · Dark prototype"
group: "Validation and outcomes"
order: 6
---

Page 14 in Figma

| Language | Splash | Home | Prototype index |
| --- | --- | --- | --- |
| English | Start | Home | Index |
| العربية | البداية | الرئيسية | الفهرس |

## Inventory and parity

1,989 original Dark frames moved to page 14 with their node IDs preserved. The parity work added 132 missing Arabic language pairs and three missing English language pairs. Each pair includes a Dark frame on page 14 and a Light frame on the source section page. The two prototype indexes bring the new-frame count to 272. The localized twins use linked instances, including 184 localized supporting components. The new-frame register gives the source, reason and link for each frame.

| Source section | EN Light | EN Dark | AR Light | AR Dark |
| --- | ---: | ---: | ---: | ---: |
| Onboarding & KYC | 134 | 134 | 134 | 134 |
| Home | 36 | 36 | 36 | 36 |
| Markets & Search | 76 | 76 | 76 | 76 |
| Stock Detail | 49 | 49 | 49 | 49 |
| Watchlist | 19 | 19 | 19 | 19 |
| Portfolio | 28 | 28 | 28 | 28 |
| Trading & Orders | 161 | 161 | 161 | 161 |
| Cash | 110 | 110 | 110 | 110 |
| Alerts & Notifications | 57 | 57 | 57 | 57 |
| Profile & Settings | 194 | 194 | 194 | 194 |
| System & Global | 198 | 198 | 198 | 198 |
| **Total** | **1,062** | **1,062** | **1,062** | **1,062** |

The counts include 360 px checks, sticky proofs, localized state sheets, existing overlays and nine small routing frames per language in Alerts. Each language also has one index and 46 linked toast overlays. Each index links to its own language’s 1,062 frames, the nine flows, the four named starts and its 46 toast overlays. The screen inventory keeps the 1,341 original coverage records and adds 2,259 individual node records covering every Dark frame and each new Light twin. The original coverage links point to Light frames or were blank. Previously missing coverage states remain recorded individually.

## Present-mode flow results

| Flow | EN | AR | Observed outcome |
| --- | --- | --- | --- |
| F1 Onboarding | Pass | Pass | Signup, identity, risk choices and consent reached KYC review, approval and Home. Login with OTP reached the matching Home. Saving a recovered PIN returned to Login in the original language. |
| F2 Discover | Pass | Pass | Home search showed the entered query. Search results, the Markets movers list and a Watchlist row opened Stock Detail. |
| F3 Buy | Fail | Fail | Market Buy reached review, identity, Submitted, Filled, the top toast and View order. The receipt has no Done action. Its header return opens the stock. |
| F4 Sell | Fail | Fail | Both Portfolio → Holding and Stock Detail with a holding opened Sell. The 10-share sale reached net review, identity, Filled and View order. Selling 101 of 100 shares reached the oversized-order state. Selling without a position opened the blocked sheet. The receipt has no Done action. |
| F5 Orders | Pass | Pass | Cancel opened confirmation and reached Cancelled with a toast. Modifying a limit order reached Modified with a toast. |
| F6 Watchlist | Pass | Pass | Bookmark, feedback, Undo and the Watchlist row-to-stock route worked. |
| F7 Cash | Pass | Pass | Deposit and identity-confirmed withdrawal reached submission feedback. Linking and removing the demo bank produced feedback. All six activity filters were exercised. |
| F8 Alerts | Pass | Pass | Create, edit, delete with Undo and saved preferences produced feedback. An inbox item opened its corresponding order receipt. |
| F9 Profile | Pass | Pass | PIN change and device sign-out produced feedback. Documents, Help, Legal, Appearance, language switching and confirmed logout opened the expected destinations. Closure was blocked with assets. The eligible state, opened via the index, reached identity confirmation and submission. |

Both language versions of F1–F9 were exercised in Figma Present. The main paths had repeat runs. Individual secondary branches were spot-checked. Pass describes the named user journey. The control implementation exceptions below remain even on flows that passed.

## Structural verification

Two Figma tree checks agreed on 2,218 destinations, 20,046 reactions and zero off-page navigation targets. All 2,218 destinations are reachable from the starting points or one of the indexes. Every destination contains at least one reaction. Each language section has 1,063 frames including its index and 46 overlay instances. Frame counts and reaction counts use different units. The per-destination reaction audit includes inherited instance reactions, keyboard actions and timers as well as taps.

The control scan flagged 656 visible control layers without an applicable reaction. The control register names the layer and links to its frame for every occurrence.

| Classification | Occurrences |
| --- | ---: |
| Current selection | 490 |
| Current tab | 6 |
| Disabled stock trade action | 56 |
| Blocked ticket submission | 34 |
| Disabled holding action | 14 |
| Read-only quantity in a blocked ticket | 16 |
| Security identifier beside a separate action | 32 |
| Loading placeholder | 4 |
| Enabled TAQA Buy with no matching ticket | 4 |

The last four are outstanding wiring gaps across two source groups in EN and AR. There is no TAQA Buy ticket to open. A separate limitation affects non-ENBD securities without holdings. Their Sell action opens the available ENBD no-position sheet, whose issuer copy is specific to ENBD.

The prototype contains 988 Figma Change to actions. Among named selectable controls with handlers, 866 use Change to, 814 navigate to sibling selection states and 188 set variables. The latter two groups do not meet the requested Change to implementation. Ticket controls use the existing counterpart states and applicable variables. Rebuilding the underlying screen and control designs falls under the separate fix pass.

## Toasts, amounts and existing design issues

All 92 top-level toast overlays use the existing D-01 component. The content starts 62 px below the top of the device. Each overlay has a slide-in transition, tap dismissal and a 5-second close timer. In Present, the English Buy toast disappeared approximately 5.5 seconds after it first became visible, including animation and observation time. The existing transparent viewport hosts position the toast above the app content. D-01 component

- **Buy.** The existing market review totals ⃃ 126.50 for 10 shares at ⃃ 12.40, including ⃃ 2.00 and ⃃ 0.50 in fees. The toast uses ⃃ 126.50. The brief’s example is ⃃ 154.50.
- **Sell.** The existing review yields ⃃ 121.50 net from the same gross value and fees. The fill toast credits ⃃ 121.50 and says it becomes available after settlement. The Arabic toast copy is a draft for native review.
- **Timing.** The existing Submitted receipt is pending. Both market-order paths pass through its Filled receipt before the debit or credit toast appears. Limit or closed-market paths use reserved wording. On Sell, the existing Submitted receipt describes 10 shares reserved, whereas the reserved toast uses the review’s monetary amount.
- **Receipt actions.** The existing Filled screen offers Track order and View orders. Its header returns to Stock Detail. The requested Done action is absent. The existing result navigation issues are covered by S2-07 and P-04. Fix backlog
- **Bank verification.** The existing input validator rejected the checksum-valid demo IBAN. The prototype accepts that exact synthetic account and matching demo name to exercise verification. Other inputs retain the existing validation behaviour. The name also wraps vertically in the English bank form.
- **Dialogs.** Existing confirmation artwork occupies a full device frame. Figma opens that frame as a centred overlay, retaining its original internal layout. The ticket sheets support Close, grabber dismissal and tap outside.
