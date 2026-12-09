---
name: motionsites-web-builder
description: Use for MotionSites requests and focused visual redesigns of Luminal Factory storefront pages. Review the existing site, apply one visual or motion reference, and verify the result with desktop and mobile screenshots.
---

# MotionSites Web Builder for Luminal Factory

Adapted from [MotionSites Web Builder v2.0.0](https://github.com/Motionsites-AI/claude-skill/tree/a57e6d245ec4982fd804db5ac38711569bdfd094/plugins/motionsites-web-builder/skills/motionsites-web-builder). The bundled references retain the upstream [license](LICENSE). The upstream examples and media shelf are available from that source under their own terms.

1. **Review the current page.** Start with the [storefront design record](../../../DESIGN.md), [UI and motion rules](../luminal-commerce/references/ui-rules.md), and the approved page scope. Capture the affected state on desktop and phone before editing. Identify the main subject, the visitor's next action, and the visual issue for each breakpoint. For motion, capture an entrance or handoff frame as well as the settled state.
2. **Choose one reference.** Read [the upstream design index](https://github.com/Motionsites-AI/claude-skill/blob/a57e6d245ec4982fd804db5ac38711569bdfd094/plugins/motionsites-web-builder/skills/motionsites-web-builder/examples/INDEX.md) or find a single relevant technique in the [technique index](references/techniques/INDEX.md). State which principle addresses the observed issue. Adapt that principle to Luminal's composition, typography, palette, and approved photography. Use [craft guidance](references/craft.md) for specific spacing, type, or pacing choices.
3. **Make a bounded change.** Work in the existing components and styles. Prioritize the main object and next action. Apply media, depth, and motion only where they clarify those priorities. Preserve approved product copy, scroll choreography, business rules, and reduced-motion behavior unless the request changes them.
4. **Capture and compare.** Follow the [storefront review workflow](../luminal-frontend-structure/SKILL.md) to view and compare the same browser states after editing. Use the [MotionSites review rubric](references/review.md) to prioritize broken media, overflow, clipping, reading order, and the weakest visual issue. Verify keyboard and touch interaction in the changed area. If the browser or a particular state is unavailable, record the gap. Report the reference, visible change, and verification results.

The repository harness supplies screenshots. This skill requires no MotionSites account, marketplace plugin, or runtime dependency.
