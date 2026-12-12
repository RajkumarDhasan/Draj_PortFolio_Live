---
title: "Design QA Baseline"
group: "Validation and outcomes"
order: 1
---

No application build was available for Figma-to-implementation comparison. The following are Figma observations, not runtime defects.

| Check | Result |
| --- | --- |
| Main frame dimensions | 31/31 primary and 8/8 state frames are 440×956 |
| Prototype destinations | 163 primary-screen reactions inspected; none pointed to a missing node |
| Safe-area consistency | Home shell differs from 30 other primary frames |
| Primary action semantics | Blue action token and visible blue order buttons conflict with earlier yellow-CTA direction |
| Chart choice | Portfolio allocation uses horizontal bars; no pie/donut found in primary screens |
| Chart behavior | Period controls visible but no period reactions found |
| Scroll clearance | Vertical overflow configured; several content frames exceed viewport and require device-prototype validation |
| Live data accuracy | Figma reference board explicitly says all financial values are illustrative |

After source access: run app, capture each key screen at 440×956, compare against Figma, test navigation, search, amount validation, order recovery, scrolling, accessibility and financial calculations. Record screenshots and reproducible defects here.
