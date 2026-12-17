# Ecommerce implementation roadmap

## 2026-12-17 — Public navigation and sitemap review

Home, About and Commission guide visitors to active storefront pages while
Shop is paused. The sitemap uses the same Shop gate and includes approved
Archive records. The guest smoke and sitemap tests cover these paths.

## 2026-12-17 — Support topics and keyboard checks

Care & Support links to care, shipping and studio contact at the top of the
page. Each jump moves keyboard focus to its section. Guest visual smoke covers
these destinations and checks that the care disclosure opens and closes.

## 2026-12-16 — Storefront error recovery

Unknown addresses and missing records show the Luminal 404 with links to
Home and Archive. Route and root layout failures offer a retry that fetches
the page data again. Guest smoke checks HTTP 404, noindex, responsive layout
and keyboard access to the recovery links. Production uses default indexing
for public pages so missing records emit noindex without an inherited index directive.

## 2026-12-16 — Commission discovery action

The Commission introduction links to the inquiry form when it is available
and to the studio's project examples while inquiries are paused. Keyboard
activation moves focus to the destination heading. Guest visual smoke
covers the jump alongside the existing storefront routes.

## 2026-12-16 — Visual smoke screenshot recovery

Guest visual smoke retries a screenshot once after a capture timeout. The
report records recovered captures and repeated timeouts with browser diagnostics
so missing screenshots can be investigated alongside the interaction checks.
The three Archive entrance portraits load eagerly, and the smoke checks their
readiness on a timed interval with per-image state in failure reports.

## 2026-12-16 — Paused public Raffle listings

The Raffle page explains when public listings are paused and offers a direct
link to the Meowhe Archive. A verified empty list and a temporary read failure
keep their own messages. The retry action appears for read failures.

## 2026-12-16 — Direct action for the latest raffle release

The status panel links directly to the lead release. When entry is open and
enabled, the link leads to the entry section. The announced release list
remains accessible from the same panel. Browser fixtures verify the action
and its destination at phone, tablet and desktop widths.

## 2026-12-16 — Commerce dependency patch

The runtime lockfile resolves Sharp’s transitive `semver` dependency to
7.8.6 for GHSA-rfgr-cjwv-66j6. The patch keeps the existing Sharp version.

## 2026-12-16 — Archive photo preview

Archive records open a larger version of the displayed photograph on demand.
The preview uses the original composition and supports touch and keyboard
controls. The browser smoke checks decoding, Escape, and focus return.

## 2026-12-15 — Archive colorways on phones

The Archive entrance shows Lolipop, Mictlán and Mono together on phones.
The existing photos and direct record links stay visible in a three-tile
row. Image sources follow the new card widths. Browser smoke checks that
the three photos load and that each phone link can be reached in order.

## 2026-12-15 — Home gallery scroll performance

The gallery reads its grid geometry before applying animation styles, keeps
ribbon texture placement until a slice changes sides or resizes, and uses
the same stable viewport height for the spiral and photo entry. Browser
smoke checks the overlap after switching a phone viewport to landscape
and back. Physical iPhone and Android frame pacing remains open.

## 2026-12-14 — Gallery caption handoff

The stationary caption stays readable during the spiral-to-gallery overlap.
It fades with the last photo in the first row and clears when that row
settles on both two-column and three-column layouts.

## 2026-12-14 — Shorter process-to-Raffle transition

The four process cards retain their scroll distance. The move into the collector
guide, the guide hold, and the horizontal opening into Raffle and Commission
take less scroll on desktop. Touch and reduced-motion visitors retain the
manual rail and normal document flow.

## 2026-12-14 — Process rail images and shared header contrast

Process images use the rail’s responsive width caps. The desktop brand label
uses the storefront muted text token for legibility in its revealed state.

## 2026-12-14 — Home gallery responsive image payload

The six gallery tiles request variants sized to the column on phones and
to the projected foreground width on larger viewports. The image preview
retains its own larger source selection. Gallery browser QA checks the
responsive variants in addition to decoding and scroll handoff.

## 2026-12-11 — Archive first-fold framing

Meowhe detail records show the complete original square photograph in a
viewport-bounded frame. Colorways sit above the photo on narrow screens and
beside it on desktop. The return link is visible alongside the Archive label.

## 2026-12-11 — Home gallery handoff

The first two gallery images start arriving while the spiral tail is visible.
A stationary caption fades during the handoff. Scroll still drives both phases
and reduced motion opens the six-photo grid directly.

## 2026-12-10 — Archive colorway selection

Archive records place the colorway selector beside the object story and above
the facts, so the next colorway is available without scrolling past a full
portrait on desktop. Mobile reads the object photograph before the story.

## 2026-12-10 — Raffle release status

The public Raffle page places the latest published status, empty state, or
unavailable message before the editorial content. The retry link is available
for temporary unavailability. The illustrative timer lives on the standalone
preview. The browser fixture checks release statuses and public navigation.

## 2026-12-10 — Shared design tokens

[DESIGN.md](../DESIGN.md) maps the radius and color roles for common controls,
badges, cards, and editorial frames. Archive and Raffle use the same storefront
roles. Design QA scans the storefront route, shared component, and feature
directories. Apply these roles when implementing the Raffle state, Archive
composition, and Home gallery proposals.

## 2026-12-09 — MotionSites visual review and static Home hero

The Commerce repository includes a Codex adaptation of MotionSites Web Builder
2.0.0 and its MIT-licensed design references. The first review applied its
single-subject composition to the static Home hero. Phones display the existing
Lolipop photograph below the actions, and portrait tablets with reduced motion
show the photograph beside the copy. The Home entry harness checks the photo,
the viewport bounds, and the absence of the 3D renderer in these layouts.

## 2026-11-30 — Home loading regression harness

The browser harness builds and tests the current commit on loopback. It holds
the client bundle to check the server-rendered loading cover, logo alignment,
and visibility and keyboard focus of the navigation. It then tests the handoff
on viewer load and error, the CSS fail-safe, and the phone and reduced-motion
fallbacks. The load and error events are simulated. Physical-device frame
pacing and transfer time for the actual 3D model remain separate checks.

## 2026-11-30 — Archive colorway navigation

Each Meowhe record offers direct links to the other approved colorways under
the photograph. The current colorway is marked, and the return link lands at
the Archive record list. The guest smoke checks the full navigation loop.

## 2026-11-30 — C-050 gallery preview navigation

The Home gallery preview now lets collectors browse the six photographs without
closing the dialog. It has labeled previous/next controls, keyboard arrows,
a position indicator, and focus restoration on close. The browser harness checks
these interactions in both scroll-motion and reduced-motion modes.

## 2026-11-29 — C-050 browser regression harness

The guest visual smoke runs the Home gallery in Chromium on the existing viewport
matrix. It gates on six decoded photos, forward and reverse scroll in motion
mode, usable photos in reduced motion, and opening and closing the preview. A
live featured-raffle homepage reports that gallery coverage was skipped. Retain
real iPhone and Android checks for visual motion and frame pacing.

