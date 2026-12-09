---
name: luminal-frontend-structure
description: Use for Luminal storefront UI audits, layout and typography review, motion or responsive changes, and before-and-after verification of public pages.
---

# Luminal storefront UI review

This workflow adapts layout critique and evidence-based auditing from
[Impeccable](https://github.com/pbakaus/impeccable). Follow the repository
[design record](../../../DESIGN.md), [UI and motion rules](../luminal-commerce/references/ui-rules.md),
and approved page scope.

1. **Identify the visitor task.** Record the route, state, intended focal point,
   and next action. Inspect the actual component and its shared tokens. Capture
   the affected state before edits when a browser is available.
2. **Audit representative states.** Check reading order, grouping, spacing,
   visual hierarchy, image framing, contrast, focus, and overflow. Choose the
   checks that match the route:
   - Home motion: loading and settled hero, gallery handoff in both scroll
     directions, six settled photos, and mobile or reduced-motion fallback.
   - Archive: record image and navigation, contrasting labels, and a narrow
     viewport.
   - Raffle: visible release state, enabled or unavailable action, and its
     explanation. Use the repository's release fixtures to cover relevant states.
3. **Cross-check and prioritize.** Use the [Commerce visual smoke](../../../scripts/qa/site-visual-smoke.mjs)
   and its Home and Raffle axe reports. Use the locked tools in the
   [Design QA guide](../../../docs/qa/design-qa.md) for Impeccable on source or a
   public preview, DESIGN.md lint, and Lighthouse on public routes. Confirm
   findings in the rendered state and resolve conflicts against the project design. Use
   [MotionSites](../motionsites-web-builder/SKILL.md) when a specific artistic or
   motion reference helps the approved change.
4. **Compare and report.** Make the bounded fix in the existing components.
   Check the same representative states after editing. Collect route, viewport,
   state, practical impact, and source location for each confirmed finding.
   Mark relevant states that could not be exercised. Claim real-device motion
   and performance only when you have device evidence.

For design-rule updates, verify that each new rule describes an approved choice
and trace each documented token to the code or existing component. Reference
external design guidance where it informs a decision.
