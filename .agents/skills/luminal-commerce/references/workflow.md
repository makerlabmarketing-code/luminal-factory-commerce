# Development Workflow

## Core Workflow

Luminal Factory uses a design-led, specification-first workflow.

The intended sequence is:

1. Discuss.
2. Lock the experience script.
3. Specify.
4. Clarify.
5. Plan.
6. Create tasks.
7. Analyze.
8. Implement.
9. Validate.
10. Converge.

Do not skip directly from a loose idea to full-page implementation.

This file is the authoritative owner of the specification-first workflow, page approval gates, implementation sequence, validation expectations, documentation triggers, and completion summaries.

## Current Project Phase

The storefront is currently in foundation and design-definition phase.

The team is discussing pages individually.

Do not implement a complete page before the page experience has been approved.

Current design discussions may include:

- information hierarchy
- page story
- section order
- interaction
- motion
- 3D usage
- commerce role

## Before Editing

For any non-trivial task:

1. Inspect the repository.
2. Read relevant skill references.
3. Locate existing implementation.
4. Trace dependencies and callers.
5. Inspect package scripts.
6. Identify data and domain impact.

Do not assume the project matches a generic Next.js starter.

Completion criteria:

- the relevant authoritative reference files have been read
- the existing route, component, service, data, or document owners have been identified
- callers or downstream consumers have been checked where behavior may change
- available package scripts have been inspected before validation commands are chosen
- commerce, Supabase, motion, 3D, or workflow contract impact has been classified

## Planning Rule

Separate:

- what
- why
- how
- execution

### What and Why

Belong in the feature or page specification.

### How

Belongs in the technical plan.

### Execution

Belongs in tasks.

Do not pollute product specifications with premature framework details unless the technology is itself a requirement.

## Page Workflow

For each major page:

1. Define page purpose.
2. Define target user.
3. Define primary action.
4. Define narrative sequence.
5. Define sections.
6. Define primary motion.
7. Define secondary motions.
8. Define data requirements.
9. Define mobile behavior.
10. Define reduced-motion behavior.
11. Approve page script.
12. Create formal spec.
13. Create technical plan.
14. Generate tasks.
15. Implement.

Completion criteria before implementation:

- the page purpose, target user, primary action, narrative sequence, and section order are documented
- primary and secondary motions are identified within the motion budget
- data requirements, mobile behavior, and reduced-motion behavior are documented
- the experience script and formal specification are approved
- the technical plan separates product intent from implementation details
- implementation tasks have clear completion boundaries

## Reference Analysis

External references are studied for specific behavior.

For each reference, identify:

1. What is useful.
2. Why it works.
3. What must not be copied.
4. How Luminal should adapt it.

Do not combine multiple reference sites literally.

Structured reference-analysis workflow is owned by `.codex/skills/reference-analysis/SKILL.md`.

## Implementation Scope

Prefer small reviewable changes.

Avoid requests such as:

    build the full ecommerce website

Prefer tasks such as:

    implement the approved Home hero scene according to the current spec

A task should have a clear completion boundary.

## Repository and Deployment Policy

The owner approved a single-branch delivery model on 2026-08-28 while the
storefront is still in its early build phase:

- `master` is the only long-lived development and Production branch;
- accumulate a coherent, validated local batch on `master`, then push once;
- do not create a feature branch or Pull Request solely to obtain a Preview;
- incomplete live capabilities remain protected by default-false runtime flags
  and explicit production activation gates;
- every push to `master` must pass the repository quality gate before delivery
  and receive a bounded post-deployment smoke after Vercel reaches `READY`;
- GitHub automatic head-branch deletion stays enabled for any exceptional PR
  that is still required for external review or recovery.

This policy changes delivery topology, not security authority. A merge or push
does not authorize production DDL, secret changes, email delivery, Auth
activation, PII collection, payments or other separately gated live actions.

## Existing Code

