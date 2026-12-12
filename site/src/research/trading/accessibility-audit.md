---
title: "Accessibility Audit"
group: "Visual and bilingual design"
order: 2
---

The Figma accessibility board documents redundant gain/loss cues, touch targets, number formatting, screen-reader phrasing, reduced motion and Arabic/RTL considerations. Observed gain/loss labels include arrow, sign, percentage and text context; this is a positive design pattern.

## Gaps requiring validation

- Color contrast has not been measured across all text, chart and button token pairs in Light and Dark modes.
- Figma cannot prove screen-reader labels, focus order, keyboard use, dynamic text resizing or reduced-motion behavior in a running app.
- The Home status bar differs from the blank safe area used on other screens; check consistent status information and device inset handling.
- Static chart period controls cannot expose selected values or updated summaries to assistive technology until interaction is specified.
- Currency is mixed across AED and USD examples; screen-reader announcements and exchange context require explicit rules.
- English and Arabic are confirmed. No Arabic text or RTL specimen was found in inspected active-project Figma nodes; language-specific reading order, pronunciation, number formatting and error text remain unverified.

Reference target: WCAG 2.2 AA where applicable. This file records gaps only; it does not claim conformance.

## Measured sample — 28 November visual-direction audit

Primary main-component label `1080:248` is white, 16 px DM Sans SemiBold, on #009EE2. Calculated relative-luminance contrast is approximately **3.005:1**, below the 4.5:1 normal-text target. The existing intended dark-ink text token #111827 yields **5.904:1** on the same fill. Propose fixing the binding, not changing the brand colour; no change applied. Stock detail's Invest button was visually observed with the white-on-blue treatment.

Other sampled pairs: #006B99/white **5.894:1**; #667085/#F9F8F8 **4.693:1**. Primary blue/white is approximately **3.005:1** for essential graphic marks, so actual opacity/surface/state must be checked. These calculated solid-colour pairs are not a full screen, focus, Dark-mode or assistive-technology audit. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).
