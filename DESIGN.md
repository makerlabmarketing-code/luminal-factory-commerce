---
version: alpha
name: Luminal Factory Commerce
description: A dark editorial storefront for artisan keycaps and collectible objects.
colors:
  canvas: "#050505"
  surface: "#0A0A0A"
  elevated: "#111111"
  primary: "#F2F2F0"
  actionText: "#050505"
  textMuted: "#9A9A96"
  outline: "#8B6D41"
  outline-variant: "#C59B4E33"
  focus: "#B9E9FF"
  info: "#DCEFF7"
  danger: "#FFD2D2"
typography:
  body:
    fontFamily: "Helvetica Neue, Segoe UI, ui-sans-serif, system-ui, sans-serif"
  metadata:
    fontFamily: "SFMono-Regular, Consolas, ui-monospace, monospace"
rounded:
  detail: "0.25rem"
  control: "0.5rem"
  surface: "0.75rem"
  feature: "1.5rem"
  pill: "999px"
spacing:
  pageInset: "1rem"
components:
  storefront:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
  editorialMetadata:
    textColor: "{colors.textMuted}"
    typography: "{typography.metadata}"
  materialFrame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.feature}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.surface}"
  elevatedSurface:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.primary}"
  primaryAction:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.actionText}"
    rounded: "{rounded.control}"
  secondaryAction:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
  field:
    backgroundColor: "{colors.elevated}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
  statusBadge:
    rounded: "{rounded.pill}"
  scrollCue:
    textColor: "{colors.focus}"
  informationMessage:
    textColor: "{colors.info}"
    rounded: "{rounded.control}"
  errorMessage:
    textColor: "{colors.danger}"
    rounded: "{rounded.control}"
---

## Overview

A contemporary artisan gallery with one clear subject per scene. Let the object
carry the visual weight. Use editorial asymmetry and dark space to separate
chapters while keeping release and archive links easy to find.

`src/app/globals.css` supplies the live tokens. This document records their
intended visual use. The
[UI and motion rules](.agents/skills/luminal-commerce/references/ui-rules.md)
cover interaction and acceptance. Update the token record with the corresponding
CSS change when an approved visual value changes.

## Colors

Use canvas, surface, and elevated tones to establish depth. The primary tone
is both the foreground text and the fill of the main action. Use
`--border` (`outline-variant`) for quiet dividers and `--control-border`
(`outline`) for a field boundary.
Use `--ice` for keyboard focus. Feed account and raffle feedback from the
status roles and give each status a text label. Across Luminal, blue denotes
information, green success, amber warning, and red errors. Keep colorways and
the champagne-gold and resin accents for media, lighting, and brand surfaces.

## Typography

Use the sans stack for headlines, reading text, and controls. Use the mono stack
for short labels and metadata. Keep editorial scale in display headings and
increase density through grouping, with readable body text and action labels.

## Layout

Align headings, actions, and media to the same container. Give large imagery room
and preserve its crop and subject at each breakpoint. Set section spacing with
the existing fluid gutters, with a 1rem minimum page inset. Fit each breakpoint to its reading order and keep
keyboard order aligned with it.

## Elevation & Depth

Use photography, lighting, and overlap to create depth. Apply a quiet surface
or subtle rim where a control or image frame benefits from separation.

## Shapes

| Role | CSS token | Use |
| --- | --- | --- |
| Detail | `--radius-detail` | Thumbnail in a control |
| Control | `--radius-control` | Button, input, select, and colorway link |
| Surface | `--radius-surface` | Card, panel, and inset media frame |
| Feature | `--radius-feature` | Main editorial frame or featured media |
| Pill | `--radius-pill` | Status badge and existing brand navigation capsules |

Keep custom shapes for the logo, artwork and moving gallery masks. A
thumb-size element inside a card can use the detail radius. Keep the radius on
the component that draws or clips the surface so its corners match its border.

## Components

Use `ButtonLink` for the primary and secondary navigation actions and the shared
text link for quieter editorial destinations. Keep release labels, titles, media,
and actions grouped so a collector can read state before acting. Maintain
component-level focus and feedback when a parent has a material highlight.

Review changes against the existing [Design QA workflow](docs/qa/design-qa.md).

## Do's and Don'ts

- Let one object or collection lead each scene.
- Prefer approved Luminal photography and media for product surfaces.
- Use a quiet dark surface for forms and preserve status and action contrast.
- Review representative browser states before treating an isolated style as a reusable pattern.
