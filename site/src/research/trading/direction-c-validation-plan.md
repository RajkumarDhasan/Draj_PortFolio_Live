---
title: "Direction C — Moderated Usability Validation Plan"
group: "Validation and outcomes"
order: 4
---

Fintech trading app (ADX + DFM) · 4 Dec 2026 · Draj

## Purpose and decision

This study decides whether Direction C's hierarchy advances to full refinement, needs targeted fixes, or should borrow more from A or B. It runs 10 moderated sessions (5 English, 5 native Arabic) on the wired Design-Practice prototype: Home, Markets, Search and Stock Detail, plus the Search no-results and connection-error states.

**In scope:** orientation, security identification, reading market status versus quote freshness, reading the period behind a change, search recovery, and Arabic/RTL reading order.

**Out of scope:** trading, funding, Portfolio (no Direction C screen yet), live data, visual brand choices (font, blue, action colour) and real search retrieval. All values in the prototype are labelled sample data, and participants are told so.

## Research questions

Each question tests one claim Direction C makes. A claim fails if most participants in either language group get it wrong.

| # | Direction C claims | Research question | Tested in tasks |
| --- | --- | --- | --- |
| RQ1 | Home answers "how am I doing?" before market news | Can participants state their portfolio value and today's change within 30 seconds of landing, unprimed? | T1 |
| RQ2 | Home and Markets have distinct purposes | Can participants explain what each screen is for, and go to the right one for a market question? | T1, T2 |
| RQ3 | Company + symbol + exchange identifies a security | Do participants pick the intended bank on the intended exchange, and know which exchange it trades on? | T3, T4 |
| RQ4 | Market status and quote freshness are separate | Do participants know the market is closed and that the price is a sample from 27 Nov, 15:00 GST, not live? | T4 |
| RQ5 | Every change carries its period | Can participants say what period a change covers (Today, 1M) and that it is compared with the previous close? | T4, T5 |
| RQ6 | Range control is clear | Do participants change the chart range without help, and read the new period correctly? | T5 |
| RQ7 | Search failures are recoverable | Do participants tell "no results" apart from "connection error", and take the right next step? | T6 |
| RQ8 | The Arabic version is as clear as English | Do Arabic participants succeed at the same rate, without misreading numbers, signs or currency? | All (AR group) |

## Participants

10 participants, all UAE residents, recruited so each language group covers both experience levels. Five per group surfaces most recurring problems in a qualitative test; it does not support statistical claims.

| Group | Count | Experience mix | Session language |
| --- | --- | --- | --- |
| English | 5 | 2 beginners, 3 experienced | English prototype |
| Arabic | 5 | 2 beginners, 3 experienced | Arabic prototype, Arabic-speaking moderator |

**Screener: include if all are true**

- Lives in the UAE and uses a smartphone banking or payments app weekly
- Beginner: interested in investing, has not bought a listed stock in the last 12 months
- Experienced: has traded ADX or DFM stocks at least 3 times in the last 12 months, on any app
- Arabic group: Arabic is their first language and the language they read most comfortably on a phone
- Mix of ages (at least one participant over 45 per group) and at least two women per group

**Exclude**

- Anyone working in UX, product design, or at a broker, bank product team or exchange
- Anyone who took part in a test of this product in the last 6 months

**Incentive:** to confirm (a typical range is a voucher per 45-minute session).

## Setup

Sessions are 45 minutes, moderated one-to-one, on the participant's own phone where possible so the Arabic rendering and text size match real use.

| Item | Decision |
| --- | --- |
| Prototype | Design-Practice, page "16 — Foundation Explorations / Approval": C screens EN + AR, flow starts at C/Home/EN and C/Home/AR |
| Frames | 440 × 956 review frames; at least 2 sessions per group on a 360-wide Android phone |
| Format | In person (preferred) or remote video with phone screen sharing |
| Roles | Moderator (Arabic-speaking for the AR group), one note-taker, optional observer muted |
| Recording | Screen + audio, with written consent; no faces needed |
| Disclaimer read aloud | "Everything you see is sample data. Nothing is live, and you cannot buy or sell anything." |
| Note template | One row per task: success, time, path taken, quotes, errors, SEQ score |

Run one pilot session (any colleague outside the project) to check prototype links and timing before the real sessions.

## Session script

The moderator never names a screen, tab or button the participant has to find. Answer questions with "What would you expect?"

1. **Welcome and consent (3 min).** "We're testing a design, not you. There are no wrong answers. Please think aloud as you go." Read the sample-data disclaimer. Confirm recording consent.
2. **Warm-up (4 min).** "How do you check how your money or investments are doing today?" "Have you used an app to look at ADX or DFM stocks? Which one?"
3. **First impression (removed; its 3 min go to the tasks).** Removed: showing Home before T1 would prime it. T1 now starts cold on Home; ask "What is this screen for?" right after T1 instead.
4. **Tasks T1–T6 (28 min).** One scenario at a time, read aloud and shown on a card. After each task: "On a scale of 1 to 7, how easy or difficult was that?" (SEQ).
5. **Comprehension check (5 min).** On Stock Detail, ask the four questions in T4 again without hints if they weren't answered during the task.
6. **Debrief (5 min).** "What was most confusing?" "What would make you trust the numbers more?" "If this app existed, what would you use it for first?" Thank them and explain the incentive.

## Tasks

Six tasks, in this order. Scenarios avoid the words on the screen (no "search", "Markets" or "range") so we test findability, not word matching.