Before replacing existing code:

- inspect why it exists
- inspect callers
- inspect tests
- inspect related documentation

Do not rewrite unrelated code during a focused task.

## Dependencies

Before installing a package:

1. Verify existing dependencies.
2. Identify the problem being solved.
3. Confirm the package matches project architecture.
4. Avoid overlapping libraries.

Current conceptual technology roles:

- GSAP: timeline and scroll choreography
- Motion: local component interaction
- Lenis: smooth scrolling
- React Three Fiber: custom real 3D scenes
- Model Viewer: simple product 3D inspection
- Supabase: shared backend
- Zod: boundary validation
- React Hook Form: complex interactive forms

Do not install another library that duplicates these responsibilities without explicit justification.

Animation technology choice is owned by `ui-rules.md`. Supabase responsibility is owned by `supabase-contract.md`. Validation and form-library responsibility is owned by `coding-style.md`.

## Agent and Model Selection

Select the lowest-cost model tier that can complete the task accurately within repository gates. Model choice never weakens `AGENTS.md` authority, validation commands, or live-action approval gates.

### Tier Routing

- **Fast / Lightweight tier** (single-pass edits, formatting, copy lookups, test-log triage, read-only file inventories): use for bounded changes with deterministic verification (`lint`, `typecheck`, targeted tests).
- **Standard coding tier** (feature slices, UI/motion refinements, component refactors, fixture updates, PR/commit review): default for normal roadmap tasks once the spec or script is approved.
- **Deep reasoning / Audit tier** (architecture boundaries, Supabase schema/RLS/RPC contracts, HMAC/Auth/payment trust boundaries, multi-file spec convergence, cross-repo drift audits): reserve for ambiguous or high-blast-radius changes.

### Session Discipline and Escalation Guardrails

- Start a fresh session or compact context when switching roadmap slices, after a completed delivery batch, or when context becomes noisy with superseded diffs.
- Read only the smallest relevant skill reference set (per `luminal-commerce/SKILL.md`); do not bulk-load unrelated specs or docs.
- **No automatic paid escalation:** Do not enable paid API upgrades, higher-cost billing tiers, new SaaS seats, or paid Supabase branches to unblock routine work; escalate to the owner when a decision introduces recurring cost.
- **Equal verification bar:** Regardless of model tier, report only commands actually run, distinguish fixture/smoke checks from physical-device or authenticated acceptance, and never skip `npm run check` before delivery.

## Validation

After code changes, use the repository's actual package scripts.

Do not assume a script exists.

Inspect available scripts with:

    npm run

Expected validation may include:

- lint
- typecheck
- build
- tests

If the repository defines a `check` script, use it.

If not, run the relevant individual scripts.

## Motion Validation

For motion-heavy work, validate:

- initial load
- route transition
- pointer interaction
- scroll interaction
- resize
- repeated interaction
- cleanup after unmount
- reduced motion
- mobile fallback

Do not consider an animation complete because it looks correct on the first desktop load.

## 3D Validation

For 3D scenes, validate:

- asset load failure
- slow asset load
- resize
- device pixel ratio
- mobile
- interaction conflicts
- memory growth
- scene cleanup
- reduced motion fallback

Avoid keeping unnecessary rendering loops alive.

## Commerce Validation

For commerce-related changes, verify:

- server trust boundary
- authentication assumptions
- lifecycle state rules
- duplicate submissions
- stale client data
- time-based state
- error handling

Do not enforce critical commerce rules only in visual state.

## Documentation

Update documentation when changing:

- architecture
- domain contracts
- commerce states
- Supabase assumptions
- motion conventions
- repository workflow

Do not update documentation for trivial implementation details.

## Completion Summary

After a task, provide:

1. What changed.
2. Important files.
3. Validation performed.
4. Known limitations.
5. Unresolved contract decisions.

Do not claim validation passed unless the relevant command was actually run successfully.
