---
name: luminal-commerce
description: Use when working on the Luminal Factory storefront, page scripts/specs, raffle commerce, Supabase contracts, architecture, UI, motion, 3D, coding conventions, or repository workflow.
---

# Luminal Factory Commerce Skill

Use this skill for non-trivial Luminal Factory storefront work.

This skill is a progressive-disclosure map. Read the smallest reference set that can govern the task, then stop unless another branch becomes relevant.

## Always Check

Before making architectural, commerce, UI, data, or workflow decisions:

1. Identify the task branch below.
2. Read the listed reference files.
3. Confirm whether the task changes a durable project contract.
4. If a durable contract changes, update the authoritative reference file before or with the implementation.

Completion criterion: the task is governed by the relevant authoritative reference files, not by duplicated rules from memory.

## Authority

`AGENTS.md` defines repository-level authority order and gates.

Luminal Factory's approved product direction, commerce contracts, architecture boundaries, workflow, and visual identity override generic UI guidance and external references.

External websites are references only. Use `.codex/skills/reference-analysis/SKILL.md` for structured reference analysis.

## Companion Quality Skills

These repository-local skills may be used after the Luminal authority files have been read:

- `.agents/skills/frontend-design/SKILL.md` for distinctive composition and typography critique;
- `.agents/skills/design-taste-frontend/SKILL.md` for design read, anti-template direction, density, motion, material, and restraint review;
- `.agents/skills/luminal-frontend-structure/SKILL.md` for evidence-based storefront UI review and selected responsive, motion, and accessibility checks;
- `.agents/skills/motionsites-web-builder/SKILL.md` for a reference-led visual redesign with desktop and mobile before/after review;
- `.agents/skills/vercel-react-best-practices/SKILL.md` for React/Next.js performance review.

Use the quality layers in that order when a frontend task needs all of them: Luminal authority first, then art direction, then structural review, then implementation/performance checks.

They are advisory. They never override approved Luminal page scripts, `ui-rules.md`, architecture, commerce behavior, Supabase boundaries, accessibility, or Production gates.

## Branches

### Project identity and boundaries

Read `references/project-context.md`.

Use it for repository purpose, product identity, current phase, storefront versus ERP responsibilities, and high-level commerce priority.

### Specification-first workflow

Read `references/workflow.md`.

Use it for planning, page approval gates, implementation sequence, dependency decisions, validation, documentation updates, and completion summaries.

### Commerce behavior

Read `references/commerce-domain.md`.

Use it for raffle, products, variants, sale types, orders, payments, refunds, shipments, preorder, commissions, inventory meaning, archive meaning, lifecycle states, revenue rules, and domain change rules.

### Supabase and data contracts

Read `references/supabase-contract.md`.

Use it for database access, Supabase clients, authentication, RLS assumptions, trusted enforcement, generated database types, storage, schema changes, and data ownership.

### Architecture

Read `references/architecture.md`.

Use it for application structure, route responsibility, server/client boundaries, shared domain strategy, service layer decisions, feature organization, data ownership, performance boundaries, and future monorepo considerations.

### UI, motion, and 3D

Read [DESIGN.md](../../../DESIGN.md) for visual tokens and component usage, and [UI and motion rules](references/ui-rules.md) for interaction, motion, 3D, responsive behavior, and accessibility.

For an audit or visual redesign, follow the [storefront UI review](../luminal-frontend-structure/SKILL.md). Use MotionSites when the change needs a specific artistic or motion reference.

### Coding conventions

Read `references/coding-style.md`.

Use it for TypeScript, React, Next.js conventions, naming, validation, error handling, Supabase query placement, styling, motion code, comments, imports, and file conventions.

### Storefront UI implementation

Read `references/storefront-ui.md` when implementing responsive storefront presentation, reusable UI, accessibility, media, or loading/error/empty states.

### Repository cleanup

Read `references/repository-cleanup.md` when auditing duplicates, dead code, obsolete files, or canonical replacements.

### PR delivery

Read `references/pr-delivery.md` when preparing, reviewing, merging, deploying, or handing off a bounded roadmap slice.

## Cross-Branch Contract Changes

Some changes require more than one reference:

- Commerce concept or lifecycle change: `commerce-domain.md`; also `supabase-contract.md` when persistence or enforcement changes.
- Supabase schema, RLS, or storage change: `supabase-contract.md`; also `commerce-domain.md` when domain meaning changes.
- Major page or feature implementation: `workflow.md`; plus the branch references for commerce, UI, architecture, or data impact.
- Motion-heavy or 3D implementation: `ui-rules.md`; also `architecture.md` when component boundaries, asset loading, or performance boundaries change.
- New dependency: `workflow.md`; also the domain reference that owns the problem being solved.