## 2026-10-01 — Live Hero material and preview settings

Reported preview settings were hard to observe because changing settings
rebuilt the entire iframe. Keep its source document stable for the selected
model and deliver settings via source-checked postMessage with load/error
status. The viewer applies lighting, camera bounds and auto-rotation directly.
Tint now updates linear RGBA material factors and clearing it restores original
material colors/alpha; Commerce applies the same tint and supports saved
auto-rotation while respecting reduced motion. The save panel explains disabled
connection/local-file states; no flag or credential is changed.

Validation: ERP 847 tests plus lint/typecheck/build; Commerce 316 tests and full
check (two existing lint warnings, audit zero vulnerabilities). Chromium
headless shell renders the actual pinned model-viewer 4.3.1 and Meowhe GLB in
an isolated page with the actual iframe runtime: tint/restore, native lighting
and auto-rotate properties, visible rotation between screenshots, zero reloads
and zero page errors pass. This is renderer evidence, not authenticated ERP
or Commerce persistence/handshake evidence. Native agent-browser daemon failed
on prohibited Unix sockets; headless shell through Playwright rendered the
local test with no production session. Rollback: revert this UI batch.


## 2026-10-01 — Hero pointer inspection

Desktop pointer orbit expands from horizontal ±18° / vertical ±6° to
±24° / ±18°. Moving the pointer upward raises the camera to reveal the crown
and ears. Follow rate increases from 20 to 26; scroll composition, recenter,
reduced-motion gating, touch fallback and frame cleanup remain in place.
ERP preview uses the same static orientation and camera settings.
Next.js and ESLint config are patched to 16.3.6 for GHSA-vcvr-r3jv-pc5j,
reported by the production dependency audit; no next/og usage was found.
Validation and deployment evidence accompany delivery. Integration flags are
unchanged; trusted handshake and the remaining I-006/I-007 gates still apply.
Checks: ERP 844 tests and Commerce 314 tests pass with lint, typecheck and
production build; Commerce retains two existing lint warnings. Executing the
actual pointer handler confirms upward orbit (64°), angle bounds, touch and
zero-size guards. Static model orientation parity passes. Browser rendering
verification is unavailable: Chrome download failed (TLS issuer / invalid zip).
Operator visual retest remains required.
Rollback: revert this application/dependency batch.


The shared coordination Sheet is authoritative for execution and approval across ERP and Commerce; this file mirrors technical tasks and evidence. Status vocabulary: `NOT_STARTED`, `IN_PROGRESS`, `CODE_COMPLETE`, `MERGED`, `DEPLOYED`, `OPERATOR_RETEST_REQUIRED`, `LIVE_APPROVAL_REQUIRED`, `BLOCKED`, `COMPLETED`. A code change in a PR is `CODE_COMPLETE`; it is not `MERGED` or `DEPLOYED` without external evidence.

## 2026-09-30 Homepage Hero continuation — I-006 preparation

- Follow-up local hardening adds optional revoked-key rejection to the handshake
  runner and executable coverage of the actual TypeScript verifier: overlap,
  revocation, identity/audience/scope tamper, replay and UTF-8 draft retry bytes.
  Replay persistence is an in-memory test dependency. This is repository evidence,
  not a live HTTPS, database receipt/audit or ERP-session PASS.
  Full `npm run check` passes: 314 tests, typecheck, static security, zero
  production dependency vulnerabilities and build. Lint retains two existing
  warnings. No Production configuration or live data mutation is included.

- Coordination sheet confirms C-007 completed and ERP I-005/I-008 merged;
  older PR-open and standalone-next statements below are historical.
- Added a bounded local HTTPS handshake runner and operator runbook. It checks
  transport/signature/tamper/replay and optional previous-key acceptance without
  creating a Hero/Storage fixture or changing Production flags.
- Real handshake remains unrun pending trusted local HTTPS and matching test
  configuration. Draft idempotency, ERP session permissions, key revocation,
  bounded audit verification and I-007 activation remain outstanding.
- The manager UI is deployed; replacing the public Hero through ERP still
  requires the remaining integration gates. No paid/new branch is needed.

## 2026-09-28 Commerce standalone and Homepage Hero checkpoint

- C-002–C-005 in the coordination sheet completed read-only source and
  Production boundary audits. All ten source runtime flags are represented as
  `false` in `.env.example`; the missing saved-address declaration was added on
  `master` as `fcb6d42f`. Local `npm run check` passed (299 tests, lint with two
  pre-existing warnings, typecheck, security and build); Vercel Production is
  `READY` and the homepage returned HTTP 200.
- `customer_addresses` exists on the Commerce project with ownership RLS for
  each browser-role operation. Account and saved-address runtime remain gated.
  Guest/cart/Auth/merge remain default-off. The integrated Cart smoke still
  requires `CART-INTEGRATED-SMOKE-01` and an approved, published cart-eligible
  non-keycap product; no live fixture was run in this audit.
- Production advisors returned no ERROR. Twenty no-policy notices correspond to
  RLS default-deny tables; a read-only grant check found no direct anon or
  authenticated table privileges on all twenty. The one Auth password warning
  requires review before password sign-in. Five missing-FK-index and nine
  unused-index INFO notices require workload evidence before SQL changes.