| Task | Scenario (read aloud) | Success = | Watch for |
| --- | --- | --- | --- |
| T1 · Orientation | "You open the app in the morning. How are your investments doing today?" | States value and today's gain with sign and period, from Home, in ≤ 30 s | Reading index rows as their own money; tapping the portfolio card (no destination yet, note expectation) |
| T2 · Market view | "You want to see how the Dubai market did overall." | Reaches C/Markets via the tab and names the DFM General Index value and change | Looking for it on Home; confusing ADX and DFM |
| T3 · Find a company | "A friend mentioned a big Dubai bank. Find it. You only remember it has 'bank' in the name." | Opens Emirates NBD (ENBD · DFM) from the results | Choosing FAB or DIB; not using the exchange label to decide |
| T4 · Read the quote | On Stock Detail: "Tell me what you can about this price." Then, only if not covered: (a) Which exchange? (b) Could you buy or sell this right now? How can you tell? (c) How up to date is this price? How can you tell? (d) Today's change, and compared with what? | (a) DFM (b) No, market closed (c) Sample from 27 Nov, 15:00 GST (d) +⃃0.18, +1.47%, vs previous close | Treating "closed" as an error; missing that the price isn't live; reading the Dirham sign as a letter |
| T5 · Change the period | "How has this stock done over the last year?" | Taps 1Y unaided, then states the period and rough direction | Not noticing the chips; reading the 1M chart as a year; misreading the changed y-axis scale |
| T6 · Search recovery | Show No results, then Connection error: "What happened here, and what would you do next?" | Distinguishes "nothing matches" from "couldn't load"; picks Clear search vs Retry correctly | Retrying on no-results; assuming the company isn't listed on connection error |

## Measures and thresholds

A task passes when it meets its threshold in **each** language group separately, so a strong English result can't hide an Arabic failure.

| Measure | How it's captured | Pass threshold per group (n=5) |
| --- | --- | --- |
| Task success | Success / partial / fail, per the Tasks table | ≥ 4 of 5 succeed unaided on each task |
| Comprehension (T4 a–d) | Correct / incorrect per question | ≥ 4 of 5 correct on (b) closed and (c) not live; these are trust-critical |
| Critical errors | Wrong security opened, money figure misread, closed market read as live | 0 tolerated on T3 and T4; any one is a Critical finding |
| Time on task | Note-taker stopwatch | T1 ≤ 30 s median; others recorded, not scored |
| Ease (SEQ, 1–7) | Asked after each task | Median ≥ 5.5 per task |
| Trust | Debrief: "How much would you trust these numbers?" (1–5) | Recorded with reasons; quotes feed the copy pass |

## Arabic and RTL checks

The Arabic moderator watches for these during the tasks and asks about them in the debrief if they didn't come up. Any misread number is a Critical finding.

- **Signed amounts:** does "+⃃0.18 (+1.47%)" read as a gain, with the sign belonging to the number? Ask: "Is this going up or down, and by how much?"
- **Dirham symbol:** recognised as the dirham without explanation? Is the symbol before the number natural in Arabic, or expected after it (the old "د.إ" habit)?
- **Western digits:** comfortable throughout, or does anyone expect Arabic-Indic digits (٠–٩)? Record preference; don't change it mid-study.
- **Chart direction:** time runs left to right on the chart. Do participants read the oldest date on the left correctly, or expect it mirrored?
- **Mixed runs:** "ENBD · DFM · سهم" and the date range under the chart: any confusion over reading order?
- **Wording:** collect every word that felt translated, formal or unclear (for example "بيانات توضيحية", "مقارنة بالإغلاق السابق") and the participant's own word for it.
- **Long names:** the two-line company name on Stock Detail. Does it push key information too far down at 360 width?

## Analysis and decision rules

Within 2 days of the last session, the moderators and note-takers cluster observations per task and per language group, then rate each issue.

| Severity | Definition | Example |
| --- | --- | --- |
| Critical | Wrong financial understanding or wrong security; blocks the task | Reads a sample closed price as live; opens FAB instead of ENBD |
| Major | Task done but with confusion, backtracking or a wrong first path | Looks for the DFM index on Home first |
| Minor | Hesitation or wording friction; no wrong outcome | Pauses over "Compared with previous close" |

**Decision rules**

1. **Advance C to full refinement** if every task passes in both groups and there are no Critical issues.
2. **Fix and re-test the affected screens** (3 + 3 participants) if any Critical issue appears, or a task fails in one group only.
3. **Rethink the hierarchy** (borrow from A or B) if RQ1 or RQ2 fails in both groups: that means C's core claim, personal first and market second, isn't landing.

The output is a one-page findings summary per research question, a severity-ranked issue list with screen links, and the recommended decision.

## Pre-session checklist

- [ ] Wire the 30 range interactions in the Price history set (On tap → Change to)
- [ ] Wire screen links: Markets tab → C/Markets, search field → C/Search, Emirates NBD row → C/Stock Detail, back arrows → Back; same for Arabic
- [ ] Set flow starting points on C/Home/EN and C/Home/AR
- [ ] Add a way to reach the No results and Connection error states (or show them as cards in T6)
- [ ] Fix the two copy nits: "· Today" spacing, and "Compared with previous close" on Stock Detail
- [ ] Native Arabic speaker reviews all Arabic copy before sessions
- [ ] Run the pilot session and fix any broken links
- [ ] Recruit 10 participants against the screener; book an Arabic-speaking moderator
- [ ] Prepare consent form (EN + AR), task cards and note template

**Open questions**

- Incentive amount and recruitment channel?
- In person (where?) or remote?
- Should the portfolio card tap show a placeholder screen, or stay unlinked and just record what people expect?
