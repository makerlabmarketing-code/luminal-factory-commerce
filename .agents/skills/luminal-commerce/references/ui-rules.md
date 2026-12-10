# UI and Motion Rules

## Ownership

This file owns storefront interaction, motion, responsive behavior, and
accessibility acceptance. The repository [design record](../../../../DESIGN.md)
owns the documented visual system and explains how the live tokens are used.
Read both for storefront UI changes. Apply external references within the scope
of the approved page script and the project's existing design.

## Product Priority

Presentation priority:

1. Object.
2. Story.
3. Commerce.

This does not mean commerce controls should be hard to find.

Product media should receive visual priority.

Commerce actions must remain clear and responsive.

## Motion Philosophy

Motion communicates:

- material
- weight
- assembly
- depth
- transition between states

Motion should not exist only to decorate.

## Motion Vocabulary

### ASSEMBLE

Fragments align into final form.

Use for:

- hero typography
- selected identity moments
- object titles

### SLICE

Visual material separates into vertical or faceted sections.

Use for:

- page transition
- selected image reveals
- crystal-inspired transitions

### DEPTH

Objects approach or recede from the viewer.

Use for:

- hero objects
- product focus
- raffle presentation

### REFRACTION

Light shifts across a surface.

Use for:

- crystal materials
- selected CTA states
- object interaction

### SETTLE

Motion resolves with physical weight.

Allow subtle lag or controlled overshoot.

### VEIL

A full-screen transition layer.

Use between selected major experiences.

Do not apply a full viewport transition to every minor action.

## Motion Budget

Each viewport may contain:

- 1 primary motion
- a maximum of 2 secondary motions

Example hero:

Primary motion:

- 3D object scene

Secondary motions:

- typography assembly
- pointer interaction

Do not add additional random particles or continuous background effects to the same viewport.

## Animation Technology

Use the simplest appropriate technology.

### CSS

Use CSS for:

- hover
- simple transforms
- simple opacity
- basic state change

### Motion

Use Motion for:

- component interaction
- local layout transition

### GSAP

Use GSAP for:

- timelines
- scroll choreography
- pinned sequences
- page transitions
- complex state transitions

### React Three Fiber

Use React Three Fiber for:

- real 3D scenes
- custom lights
- custom pointer behavior
- shaders

### Model Viewer

Use Model Viewer for:

- product inspection
- rotate and zoom interaction
- simple GLB presentation

Do not use a WebGL scene for an effect achievable with CSS.

## Home Hero and Gallery

Assess the immersive and featured-Raffle branches separately. A featured release
can lead the page. The immersive branch follows the existing hero, colorway
bubbles, and six-photo gallery sequence.

- Keep the centered Meowhe silhouette clear of the hero title and actions.
- On 3D-capable layouts, show the logo-only entry while the first model frame is
  pending. Show the brand and menu after the logo docks. Check the ready,
  stalled, and error paths so navigation remains available.
- Keep the phone and reduced-motion hero usable with the static product
  photograph. Match object placement and accessible actions to the breakpoint.
- During the gallery handoff, move Meowhe toward center and face forward with
  a short turn. The rising photos follow a shared path with stagger, grow
  uniformly into the foreground, and cover the model before it leaves. Keep
  the rear pass visually smaller and preserve image proportions.
- Let the spiral climb off toward the opposing corner. Begin the staggered
  gallery arrivals from the corners as the spiral tail clears the screen. Keep
  the settled gallery centered with six photos and reachable preview controls.
- Drive the motion from scroll progress for pause, reversal, and fast input.
  Keep natural document scroll, preload the motion photos, and fall back to
  the settled gallery when motion or media is unavailable.

Use the existing [gallery motion calculation](../../../../src/features/home/home-gallery-motion.ts)
and [Home browser checks](../../../../scripts/qa/home-gallery-smoke.mjs) to
confirm the sequence. Keep a separate real-device check when assessing WebGL
performance, touch behavior, or viewport changes on mobile.

## Release and Archive States

Show the published release state with a text label and the corresponding next
action when one is available. Use the existing fixtures for loading and release
variants. Preserve stable image space in Archive records and clear focus for
gallery preview, colorway switching, and all public navigation.

## 3D Asset Rules

Production sculpt masters must not be shipped directly to the browser.

A web model is a derived asset.

Conceptual pipeline:

    Nomad or sculpt master
    -> Blender
    -> decimate or retopology
    -> UV and bake when required
    -> material optimization
    -> web GLB

Use appropriate compression and asset optimization when production assets are finalized.

Do not publish STL manufacturing assets.

## Pointer Interaction

Pointer interaction should feel intentional.

Preferred cursor states may include:

- EXPLORE
- DRAG
- VIEW
- ENTER
- OPEN

Do not use a glowing cursor trail across the entire site.

3D proximity interaction should favor:

- magnetic drift
- slow avoidance
- controlled rotation
- settle

rather than chaotic repulsion.

## Design System Review

Use the color and radius roles in [DESIGN.md](../../../../DESIGN.md) before
adding a local value. Check the same component across routes in default,
hover, keyboard-focus, disabled, loading, empty, and error states where
applicable. Compare type hierarchy, spacing, crop, and readable contrast on
phone, tablet, and desktop. Keep product colorways and motion-specific masks
as part of the approved art direction.

## Responsive and Accessible Interactions

At phone, tablet portrait, and desktop sizes, preserve reading order, visible
keyboard focus, and usable touch targets. Prevent document-level horizontal
overflow. Keep controls operable when images or motion load late. Use
`prefers-reduced-motion` to skip decorative motion while leaving navigation,
product content, and commerce actions usable.

## Hard Guardrails

Default to restrained, material-led atmosphere: one primary motion, at most two secondary motions per viewport, object-focused composition, and accents that behave like reflection or refraction rather than generic decoration.

Do not introduce:

- random particle fields
- mouse trails
- constant glitch
- chromatic aberration everywhere
- excessive glassmorphism
- excessive gradients
- neon borders on all controls
- animated backgrounds without purpose
- multiple competing hero effects

## Material and Focus

Use the rim, light, and focus roles described in the design record. Keep the
Made-at-Luminal reflection localized to its existing 2px masked edge. Preserve
the focus indicator on the actual keyboard target and use semantic treatments
for feedback and destructive states.

Use the [Design QA guide](../../../../docs/qa/design-qa.md) for the pinned tools,
browser evidence, and performance checks.