- ERP Homepage Hero routes and manager UI are code-complete in
  [PR #207](https://github.com/makerlabmarketing-code/luminal-factory-erp/pull/207),
  still open. Commerce Admin integration is disabled, with no HMAC credential,
  live Hero publish or E2E activation. Denied-auth/replay audit needs a bounded
  write design before live activation; an unauthenticated endpoint must not
  write an unbounded database event for each invalid request. Use existing
  infrastructure; no paid Supabase branch is needed.
- Next Commerce step is C-007 standalone readiness after this C-006 document
  reconciliation. Homepage gallery management later in Phase 8 is a distinct
  backlog item and remains `NOT_STARTED`.

Every phase uses the same contract fields below.

## Phase 0 — Repository foundation — `CODE_COMPLETE`

- **Objective:** Establish identity, duplicate/instruction/skill audits, quality gates, deployment/version evidence, roadmap, and handoff.
- **Scope:** Repository inventory, environment contract, root Codex guide, automated governance tests, documentation.
- **Non-goals:** Deleting uncertain artifacts; changing live systems.
- **Dependencies:** Repository history and operator confirmation of remote/deployment state.
- **Data/schema impact:** None.
- **Security impact:** Public/server environment boundaries documented; no secrets accessed.
- **Validation:** `npm run check`, secret-pattern scan, duplicate hash/import/route review.
- **Production gate:** Merge checks, operator deployment verification.
- **Completion evidence:** `docs/REPOSITORY_AUDIT.md`, root guide, `.env.example`, tests, and successful checks.
- **Next approved slice:** Phase 3 static route shells and navigation information architecture.

## Phase 1 — Storefront design foundation — `CODE_COMPLETE`

- **Objective:** Establish tokens, typography, spacing, container, controls, cards, media, states, header/footer, and mobile navigation.
- **Scope:** Reusable presentation primitives and responsive CSS.
- **Non-goals:** Final brand system, heavy motion, WebGL, commerce logic.
- **Dependencies:** Current visual direction; final brand assets remain pending.
- **Data/schema impact:** None.
- **Security impact:** No data access.
- **Validation:** Lint, typecheck, tests, production build, keyboard/reduced-motion review.
- **Production gate:** Visual review at desktop/mobile and WCAG AA follow-up.
- **Completion evidence:** `src/components`, centralized `globals.css`, successful build.
- **Next approved slice:** Static route shells using these foundations.

## Phase 2 — Homepage skeleton — `CODE_COMPLETE`

- **Objective:** Deliver hero, brand introduction, featured fixtures, limited-release placeholder, commission/process, gallery, contact placeholder, and footer.
- **Scope:** Vietnamese-first static presentation with typed fixtures and safe in-page links.
- **Non-goals:** Real catalog, stock, prices, countdowns, forms, raffle/commission backend.
- **Dependencies:** User-approved foundation brief; approved brand media remains unavailable.
- **Data/schema impact:** Presentation-only typed content, explicitly not commerce entities.
- **Security impact:** None.
- **Validation:** Render/build, landmark/headings/link/fixture/mobile navigation tests, visual and accessibility review.
- **Production gate:** Homepage design review and operator deployment smoke test.
- **Completion evidence:** Root route implementation and test suite.
- **Next approved slice:** Phase 3 route shells.

## Phase 3 — Static storefront routes — `COMPLETED`

- **Objective:** Define the public storefront route architecture without implying unavailable commerce/auth capabilities.
- **Scope:** Home, Raffle discovery, Archive index/detail, Shop index/detail, Commission discovery/inquiry, About, metadata, navigation and presentation states.
- **Resolved route architecture:** Gallery is fulfilled by Archive; Contact is fulfilled by Commission inquiry; Cart and Account are intentionally deferred to Phase 6.
- **Non-goals:** Persistence, transactional raffle participation, functional catalog/cart/checkout/payment/order/auth.
- **Dependencies:** Phase 1 foundations and approved page contracts.
- **Data/schema impact:** Static fixtures only; no Phase 3 Supabase/ERP schema change.
- **Security impact:** No customer auth or privileged data access introduced.
- **Validation:** GitHub quality gates passed for merged slices. Vercel production deployment for `master` commit `3627c4397b623651a1e238f5bce043544e3b60fb` reached `READY`, and production `/about` returned HTTP 200 with the dedicated About route, `/about` navigation links and the approved brand line `Shaped by light. Crafted to last.`.
- **Production gate:** Cleared on 2026-08-10 after Vercel build capacity returned.
- **Completion evidence:** Shop and Archive detail routes, Commission inquiry boundary, dedicated About route, approved brand line, and `specs/storefront/phase3-route-completion-audit.md`.
- **Historical marker:** Current slice: Luminal Brand Asset Integration + Legacy LazyFactory Asset Recovery Inventory. This historical slice remains bounded; media migration was not silently completed.
- **Current state:** Phase 3 route architecture, code and production verification are complete.
- **Next approved slice:** Phase 4 commerce data model and Supabase boundary.

## Phase 4 — Commerce data model — `COMPLETED`

- **Objective:** Establish a dedicated, versioned Commerce persistence boundary for catalog, customers, orders, payments and future ERP financial synchronization.
- **Scope:** Dedicated Commerce Supabase project, versioned migrations, RLS/grants, generated database types, payment-state projection and idempotent commerce event outbox.
- **Safety boundary:** Raffle remains static/editorial only and has no Commerce database table, participation, winner, draw, randomization or raffle-payment persistence.
- **Persistence boundary:** Commerce project `bkmbhcfokobmhfzgsfzh` (`Luminal Factory Commerce`, `ap-northeast-1`) is separate from ERP project `kwfmfmpgpbfewpiizesv`.
- **Implemented schema:** `products`, `product_variants`, `product_media`, `product_prices`, `inventory_items`, `customers`, `orders`, `order_items`, `payments`, `refunds`, `commerce_events`, plus `order_payment_summary`.
- **Money/payment contract:** Monetary values use integer minor units. Successful `payments` plus successful `refunds` are authoritative; order payment status is derived rather than stored as a second editable source of truth.
- **ERP preparation:** `commerce_events` carries idempotent ordinary-commerce events (`order_paid`, `payment_refunded`, `order_cancelled`) for a later Phase 8 financial projection; no ERP mutation occurs in Phase 4.
- **Security impact:** RLS is enabled for every new table. Only published catalog data has anon/authenticated select policies. Inventory, customer, order, payment, refund and event tables remain default-deny to public/client roles.
- **Validation:** Migrations `20260810045019_create_commerce_core` and `20260810045219_add_commerce_fk_indexes` applied successfully; schema/RLS inspected; generated TypeScript types committed; security and performance advisors reviewed. FK index findings were remediated; remaining unused-index notices are expected on a new zero-traffic database.
- **Production gate:** PR #32 passed GitHub `quality`, exact-head Vercel Preview reached `READY`, and production deployment for merge commit `12c0f538513b0a7d8baffaf0ea4664568f8619a8` reached `READY` on 2026-08-10.
- **Completion evidence:** `supabase/migrations`, `src/lib/supabase/database.types.ts`, `specs/commerce/phase4-commerce-core-schema-technical-plan.md`, PR #32 and live Commerce Supabase verification.
- **Current state:** Phase 4 is complete; ERP remains untouched.
- **Next approved slice:** Phase 5 read-only catalog adapter.

## Phase 5 — Catalog integration — `OPERATOR_RETEST_REQUIRED`

- **Objective:** Replace Shop presentation fixtures with safe server-side reads from the published Commerce catalog while preserving truthful empty/fallback behavior.
- **Scope:** Read-only catalog adapter, listing/detail mapping, media/price presentation, SEO, empty/error handling and deployment verification.
- **Non-goals:** Cart, checkout, payment writes, customer identity, inventory mutation, ERP mutation or raffle persistence.
- **Dependencies:** Completed Phase 4 schema, project URL/publishable key configuration and approved media strategy.
- **Data/schema impact:** Read-only against published catalog policies; no Phase 5 migration required for the first adapter slice.
- **Security impact:** Explicit public field selection; no service-role key in browser code; inventory quantities remain private.
- **Validation:** Adapter/service tests, route/detail tests, public-policy smoke queries, build/Preview/production verification and graceful behavior when catalog configuration/data is absent.
- **Production gate:** Exact-head GitHub CI and Vercel Preview, followed by production smoke after merge.
- **Completion evidence:** Catalog adapter and Shop routes reading authoritative published catalog data.
- **Merged evidence:** PR #34 added the read-only listing/detail adapter; PR #35 and PR #36 added URL-driven search, allowlisted filters and bounded pagination. Merge commit `955d4f99bbd308b9dbe82192cf19dc43ac2e5771` has successful Vercel status.
- **Delivered slice:** PR #37 merged catalog hardening, public-media rendering and truthful SEO metadata as merge commit `c646d8df8edea4f3880e3171d16a7602bb818ff9`. GitHub `quality` run `31682479292` passed and Vercel reported the production deployment successful. The live Commerce project remained zero-row/no-bucket during the read-only validation, preserving the authoritative empty state.
- **Production smoke:** Completed on 2026-08-20 against `https://luminalfactory.com`. `/shop` rendered the authoritative live-empty Commerce catalog; `/shop?q=object&type=artisan_keycap` rendered the same live-empty result with canonical `/shop` and `noindex, follow`; an unknown product slug rendered the dedicated not-found state. The Header/Footer logo loaded successfully through Next Image at its expected 3840×3840 intrinsic size.
- **Media inventory:** A read-only production check on 2026-08-20 confirmed zero products, zero published products, zero product-media rows, zero Storage buckets and zero Storage objects. Catalog media is therefore not failing or incomplete: no production product media has been onboarded yet. A Drive handoff is unnecessary until an approved catalog-content slice defines the product rows, destination bucket, file ownership, crops and alt text.
- **Current gate:** Phase 5 content smoke is complete. Real catalog-media rendering remains intentionally untested until an approved media bucket and published catalog row exist.
- **Next approved slice after Phase 5 completion:** The Phase 6 identity architecture decision is now documented; continue with its privacy/security review and schema/RLS plan. No cart or Auth implementation begins before that review.

## Phase 6 — Cart and customer identity — `IN_PROGRESS`

- **Objective:** Cart persistence, guest/customer boundary, account and addresses.
- **Scope:** Identity and cart contracts.
- **Non-goals:** Payment capture.
- **Dependencies:** Catalog, auth decision, privacy review.
- **Data/schema impact:** Customer/cart persistence likely.
- **Security impact:** Authentication, RLS, PII, session protection.
- **Validation:** Guest/auth transitions, authorization, persistence, accessibility.
- **Production gate:** Security and privacy approval.
- **Completion evidence:** Tested staging flows.
- **Current decision:** `specs/commerce/phase6-identity-architecture-decision.md` approves, for technical planning, an opaque server-owned guest-cart token plus permanent Supabase Auth accounts using SSR cookie sessions. Supabase anonymous Auth is deferred for the first guest-cart slice. No Auth setting, PII access or cart runtime has been enabled.
- **Review evidence:** `specs/commerce/phase6-privacy-security-review.md` and `specs/commerce/phase6-cart-identity-schema-rls-technical-plan.md` document data minimization, retention, Auth/anti-abuse controls, three-slice schema direction, RLS/grants, rollback and staging test matrix.
- **Owner approval:** On 2026-08-13 the owner approved 30-day inactive guest-cart retention plus deletion within 7 days, email OTP as the first account method, Cloudflare Turnstile, and deferring saved addresses until guest-cart/Auth isolation passes staging.
- **Current slice:** Slice A guest-cart persistence is applied without PII, direct client policies, Auth configuration, inventory reservation, order or payment behavior. Generated database types include `carts` and `cart_items`.
- **Production evidence:** On 2026-08-14 clean preflight preceded one exact migration operation. Ledger entry `20260814035441_create_guest_cart_foundation` exists; both tables are RLS-enabled, policy-free, unavailable to `anon`/`authenticated`, zero-row and have all reviewed indexes, constraints and triggers. Core commerce tables remain zero-row; advisors report only expected informational findings.
- **Delivery package:** `specs/commerce/phase6-guest-cart-production-migration-runbook.md` records preflight, exact forward boundary, postflight, rollback and success scope.
- **Service slice:** `src/features/cart/guest-cart-service.ts` and `src/lib/supabase/guest-cart-server.ts` implement token/hash, create/read/set/remove, expiry/activity, published catalog reconciliation and server-only persistence behind `COMMERCE_GUEST_CART_ENABLED`. No inventory, price, order, payment, PII or Auth authority was added.
- **Request boundary:** `POST /api/cart` now has strict action schemas, exact-origin/content-type/custom-header checks, 4 KiB bodies, keyed source identifiers, cookie-only tokens and private/no-store generic responses. The route short-circuits while disabled and has no UI consumer.
- **Durable limiter slice:** The existing Supabase Postgres project is the zero-recurring-cost backend. `private.guest_cart_rate_limits` plus a service-role-only invoker RPC uses atomic upsert with database-owned fixed hourly thresholds; Supabase Cron removes expired counters. The server adapter fails closed on every RPC/configuration failure.
- **Limiter production evidence:** On 2026-08-15 the exact reviewed migration passed transactional rollback validation, was applied once as ledger entry `20260815022728_add_guest_cart_rate_limits`, and passed database postflight with zero retained counters. Runtime remained disabled.
- **Delivery evidence:** PR #39 merged the complete disabled guest-cart foundation and staging gate as `e0f13ca43e19783439abaca845ee8baa4cc01bf6`; GitHub CI and Vercel Preview passed. PR #40 then hardened the Vercel protection gate and was squash-merged as `7aa81537be22be0bd2ac7c3ae5cfb9a70089a174`; its CI and production Vercel deployment passed.
- **Latest staging evidence:** PR #42 merged the guarded runner as `243ebdf`. Manual workflow `Phase 6 guest-cart staging smoke #6` passed against isolated Preview source `4b69b2446df63bd559ffc1d6201f2bbdddc8c3bd`, creating and deleting exactly one guest cart. Postflight returned to zero carts, zero cart items and zero Auth users; two valid short-lived limiter rows remained for scheduled expiry, with no invalid hashes and one active cleanup job. Production and Auth were untouched.
- **Runtime rollback evidence:** The branch-scoped Preview runtime was restored to `COMMERCE_GUEST_CART_ENABLED=false`; exact source `4b69b2446df63bd559ffc1d6201f2bbdddc8c3bd` redeployed as `dpl_AZTbwYbXWhq6LyDXjN88wHS842yX` and reached `READY`.
- **Auth limiter production evidence:** On 2026-08-26 the exact reviewed customer-Auth limiter migration passed transactional rollback validation, was applied once as `20260826105102_add_customer_auth_rate_limits`, and passed postflight. Its private table is RLS-enabled and policy-free, browser roles fail direct table/RPC access, the service role passes the 3/10/10 thresholds, one cleanup job is active, generated production types are refreshed, and no test counters or business/Auth rows remain.
- **Account foundation:** A local `/account` route now provides staged email OTP request, six-digit verification, verified-session display and local sign-out. It uses explicit responsive Turnstile rendering, narrow runtime-gated session refresh, private dynamic rendering, noindex metadata, accessible feedback and the shared data-route loading experience. It does not expose Account in global navigation or read/write customer, cart, address, order, payment or raffle data.
- **Production delivery evidence:** PR #43 was squash-merged to `master` as `a7da2b6f9602118342d84b481c8ba30ca7ef4880`. Its GitHub checks passed, Vercel Production reached `READY`, `/account` returned HTTP 200 with the disabled state, the Auth API returned generic HTTP 404 without cookie mutation, and aggregate Auth/customer/cart/limiter postflight remained zero.
- **Delivery topology decision:** On 2026-08-28 the owner selected `master` as the only long-lived development and Production branch. Future coherent batches are validated locally and pushed once; default-false feature flags and explicit live-action gates replace routine Preview branches. GitHub automatic deletion remains enabled for exceptional merged PR heads.
- **Customer Auth Production smoke:** Completed on 2026-08-28 against exact Production source `a7da2b6f9602118342d84b481c8ba30ca7ef4880`. The first attempt stopped safely when the wrong Supabase project still generated eight-digit tokens, which the six-digit boundary rejected without creating a session. After the owner corrected the Commerce project OTP length, one six-digit OTP verified successfully; refresh preserved the cookie session, local sign-out revoked it, and the Production flag was restored to false with a same-source redeploy.
- **Auth postflight:** Vercel deployment `dpl_5ktST19uiu1wV8nxg9rePRrxkQ2x` reached `READY`; `/account` returned to the disabled state, Supabase Auth logs recorded successful verify and logout, active sessions returned to zero, and customer/cart/cart-item rows remained zero. One signed-out Auth user remains intentionally; deletion was not authorized. Vercel reported no runtime errors in the smoke window.
- **Customer/cart merge integration:** The server-only adapter calls only the generated `merge_verified_customer_guest_cart` signature and validates its bounded single-row result. The Auth route invokes it lazily only after successful OTP verification, fresh `getUser()` identity confirmation and presence of a guest cookie. Only `merged` clears the cookie; every merge failure preserves the valid login and cookie as internal `merge_pending`, while the public Auth response remains non-enumerating.
- **Customer/cart merge production evidence:** On 2026-08-30 the exact migration passed rollback validation and was applied once as `20260830070209_customer_cart_merge`. Actual browser-role denial, service-role access, idempotent replay, cross-subject non-enumeration, two-session convergence and the line-write/conversion race all passed. The losing late write failed safely with SQLSTATE `23514`; exact fixture cleanup returned receipts, customers, carts, cart items and products to zero while the signed-out Auth user remained untouched.
- **Merge postflight:** RLS/grants/trigger/RPC/Cron definitions match, the single receipt cleanup runs hourly at minute 29, generated Production types include the bounded RPC, and advisors added no warning/error. New INFO for unused/unindexed receipt indexes is recorded for separate review. No env value or deployment changed; Customer Auth, guest cart and merge runtime remain false.
- **Later default-off foundations:** The repository now also contains the reviewed customer-address schema/runtime foundation behind its independent gate. This does not make addresses part of Cart, expose them globally, or authorize Production use.
- **Cart UI planning:** `docs/page-scripts/cart-experience-script-draft.md` and `specs/cart/` define a guest-first `/cart` review surface, server-only batch catalog enrichment, current-price estimate, aggregate unavailable-line notice, and accessible quantity/remove controls. Checkout, orders, payments, inventory authority, addresses, global navigation and runtime activation remain excluded.
- **Cart UI implementation:** The owner approved `CART-UI-01` on 2026-09-19. A private/no-store `/cart` route now resolves guest-cart state server-side, batch-enriches up to 50 lines from the public RLS catalog, rejects ambiguous/missing price totals, renders aggregate stale-line feedback, and reuses the existing POST-only quantity/remove boundary. It does not create a cart on view, expose navigation, reserve inventory, or introduce checkout/order/payment behavior.
- **Cart UI local validation:** `npm run check` passed with 242 tests, zero
  Production dependency vulnerabilities and a successful build. The production
  build served dynamic `/cart` with HTTP 200, private/no-store, noindex and the
  default-off state. All runtime flags remained false.
- **Cart UI Production delivery:** Remote `master` commit `c00410f` deployed as
  `dpl_37kBSAJbYXUikiHKvpNkomjoF9RT` and reached `READY`. Production `/cart`
  returned HTTP 200, private/no-store and noindex with the disabled state;
  `/account`, address API and raffle entry remained closed. Vercel reported no
  application runtime error. No environment, Supabase or Production data was
  changed and every Commerce/raffle runtime flag remained false.
- **Visual evidence:** Browser review at 1363×936 found one `h1`, no horizontal
  overflow, a visible disabled panel and no application console error. The
  exact 390px and 768px visual checks remain pending because the available
  cloud browser cannot change viewport size.
- **Customer-cart boundary planning:**
  `specs/cart/customer-cart-boundary-specification.md`, its technical plan and
  task list define verified-subject customer cart read/mutation, fail-closed
  identity routing, expired-cart rotation and explicit POST-only merge retry.
  They keep cart tables browser-denied and introduce only a proposed
  default-false `COMMERCE_CUSTOMER_CART_ENABLED` gate.
- **Current gate:** Database migration and disabled Production delivery are
  complete. Runtime activation and the integrated Auth/cart/merge smoke remain
  separately gated. Exact 390px/768px visual review remains open.
- **Customer-cart implementation checkpoint:** The owner approved
  `CART-CUSTOMER-BOUNDARY-01` on 2026-09-19. A fresh-user identity resolver now
  routes verified sessions exclusively to customer ownership and fails closed
  without guest fallback. The Cart page/request boundary supports bounded
  customer read/set/remove plus explicit POST-only merge retry and
  `sync_required`. Supabase CLI created local migration
  `20260919123447_verified_customer_cart_boundary.sql`; it adds three
  service-role-only invoker RPCs and no browser policy/grant. The migration
  passed rollback validation and was applied to Production as
  `20260919140429_verified_customer_cart_boundary`. Generated Production types
  include the three RPCs and all runtime flags remain false.
- **Customer-cart validation:** `npm run check` passed with 259/259 tests,
  lint, TypeScript, static security, zero Production dependency vulnerabilities
  and a successful Next.js Production build.
- **Database postflight:** Exact signatures, invoker mode, fixed search path,
  timeouts, service-role-only grants, browser-role denial, read/set/remove,
  concurrency and fixture cleanup passed. Advisors added no warning or error.
- **Customer-cart Production delivery:** The connected GitHub delivery path
  recreated the approved local trees as remote commits `b467984` and
  `a7facd1` without force-push. Vercel deployment
  `dpl_Cd492r7HdWWX8FNgLNkYQzuAamjJ` reached Production `READY`; GitHub's Vercel
  status passed. Read-only checks confirmed the disabled `/cart` and `/account`
  states, raffle discovery without entry and POST-only Cart behavior. Vercel
  reported no runtime error, and every Commerce/raffle flag remained false.
- **Integrated smoke preparation:**
  `specs/cart/customer-cart-integrated-production-smoke-runbook.md` defines one
  bounded anonymous cart → OTP → atomic merge → verified cart mutation →
  sign-out → rollback/cleanup flow. It deliberately refuses to manufacture a
  temporary Production catalog row. The prerequisite is one owner-approved,
  already-published **cart-eligible non-keycap** product/variant.
- **Business boundary:** Artisan keycaps are raffle-only and must never enter
  Guest Cart or verified Customer Cart. Cart is reserved for approved non-keycap
  toys / 3D models. Meowhe Lolipop is therefore excluded from
  `CART-INTEGRATED-SMOKE-01` even though it is publicly listed in Shop.
- **Next gate:** `CART-INTEGRATED-SMOKE-01` separately authorizes the short
  enabled Production window, one OTP, bounded cart/customer writes, immediate
  restoration of all flags to false and exact cleanup. Do not execute it until
  a published cart-eligible non-keycap product exists.
- **Catalog Production state:** Meowhe Lolipop was onboarded once on 2026-09-21
  as published `artisan_keycap`, SKU `LF-MEOWHE-LOLIPOP-01`, USD 7000,
  with one active variant and one primary media row. The 2026-09-24 preflight
  detected this existing record and correctly skipped any duplicate insert.
  A separate `raffle-flow-test-object` remains draft/private.
- **Catalog onboarding closure:** `CATALOG-PROD-ONBOARDING-01` is complete for
  Meowhe Lolipop and must not be reused to mutate it. Read-only revalidation on
  2026-09-24 confirmed public Shop rendering, zero customer/cart/order/payment
  rows and no Vercel runtime error.
- **Cart product-type hardening — 2026-09-24:** Production review found
  Guest Cart and verified Customer Cart validated publication/variant state but
  did not encode the raffle-only keycap rule. The hardening slice adds a
  database backstop plus server eligibility checks so `artisan_keycap` fails
  closed as `catalog_selection_unavailable`.
- **Cart product-type Production evidence:** Migration
  `20260924030014_enforce_cart_raffle_product_boundary` is applied. A
  `cart_items` trigger rejects artisan-keycap line writes; verified customer
  reads/set and guest→customer merge revalidation exclude
  `artisan_keycap`; execute grants remain service-role-only. Postflight
  retained zero customers, carts, cart items, orders, payments and refunds, and
  advisors added no new warning/error. Cart/Auth runtime remains disabled.
- **Cart product-type delivery evidence:** PR #85 passed GitHub CI run #337,
  including lint, typecheck, tests, security and Production build, then merged
  to `master` as `98703979e622751c5c725d16b7f3235932f567fd`.
  Vercel Production deployment `dpl_NHr5djaVkZxU5tRSRyFmFQDbQqsQ`
  reached `READY`. Read-only post-deploy counts remained zero for customers,
  carts, cart items, orders, payments and refunds; Meowhe Lolipop remained one
  published product with one matching variant. No Production runtime error was
  reported in the verification window.
- **USD decision:** The owner approved `CART-USD-01`, Meowhe Lolipop at `$70.00`
  and internal SKU `LF-MEOWHE-LOLIPOP-01`. The local Cart contract now uses USD
  cents consistently across persistence, RPC validation and presentation.
  Owner-approved `CART-USD-PROD-MIGRATION-01` passed exact-SQL rollback
  validation and was applied once as
  `20260921022741_use_usd_for_cart`. Postflight proved USD persistence/RPC
  documents, unchanged browser denial and zero business rows. No runtime or
  live catalog data was enabled by this migration.

## Phase 7 — Checkout and payment — `LIVE_APPROVAL_REQUIRED`

- **Objective:** Decide provider; implement validated checkout, idempotent order creation, recovery, confirmation, and email.
- **Scope:** Trusted payment lifecycle.
- **Non-goals:** Browser-authoritative payment state.
- **Dependencies:** Phases 4–6, provider/legal/operator approval.
- **Data/schema impact:** Orders, payments, reconciliation.
- **Security impact:** Highest; webhooks, secrets, fraud and PII.
- **Validation:** Sandbox end-to-end, replay/idempotency/failure/reconciliation tests.
- **Production gate:** Explicit live approval and rollback/runbook.
- **Completion evidence:** Signed production-readiness review.
- **Next approved slice:** Payment provider decision record.

## Phase 8 — ERP integration — `LIVE_APPROVAL_REQUIRED`

- **Objective:** Product/inventory synchronization, order handoff, production/shipping status, audit and retries.
- **Scope:** Approved cross-system contracts only.
- **Non-goals:** Moving ERP workflows into storefront.
- **Dependencies:** ERP audit, commerce model, operational ownership decision.
- **Data/schema impact:** Shared contracts/integration events.
- **Security impact:** Service authentication, least privilege, auditability.
- **Validation:** Contract, retry, duplication, reconciliation, rollback tests.
- **Production gate:** Both-system operator approval.
- **Completion evidence:** Staging reconciliation and runbook.
- **Next approved slice:** Read-only ERP boundary audit.
- **Queued task:** Homepage gallery media management through the signed Commerce Admin API; see `specs/integration/homepage-gallery-erp-management-task.md`. This remains `NOT_STARTED` and must not introduce direct ERP database access or Drive runtime URLs.

## Phase 9 — Launch hardening — `IN_PROGRESS`

- **Objective:** Accessibility, performance, security, SEO, analytics, monitoring, backup/recovery, smoke tests.
- **Scope:** Evidence-driven release hardening.
- **Non-goals:** New major features.
- **Dependencies:** Functional storefront and deployment access.
- **Data/schema impact:** Monitoring/analytics contracts only as approved.
- **Security impact:** Threat review, headers, privacy/consent, recovery.
- **Validation:** WCAG audit, performance budgets, security review, SEO crawl, production smoke/recovery drills.
- **Production gate:** Launch checklist and operator sign-off.
- **Completion evidence:** Reports, dashboards, runbooks, retest record.
- **Next approved slice:** Launch-readiness audit.

## Standing owner authorization — 2026-08-10

The owner authorized automatic progression through the roadmap and automatic selection of the simplest reasonable implementation option without per-slice approval.

Escalate only when a decision has material system-wide consequences, introduces meaningful recurring cost, changes production security/access boundaries, performs destructive production data changes, or presents serious production risk. Normal low-risk branch/PR/CI work proceeds automatically.

## Standing security gate — 2026-08-12

- Every grouped release train must pass `npm run security` before push/PR.
- The static gate rejects committed credential signatures, privileged `NEXT_PUBLIC_*` names, `next.config` environment bundling, dynamic runtime code execution, unreviewed package lifecycle hooks and unapproved hard-coded outbound fetch hosts.
- The dependency gate rejects high or critical vulnerabilities in production dependencies. Development-only tooling remains outside the production runtime boundary but still receives review during dependency changes.
- This automated gate supplements rather than replaces RLS review, authorization tests, browser security testing and production monitoring in the phases that introduce those boundaries.

### Homepage Wave 1 — Luminal Revival (`CODE_COMPLETE_WITH_ASSET_SYNC_LIMITATION`)

- **Objective:** Implement the approved Hero, Featured Object, Revival, Selected Archive, Made at Luminal, Shop/Commission split, and minimal footer sequence.
- **Completed:** Formal specification addendum, technical plan, task ledger, thin Home route, server-rendered feature composition, typed content, responsive gallery styling, motion budget, reduced-motion fallback, focused tests, and local desktop/mobile visual review; review-only PNG captures are intentionally excluded from Git.
- **Blocked completion item:** This Codex session exposes no connected Google Drive resource or product image binary. Real product media replacement and crop/alt review are therefore pending; no unapproved image, hotlink, or production master was substituted.
- **Non-goals preserved:** Auth, cart, merge, order, payment, inventory, raffle, Supabase schema/RLS, runtime flags, OTP, Production data, gated features, push, and deployment.


## Home immersive motion prototype — `IN_PROGRESS`

- **Objective:** Turn the Home opening into a continuous object-led experience: preload the first 3D object, hand the brand mark into navigation, then let the object travel through the first Home chapters.
- **Reference basis:** Owner-supplied NOZO screen recording plus the owner-supplied BubbleMenu interaction sample. External/reference behavior is adapted, not copied.
- **HOME-3D-SCROLL-01:** Preview prototype exists. It preloads the existing Hero GLB, shows a bounded intro veil, and lets one 3D object travel through Hero → Featured → Revival → Archive before receding at Gallery.
- **HOME-3D-HANDOFF-02:** `OWNER_APPROVED_FOR_PRODUCTION_2026-09-23`. The logo now travels into a measured dock target. After docking, the header rail unfolds from the logo and the desktop navigation buttons materialize directly **on top of the rail** with a short bubble stagger instead of opening a separate full-screen menu. Mobile keeps a single bubble toggle and compact vertical panel.
- **HOME-HERO-LAYOUT-02:** `OWNER_APPROVED_FOR_PRODUCTION_2026-09-23`. Move the page-wide 3D layer outside the Hero clipping/stacking context, reserve a visual corridor for the object, and turn the next section into an object introduction tied directly to the Meowhe Hero study.
- **HOME-3D-PATH-02:** `MOBILE_CONTINUITY_REFINEMENT_2026-09-23`. The traveling object is bounded to **Hero → Meet Meowhe** on both desktop and mobile. Desktop keeps pointer-follow plus the left-facing Meet orbit. Mobile/coarse-pointer clients now use the **same persistent GLB instance** from Hero through Meet with compact scroll keyframes, no duplicate second renderer, and constrained-network fallback preserved.
- **Mobile/reduced motion:** Mobile uses a reduced-distance version of the same Hero → Meet scroll choreography so the 3D continuity is preserved without copying desktop geometry 1:1. The mobile Hero reserves a lower visual stage for the GLB so the object does not cover title, story, or CTA copy; the model then travels upward into Meet Meowhe as scrolling begins. Coarse pointer does not block page scroll or add hover interaction. Reduced motion still skips the scroll choreography.
- **Raffle priority:** When a featured raffle is active, current raffle-first Home presentation remains authoritative. The immersive object traversal is disabled until a dedicated raffle-model integration is approved.
- **Production gate:** `APPROVED_2026-09-23`. Owner approved promotion after correcting the Meet Meowhe orbit to the left-facing direction.
- **Validation target:** Vercel Preview build, first-load/repeat-load, slow/failing GLB, backward/forward scroll, resize, menu keyboard behavior, mobile and reduced-motion review.

## 2026-10-05 — E-005 Colorway and E-006 translation draft packages

[The shared Sheet](https://docs.google.com/spreadsheets/d/1R9HKuFyYe4xrYbvVD-6abV1Br-_c6Jia6G9O0geKCxY/edit)
owns the roadmap. C-038 UI EN/VI is deployed. E-005 prepares signed Colorway
CRUD for draft Products and inactive variants; E-006 prepares signed Product
and Colorway translation drafts, reviewed snapshots, locale-aware memoization
and translated SEO fields. The E-006 branch includes E-005 so the combined
API, types and ERP editor can be verified before ordered rollout.

Native PostgreSQL 17 two-session checks pass for both packages, including
replay, stale writes, operation conflicts, parent status races, entity/locale
isolation, denied browser roles and data-preserving rollback. Read-only
Production preflight passes. Hosted authenticated editor persistence and
owner UI verification remain separate gates.

[Colorway contract](../specs/commerce/colorway-draft-management.md) and
[translation rollout/rollback](../specs/i18n/catalog-translations.md).
SQL remains under `supabase/drafts/colorway-management` and
`supabase/drafts/translations`. Exact Production SQL approval precedes any
live mutation, followed by controlled editor smoke and Commerce-before-ERP
deployment. The translation public reader stays default-off, with no publish
endpoint. No duplicate Products, public copy, slug, prices, stock, media,
release, credentials or flags changed. Search remains source-based.

## 2026-10-05 — approved E-005/E-006 Production rollout

Owner approved both exact SQL packages and bounded persistence verification.
Applied once through the connected Commerce Supabase migration API as
`20261005024245_add_catalog_colorway_draft_management` and
`20261005024254_add_catalog_translation_drafts`. Repository files match the
reviewed forward SQL byte-for-byte; CLI-generated files were aligned to the
actual recorded remote versions. RLS/service-only invoker and zero public
snapshot postflight pass. No existing catalog source rows or runtime flags
changed. The combined application rollout is Commerce #112 before ERP #223;
these branches include the E-005 dependencies. UI owner testing follows rollout.

## 2026-10-06 — E-007 activation and C-040 review package

Owner approved exact E-007 SQL, bounded private upload smoke and ERP activation.
Migration `20261006031652_catalog_media_drafts` matches the approved forward
bytes and hosted migration history. Bucket/RLS/invoker/browser-role postflight
passes. ERP `6a8410af` redeployment `dpl_8iGKZmmtTfwYTMw7QrEM6UautwaS`
is READY with `COMMERCE_CATALOG_MEDIA_ENABLED=true` for Production.
Authenticated Product two-file upload, cover/order/alt save/reload, recoverable
removal and restoration pass; owner acceptance remains separate. No draft image
is published to `product_media`.

Generated live media table/RPC types are recorded without replacing unrelated
schema types. The release check found GHSA-68fv-2mgg-jv7q in transitive
`source-map-js`; the lockfile updates only 1.2.1 to patched 1.2.2. Full check
passes: 360 tests, lint, TypeScript, static security, zero audit vulnerabilities
and clean build. A stale Turbopack persistence cache caused the first build
attempt to panic; rebuilding with fresh generated output passed.

C-040 proceeds to a concrete Product/Colorway experience and contract review:
[PRODUCT-COLORWAY-DETAIL-01](page-scripts/product-colorway-detail-01.md).
The package defines 1440/390 hierarchy, gallery isolation, one sculpt with
parent-bound Colorways, factual-content omissions, verified release actions,
compatibility and tasks. Full-page implementation awaits script approval;
private-media publication and legacy Product consolidation have separate gates.

## 2026-10-06 — C-040 approved detail implementation

Owner approved PRODUCT-COLORWAY-DETAIL-01 in chat. Implemented gallery/content
60/40 with stacked mobile order, one story, explicit public Colorway selection,
missing-image isolation, verified release links and omission of unknown facts.
Public variant identities are read independently from photo rows and bound to
published parent Products. Read errors use a retry boundary rather than a fake
not-found or unrelated fixture. Private-media publication and legacy consolidation
remain separate; no migration, live data or runtime flag changes are included.
Formal scope/technical/verification package: specs/shop/product-colorway-detail-01.md.

## 2026-10-07 — C-041 independent preparation; C-040 reference pending

Owner requested continuation while collecting component/layout references.
C-040 composition changes wait for those references. Correct the current
gallery's responsive image hint independently: square images cover a 4:5 frame,
so required source width is 1.25 times the frame width; the desktop hint becomes
960px rather than 750px. This selects larger optimized derivatives without
changing approved crops, source assets, or publishing private media. The existing
1200px original still limits detail on high-density displays.

C-041 prepares a bounded, server-only public raffle list reader and validated
presentation model over the existing schema. It distinguishes disabled, read
failure, verified empty and ready; excludes draft/test/unpublished/future rows,
enforces valid time windows, and sorts open then nearest upcoming before history.
Expired OPEN is closed to participation; stale SCHEDULED is never promoted.
No entry eligibility, winner, price, payment or order behavior changes. Reader
remains behind COMMERCE_RAFFLE_DETAIL_ENABLED and has no route consumer yet.

Reviewable experience, technical tasks and gates:
[RAFFLE-DISCOVERY-02](page-scripts/raffle-discovery-02.md). Full page implementation
awaits script approval and actual release assets/rules; it is not blocked on the
Product layout reference for this independent preparation. No migration,
configuration, credential, source catalog or Production data mutation is included.

### 2026-10-07 — C-041 public list consumer

Owner continuation approved the bounded RAFFLE-DISCOVERY-02 foundation. The
existing localized Raffle route now consumes the prepared public reader. It
renders disabled/unavailable/verified-empty/ready separately, text-first published
release cards, localized statuses and UTC+7 semantic dates, detail-only links and
Archive/Shop navigation. Persisted identity/summary remain source content.
Responsive cards use two columns then one at 900px; narrow date rows stack.
No schema/data/flag changes or entry/payment activation. Public media, detail
art direction and approved eligibility/selection/payment/shipping/FAQ remain.
C-040 still waits for owner references. Validation: 370 tests, lint (two existing
warnings), TypeScript, security static gate, audit zero and Production build pass.
Rendered EN/VI state tests cover no false empty/retry navigation/escaping/dates.
Mobile visual and live populated-list acceptance remain separate checks.

### 2026-10-07 — owner Home gallery component request

Replace Home Drift Wall with the supplied FlexCarousel liquid shader and add
Spotlight Card frame. Existing nine Luminal images are the source; no stock
placeholder images. Added reusable GlowCard at src/components/ui with custom
sizing, scoped border glow, local pointer coordinates and reduced-motion/touch
behavior. Added a demo and typed declaration for the supplied JSX carousel.
Desktop enhancement is loaded near the viewport; touch/reduced-motion/WebGL or
image/context failure retains native scroll-snap gallery and modal preview.
Autoplay, vertical wheel interception and lens cursor-follow are disabled.
OGL 1.0.11 is pinned solely for the supplied refraction shader. Existing shadcn,
Tailwind 4 and TypeScript setup requires no reinitialization. Global style entry
is src/app/globals.css; component CSS is scoped beside its owner. Component alias
@/components/ui resolves src/components/ui and keeps reusable primitives out of
page/domain modules. Validation: 372 tests, lint (two existing warnings), strict
consumer typecheck, static security, audit zero and Production build pass.
No schema/data/flags changed. Mobile hardware visual acceptance remains pending.

### 2026-10-07 — Updated logo and logo-led rim

Owner requested fresh gold-rim logo and matching website borders. Exact Drive original read, transparent 1024px runtime PNG prepared; versioned Header/intro/Footer URL. Shared champagne bevel tokens applied to gallery/Header/CTA/panels; controls/separators muted, ice-blue focus and semantic states retained. Validation and Production smoke recorded at delivery; mobile visual acceptance remains pending.

### 2026-10-07 — Border focus fix and resin reflection

Owner screenshots identified a blue outer focus ring duplicating the gallery gold rim, and disliked the bronze/violet moving reflection on the process stack. Removed GlowCard container focus-within outline; child keyboard focus remains. Process/local spotlights now use centralized cyan/blue resin colors, softer fill and 2px localized edge. Gallery reflection blue; gold static rim retained. Validate and smoke exact deployed batch.

### 2026-10-07 — C-041 published raffle cover binding

Continued from Điều phối row 59 while C-040 awaits owner component references.
The bounded public list read embeds only Product identity/publication, active
Colorway identities and public product_media. Covers require the exact published
parent (not future-published), exact active parent-bound Colorway, and approved
image source; selected Colorway art precedes common parent art, never another
Colorway. Malformed/missing media preserves release text and navigation. Only
/images local assets or same-project public Storage URLs are accepted; signed,
private draft, foreign-host, query-token and unsafe local paths are excluded.
One anonymous no-store request, 30 releases, 120 media/200 Colorway bounds.

Client cover reserves 4:5 space, uses responsive Next Image and localized failure
feedback. No new motion, dependencies, schema/data mutations or runtime activation.
Rules/FAQ/payment/eligibility and full detail art direction still need owner input.
Self-review: no open Commerce PRs; available source/tests used instead of hosted
Codex review. 374 tests + full check PASS (two existing lint warnings, audit zero).
Read-only real public-key adapter verification returns empty/0, matching SQL:
there are no published non-test raffles. Populated-list visual acceptance remains
pending an approved release; do not create a fictitious release to satisfy it.
Rollback: revert these list/cover files; no database rollback.

### 2026-10-28 — Public storefront language: English for now

Owner chose English as the sole visible storefront language while the audience is
predominantly international. The English route remains `/en`; unprefixed public
URLs and former `/vi/...` links redirect to the same English path, retaining query
and hash. The header no longer offers a language switch, and canonical/hreflang
and sitemap expose English only. Vietnamese translations and ERP translation
editing remain in source so the language can be restored in a later public
release. This decision does not change product, raffle, cart or payment behavior.
