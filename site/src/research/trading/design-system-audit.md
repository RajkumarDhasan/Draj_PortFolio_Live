---
title: "Design System Audit"
group: "Visual and bilingual design"
order: 1
---

Figma contains Primitive, Semantic, Component and Measures collections under Amanah. Semantic and Component collections have Light and Dark modes; Measures has 4–64 spacing and a 24 px screen-margin token. The components page contains a five-variant mobile header set, five-variant bottom navigation set, 20 button variants, six stock-card variants, inputs, notices, banners, portfolio balance and fee/order summaries. The chart page includes line, bar, sparkline, area and scatter component sets. Earlier explorations are archived separately.

## Findings

1. **Action color drift:** `color/action/primary` aliases the blue-500 primitive (#009EE2), while a yellow-500 primitive (#FFC72C) exists. Sampled primary actions are blue. This conflicts with the earlier explicit blue=identity/yellow=action decision. Confirm the current brand rule before changing the token.
2. **Brand drift:** blue-500 is #009EE2, whereas the earlier user direction specified #004F9E. The system also has a blue-800 value close to #003F7E. This is a decision-history conflict, not a technical error by itself.
3. **Shell drift:** Home has a 64 px status bar plus 51 px header; other primary screens have 24 px blank safe area plus 64 px header. The bottom safe area is 34 px on Home and 32 px elsewhere. Home's indicator starts at y=922 and navigation ends at y=939, creating 17 px of frame overlap.
4. **Positive structure:** sampled screen backgrounds, header padding, content padding, navigation and button properties have variable bindings. Major screen shells use vertical auto layout; cards and controls are instances.
5. **Further QA:** text styles, state coverage for every component, Dark-mode specimens, and contrast of all semantic pairs were not exhaustively verified. They remain audit tasks, not assumed defects.
6. **Arabic typography gap:** all 17 local Amanah text styles use DM Sans. No Arabic style or bilingual component specimen was found in the inspected active pages. Arabic type, line height and mixed-script behavior need separate validation.

The next design pass should reconcile the action-color decision, normalize the shell, then verify component instances and text styles. No component changes were made during this audit.

## Read-only visual-system verification — next-phase request

On 28 November, variable values, typography/effects, component/chart inventories, sampled component construction, Home and stock detail were inspected again. [26-al-futtaim-visual-design-direction.md](/trading/research/al-futtaim-visual-design-direction/) contains the Keep/Improve/Extend/Avoid direction and actual values. The latest stakeholder instruction preserves existing identity; no palette migration is authorized or applied.

Additional evidence: primary button text `1080:248` binds to white secondary-background token `1037:368`, despite a dedicated button-text chain resolving to dark ink. White on its #009EE2 fill is approximately 3.005:1 at 16 px; proposed reuse of the intended dark-text token gives approximately 5.904:1. Home Add money `1082:750` uses legacy `Collection 1 / Color/Brand color/Dark` (#F9DC5C), not Amanah yellow/500. These are binding/ownership issues to reconcile without inventing a new palette. Comparison-bar and timeline components already exist, although a comparison journey and period behavior are absent/unverified. Button focus is not a named variant in the active 20-variant set. No whole-library accessibility compliance is claimed.
