# Portfolio redesign decisions

## Visitor task

A recruiter should understand the designer's focus, browse five projects in order, and reach a case study in one deliberate action. On a phone, the same path should feel as direct as an app: a persistent four-destination dock, one project in view, and swipe or visible arrow controls.

## Reference review

- [ADPList's portfolio examples](https://adplist.org/blog/top-11-design-portfolio-examples-for-inspiration) includes motion-led case studies and horizontal galleries. I used the idea of a project as a large, legible stage, while keeping conventional navigation and direct links.
- [Sujan Khadgi's one-page portfolio](https://onepagelove.com/sujan-khadgi) uses a visual project carousel. The adaptation here is a single selected project with explicit arrows and named tabs, so browsing never depends on a gesture.
- [The App Store's editorial Today surface](https://apps.apple.com/us/story/id1706582433) informed the mobile approach: a prominent visual story leads to its details. [Apple's tab-bar guidance](https://developer.apple.com/design/human-interface-guidelines/tab-bars) informed the persistent four-destination dock. The portfolio uses those navigation ideas without copying an app's visual identity.
- [Nielsen Norman Group's UX portfolio guidance](https://www.nngroup.com/articles/ux-design-portfolios/) emphasizes the problem, role, process, design images and results. The existing Taggo, TheEvents and Noma case studies already pair problems with specific design decisions; the Trading case now adds the documented audit, low-fidelity structures and high-fidelity specimens.
- [WCAG 2.2 animation guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) and [pause guidance](https://www.w3.org/WAI/WCAG21/Understanding/pause-stop-hide.html) informed the removal of automatic project rotation and the reduced-motion mode. The selected-project transition takes 0.38 seconds and disappears with reduced-motion preference.
- [WCAG 2.2 target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) informed the mobile dock and project controls. Visual review at narrow widths and assistive-technology testing are still needed after deployment.

## Local design decisions

The previous cards clipped screenshots inside a short media slot. This revision presents the actual portrait artboards in a full-height stage with `object-fit: contain`, space around each image, and no simulated phone bezel. The hero also uses project screens as the main artwork rather than a generic atmospheric background.

The Trading process content draws from the project's own `07-mobbin-pattern-research.md`, `26-al-futtaim-visual-design-direction.md`, `28-low-fidelity-structural-recommendations.md`, and `29-foundation-design-explorations.md`. Research and design proposals are identified as such. The case study does not claim user-test outcomes, production accessibility, live market data or trading execution.
