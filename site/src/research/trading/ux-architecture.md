---
title: "UX Architecture"
group: "Architecture and interaction"
order: 3
---

Screen contracts are partially documented on the Figma IA page. The audit records these key decisions:

| Screen | Primary user question | Primary action | Main uncertainty |
| --- | --- | --- | --- |
| Home | How am I doing and what can I explore? | Explore or add money | Portfolio data is illustrative |
| Markets | What is happening and which company should I inspect? | Open a stock | Search does not handle queries |
| Stock detail | What is this stock doing and what does it mean? | Invest after review | Chart period is static; data source unknown |
| Invest amount | What am I buying and what will it cost? | Review order | Amount cannot be edited in prototype |
| Order review | Is this the order I intend to submit? | Submit order | Execution and duplicate prevention unknown |
| Portfolio | How has my money changed? | Open holding/performance/activity | Calculation and refresh rules unknown |

The visible decision hierarchy is generally restrained. Improve contracts only after requirements and usability evidence establish which information must appear before action.

## Proposed architecture following research

The stakeholder has requested a proposal before major design implementation. [27-ux-architecture-proposal.md](/trading/research/ux-architecture-proposal/) defines purpose, priority, actions, states, exits and dependencies for Home, Markets, Search, stock detail, charts, Watchlist, comparison, Portfolio, Buy and Sell. It preserves the current five destinations and visual system. Trading is provisional, comparison launch scope remains open, and both audiences use progressive disclosure. [28](/trading/research/low-fidelity-structural-recommendations/) supplies ten review diagrams, not implemented screens.
