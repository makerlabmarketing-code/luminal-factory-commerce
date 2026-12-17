# Current Ecommerce operator handoff

## 2026-12-17 — Launch hardening checkpoint

The public storefront uses the Shop pause gate for navigation and search
discovery. The sitemap includes the approved Meowhe Archive records. Guest
checks cover the public routes and recovery links.

- Public Raffle activation needs a reviewed release record and approved entry,
  payment, shipping and collection terms.
- Public customer support needs a confirmed contact channel. Privacy and Terms
  need approved text and published destinations before the launch sign-off.
- Mobile Home motion needs frame-timing evidence from a physical iPhone and
  Android phone.
- Checkout and ERP integration retain their separate launch approvals. See
  [the implementation roadmap](ECOMMERCE_IMPLEMENTATION_ROADMAP.md).

## 2026-10-23 Circus discovery entry

- Shop and Raffle default discovery use a shared tent, spotlight hover/focus curtain preview, short flash, and revealed listing. The featured bubble is the newest published Meowhe artisan keycap by catalog publication order; no public catalog row means no bubble. Shop filtered URLs reveal results immediately; Raffle remains governed by published release records and its default-off state.
- Next.js was updated from 16.3.8 to 16.4.3 for the October security advisories. `npm run check` passed: 383 tests, static security gate, zero production dependency vulnerabilities and production build; lint has two pre-existing warnings. Source and visual smoke evidence are to be recorded after deployment.
- Next roadmap slice: review the live tent on desktop and mobile with the owner, then refine art direction or product grouping against actual published catalog content. Do not infer a raffle from a Shop product.

## 2026-09-30 I-006 handshake runner preparation

- Current coordination sheet supersedes the old C-007-next / PR #207-open notes:
  C-007 is complete and ERP Hero route/UI are merged and deployed default-off.
- Run `npm run verify:commerce-admin-handshake` following
  `specs/integration/commerce-admin-local-handshake-runbook.md` against a trusted
  local HTTPS Commerce process with matching test-only HMAC configuration.
- Production runtime stays off. No live handshake was run, and no Hero/Storage
  fixture, credential or cloud infrastructure was created by this preparation.
- A runner PASS covers only handshake/tamper/replay and optional previous-key
  acceptance; the rest of I-006 and I-007 remain open.

## 2026-09-29 bounded Commerce Admin denial audit

- I-004 code was delivered directly to Commerce `master` at `fbb78b7`.
  Production migration ledger records
  `20260929020944_add_bounded_commerce_admin_denial_audit`; no paid branch
  or new Supabase project was created.
- The private denial-sample table is RLS-enabled with no browser access.
  First/duplicate and invalid-category fixtures passed in a rolled-back
  transaction; zero rows remain. GitHub quality passed and Vercel Production
  is READY. Homepage returned 200; Admin returned 503
  `INTEGRATION_DISABLED`.
- ERP PR #207 is still open. HMAC credential provisioning, controlled E2E,
  and Production runtime activation remain separate gates.

## 2026-09-28 Commerce standalone audit and Hero integration handoff

- Coordination tasks C-002–C-005: the source runtime flags now all have
  explicit `false` entries in `.env.example` (`fcb6d42f` adds saved addresses).
  Production `customer_addresses` and its ownership RLS match generated types;
  Cart/Auth/merge remain disabled. Integrated Cart smoke still requires its
  separate gate and one published, cart-eligible non-keycap fixture.
- Supabase security/performance advisors were read only. Twenty no-policy
  tables were confirmed default-deny for anon/authenticated roles; there is one
  password-protection warning, five missing-FK-index notices and nine
  unused-index notices. No SQL was changed.
- ERP PR #207 has Hero server routes and UI but is not merged. Keep Commerce
  Admin runtime disabled. Design a bounded denied-auth/replay audit before
  provisioning HMAC credentials and running controlled E2E. Do not write one
  persistent audit record per arbitrary invalid public request without a
  durable abuse bound. No new Supabase project or paid branch is required.
- Next: C-007 standalone readiness, then the still-gated integration sequence.

## 2026-08-30 Customer/cart merge database rollout passed

- **Ledger:** Exact migration `20260829151610_customer_cart_merge.sql` was applied once as `20260830070209_customer_cart_merge` after transactional rollback validation passed.
- **Concurrency:** Two simultaneous merges converged on one customer/cart/line/receipt; replay and cross-subject behavior passed. A late line write that lost conversion failed safely with SQLSTATE `23514`.
- **Cleanup/postflight:** Exact fixtures were deleted and products, customers, carts, cart items, receipts and Auth sessions are zero. The one signed-out OTP-smoke Auth user was not changed. Browser roles remain denied, one hourly cleanup job is active, generated types include the RPC, and advisors added no warning/error.
- **Local integration:** The Auth route now invokes the generated-RPC adapter lazily only after OTP success, fresh `getUser()` identity confirmation and a guest cookie. A successful merge clears the cookie; any merge failure keeps the authenticated session and cookie for retry without changing the public Auth response.
- **Runtime/delivery:** No Vercel env was edited and no deployment occurred. Customer Auth, guest cart and customer-cart merge remain false, so the connected source path is still inert in Production.
- **Next gate:** `SLICE_B_DISABLED_PRODUCTION_DELIVERY_APPROVAL_REQUIRED`; push the coherent checked batch once to `master` and verify the disabled deployment. The enabled end-to-end smoke remains separately gated.

## 2026-08-28 Customer Auth Production smoke passed and rolled back

- **Source/deployment:** The bounded smoke ran on Production source `a7da2b6f9602118342d84b481c8ba30ca7ef4880`. The final disabled redeploy is `dpl_5ktST19uiu1wV8nxg9rePRrxkQ2x` in `READY` state.
- **Configuration correction:** An initial attempt stopped because an eight-digit OTP was still being generated from the incorrectly configured Supabase project. The six-digit application boundary rejected it and no session was created. The owner then set Email OTP length to six on Commerce project `bkmbhcfokobmhfzgsfzh` before the successful attempt.
- **Successful flow:** A six-digit OTP verified successfully, the Account route showed the confirmed identity, one refresh preserved the cookie-backed session, and local sign-out completed successfully.
- **Postflight:** `COMMERCE_CUSTOMER_AUTH_ENABLED=false` is redeployed; `/account` is disabled again. The Commerce project contains one signed-out Auth user, zero active sessions, zero customers, zero carts and zero cart items. No runtime error was found in the smoke window.
- **Historical continuation:** The default-off merge domain contract, migration and runbook were prepared here; their completed Production rollout is recorded in the newer checkpoint above.

## 2026-08-28 Production-only delivery policy and Auth gate

- **Repository policy:** `master` is now the only long-lived development and Production branch. Coherent changes are accumulated and fully validated locally, then pushed once. Routine feature/Preview branches are no longer required; GitHub automatic merged-head deletion is enabled for exceptional PRs.
- **Delivered baseline:** PR #43 was squash-merged as `a7da2b6f9602118342d84b481c8ba30ca7ef4880`; Vercel Production reached `READY`. `/account` returned HTTP 200 with the disabled state and the Auth API returned HTTP 404 `auth_unavailable` without setting cookies.
- **Historical baseline:** Before the smoke, Auth users, customers, carts, cart items and customer-Auth limiter rows were zero. The completed smoke evidence and current runtime state are recorded in the newer checkpoint above.
- **Branch cleanup:** The five latest merged heads were deleted and automatic cleanup is enabled. Historical merged branches do not affect deployment; removal is repository housekeeping only.

## 2026-08-26 Phase 6 customer Account foundation prepared

- **Local branch:** `/account` now has a runtime-gated email OTP + Turnstile flow, six-digit verification, fresh server user display, cookie-session refresh and local sign-out. The route is dynamic/noindex and uses the approved loading experience.
- **Isolation:** Global navigation is unchanged. Customer RLS, cart attachment, addresses, orders, payments and raffle identity remain disconnected. Production guest cart/Auth remain false or absent.
- **Configuration report:** The owner reported Supabase SMTP and Turnstile protection configured and the Turnstile public site key saved as Vercel Preview Config. No secret value was added to public runtime configuration.
- **Superseded gate:** The Preview-only runbook was superseded by the 2026-08-28 Production-only policy and production smoke runbook above.

## 2026-08-26 Phase 6 customer-Auth limiter applied

- **Production database:** The reviewed migration was applied once as `20260826105102_add_customer_auth_rate_limits` after a complete transactional rollback validation.
- **Postflight:** RLS/no-policy, grants, invoker/empty-search-path RPC, 3/10/10 thresholds, invalid-input rejection and hourly cleanup all passed. `anon` and `authenticated` cannot access the table or RPC; the service role can. All test counters rolled back to zero, business/Auth tables remain zero-row, and the guest-cart limiter/job are intact.
- **Runtime at application time:** Guest cart remained disabled in Production and customer Auth remained disabled everywhere. Supabase SMTP/Turnstile and Vercel Preview public-site-key setup were completed later by the owner as recorded above.
- **Superseded next gate:** The isolated Auth runbook and local Account UI now exist. Enabled OTP execution still requires the exact-head staging approval described above.

## 2026-08-26 Phase 6 guest-cart staging smoke passed

- **Merged checkpoint:** PR #42 merged the manual staging runner to `master` as `243ebdf`. Earlier guest-cart foundation and protection hardening remain in PR #39 and PR #40.
- **Production database:** The durable limiter migration previously passed rollback validation and was applied once as `20260815022728_add_guest_cart_rate_limits`; postflight passed with zero retained counters.
- **Runtime:** Guest cart and Auth remain disabled in Production. No Cart UI, OTP, Turnstile, PII, address, order or payment behavior is enabled.
- **Staging evidence:** Manual workflow run `Phase 6 guest-cart staging smoke #6` passed against the isolated Preview at source `4b69b2446df63bd559ffc1d6201f2bbdddc8c3bd`. The guarded enabled mode created and deleted exactly one guest cart as approved.
- **Verifier hardening:** The staging verifier now supports the official `x-vercel-protection-bypass` header through operator-only `VERCEL_AUTOMATION_BYPASS_SECRET`, reports protected previews explicitly and accepts Vercel's safe removal of the redundant `private` cache directive while still requiring `no-store` and rejecting shared-cache directives.
- **Postflight:** Commerce data returned to zero carts, zero cart items and zero Auth users. Two valid short-lived limiter rows remained for Cron expiry; there were no invalid limiter hashes and the cleanup job remained active. Production and Auth were untouched.
- **Runtime rollback:** The branch-scoped Preview value `COMMERCE_GUEST_CART_ENABLED=false` was saved and exact source `4b69b2446df63bd559ffc1d6201f2bbdddc8c3bd` redeployed successfully as Preview `dpl_AZTbwYbXWhq6LyDXjN88wHS842yX` in `READY` state.
- **Current continuation:** Guest-cart backend isolation is proven. The default-off permanent-customer Auth boundary and durable limiter are complete; isolated Turnstile/SMTP staging configuration remains the next gate. No Auth dashboard setting, customer RLS migration, PII collection or saved-address work is enabled yet.

## 2026-08-20 Phase 5 production content and media smoke

- **Status:** `PRODUCTION_CONTENT_SMOKE_PASS_MEDIA_ONBOARDING_REQUIRED`.
- **Route evidence:** Production `/shop` rendered the authoritative live-empty Commerce catalog; a filtered Shop URL rendered live-empty with canonical `/shop` and `noindex, follow`; an unknown product slug rendered the dedicated not-found state. The local Luminal logo loaded through Next Image at 3840×3840 intrinsic size.
- **Live data evidence:** A read-only production query confirmed zero products, zero published products, zero product-media rows, zero Storage buckets and zero Storage objects. Guest carts, cart items and Auth users also remain zero-row.
- **Drive decision:** No Drive upload is required to repair loading because no production product media exists yet. When catalog onboarding is approved, the owner must provide or approve product images and their ownership, product mapping, crop, primary ordering and alt text before Storage upload and product publication.

## 2026-08-14 Phase 6 Slice A production schema applied

- **Branch:** `docs/phase6-identity-architecture-decision`, based on merged `master` commit `c646d8df8edea4f3880e3171d16a7602bb818ff9`.
- **Status:** `SLICE_A_SCHEMA_APPLIED_POSTFLIGHT_PASS`; all cart/Auth runtime remains disabled.
- **Decision:** Guest carts use a server-issued opaque `HttpOnly` cookie token with only a cryptographic hash persisted. Permanent customer accounts use Supabase Auth with `@supabase/ssr`, PKCE and cookie-backed sessions. The verified Auth subject links to `customers.auth_user_id`; email text and `user_metadata` are not authorization keys.
- **Deferred option:** Supabase anonymous Auth is not used for the first guest-cart slice because it creates durable Auth users, shares the `authenticated` role with permanent users, requires explicit `is_anonymous` policy handling, anti-abuse and cleanup, and complicates existing-account cart merges.
- **Commerce boundary:** Cart is purchase intent only, not an order, payment, stock reservation or authoritative price record. Raffle guest-email identity remains independent and is never silently linked by matching email.
- **Data/live impact:** The inert guest-cart schema migration was applied only to Commerce project `bkmbhcfokobmhfzgsfzh`. No runtime, Auth setting, secret, customer record, ERP, inventory, order or payment change was made.
- **Review completed:** `specs/commerce/phase6-privacy-security-review.md` and `specs/commerce/phase6-cart-identity-schema-rls-technical-plan.md` now contain recommended privacy defaults and a three-slice guest-cart/Auth/address delivery plan. Live Supabase inspection was read-only and found the Phase 4 sensitive tables still default-deny with no customer policies or client grants.
- **Owner approval:** On 2026-08-13 the owner approved all four defaults: guest cart expires after 30 inactive days and is deleted within 7 more days; first account uses email OTP only; Cloudflare Turnstile protects Auth; saved addresses wait until guest-cart/Auth isolation passes staging.
- **Slice A production evidence:** On 2026-08-14 the exact reviewed migration was applied once after clean preflight. Supabase recorded `20260814035441_create_guest_cart_foundation`; `carts` and `cart_items` are RLS-enabled, policy-free, unavailable to `anon`/`authenticated`, zero-row and structurally complete. Products, customers and orders remain zero-row. Advisor output contains only expected informational default-deny and unused-index notices.
- **Generated contract:** `src/lib/supabase/database.types.ts` was refreshed from the post-migration production schema.
- **Server service:** Guest cart create/read/set/remove, opaque token hashing, expiry/activity refresh and published catalog reconciliation are code-complete behind default-false `COMMERCE_GUEST_CART_ENABLED`. The adapter uses only server-side `SUPABASE_SECRET_KEY`; neither value has been added to production.
- **Request boundary:** `POST /api/cart` is code-complete with exact-origin/CSRF/content-type/body-size checks, HMAC source keys, cookie-only token handling and private/no-store responses. It short-circuits while disabled.
- **Durable limiter:** Fixed limits live in a private RLS-enabled table/RPC contract, browser roles have no access, atomic upsert prevents counter races, and existing-database Cron provides bounded cleanup without another paid vendor. The migration later passed rollback validation and was applied once as `20260815022728_add_guest_cart_rate_limits`.
- **Limiter postflight:** Production inspection found the expected limiter objects, zero retained counters and no new security/performance warning or error.
- **Delivery package:** `specs/commerce/phase6-guest-cart-production-migration-runbook.md` records the passed preflight, forward operation, postflight evidence and rollback boundary.
- **Superseded next gate:** The limiter migration gate was completed on 2026-08-15. Continue with the isolated staging protection gate recorded above; keep Cart UI, Auth, email OTP, Turnstile, PII and addresses disabled/out of scope.

## 2026-08-11 Phase 5 catalog hardening, media and SEO

- **Branch:** `feat/catalog-hardening-media-seo`, based on merged `master` commit `955d4f99bbd308b9dbe82192cf19dc43ac2e5771` after PR #35 and PR #36.
- **Status:** `OPERATOR_RETEST_REQUIRED`. PR #37 merged as `c646d8df8edea4f3880e3171d16a7602bb818ff9`; GitHub `quality` run `31682479292` and the Vercel production deployment passed. This environment could not independently fetch the production routes after merge, so final content smoke remains explicit rather than inferred.
- **Scope:** Validate unknown PostgREST catalog payloads with Zod; restrict remote catalog media to HTTPS public Storage objects on the configured Commerce origin; render catalog image/video with a labeled failure fallback; add canonical/noindex metadata for Shop result URLs and stable product detail metadata; memoize duplicate detail reads.
- **Live read-only evidence:** Supabase project `bkmbhcfokobmhfzgsfzh` is `ACTIVE_HEALTHY`; all Commerce tables have RLS enabled; there are zero published products, zero associated media rows, zero active published prices and no Storage bucket. No DDL, DML, bucket, secret, ERP or raffle mutation occurred.
- **Delivery policy:** Group this entire slice into one push and one Vercel Preview attempt. Do not create no-op commits to retrigger Vercel because Commerce and ERP share the deployment quota.
- **Gate:** Local `npm run check`, diff/secret review, exact-head GitHub `quality`, Vercel Preview `READY`, merge, then production smoke for `/shop`, a filtered `/shop` URL and an unknown product slug.
- **Known limitation:** Real catalog media cannot be visually smoke-tested until the operator creates an approved public media bucket and publishes a catalog record in a separately authorized content operation. The current successful empty catalog must remain empty rather than silently using fixtures.
- **Remaining gate:** Complete the three-route production content smoke to close Phase 5. The Phase 6 identity ADR now exists; its next action is privacy/security review and schema/RLS planning, while cart/auth/customer-data implementation remains out of scope.
- **Security checkpoint (2026-08-12):** Next.js and its matching ESLint config were updated from `16.2.1` to `16.3.0`; the `shadcn` CLI moved out of production dependencies. `npm audit --omit=dev` now reports zero vulnerabilities. A tracked static secret/public-env/code-execution/outbound-host gate and a production dependency audit are part of `npm run check` and must pass before the grouped release train is pushed.

## 2026-08-06 approved Luminal logo integration

- **Status:** `SOURCE_VALIDATED_BROWSER_REVIEW_REQUIRED`. The approved local PNG at `public/brand/luminal-factory-logo-primary.png` was validated and integrated into the existing Header and Footer; navigation and account/cart boundaries are unchanged.
- **Decisions:** Existing favicon retained because the detailed full mark was not approved as a clear 16–48 px icon. No Open Graph artwork was created.
- **Scope boundary:** Legacy recovery remains separate and partial/blocked. Home, Archive, and Shop product media were not replaced. No Supabase, database, cart, payment, order, dependency, or transaction-flow change.
- **Gate:** Automated checks may pass independently, but browser review at 1440/390 px, top/scrolled Header, mobile menu, keyboard focus, logo clarity, layout stability, and Footer balance remains required; do not claim UI/UX PASS before that review.


## 2026-08-06 Luminal brand and legacy recovery slice (historical; logo blocker superseded)

- **Branch:** `feat/brand-assets-and-legacy-recovery` created from the clean available `work` baseline at `f55a711`; this environment has no configured remote or local `master`, so fetch/pull and verification against remote master are blocked and must be reported rather than inferred.
- **Technical plan:** `specs/assets/brand-and-legacy-asset-recovery-technical-plan.md`.
- **Status:** `PARTIALLY_COMPLETE_OWNER_BINARY_UPLOAD_REQUIRED`.
- **Result:** The exact Luminal logo is owner-confirmed, but all logo binaries are excluded because the Codex PR UI blocks binary diffs. Header/Footer use the accessible `Luminal Factory` text fallback and make no missing-image request. Visual logo integration is not complete. Navigation, mobile behavior, metadata, favicon, and product placeholders remain unchanged. The legacy Hostinger crawl remains blocked.
- **Approval boundary:** Historical product images/videos remain non-production and must not replace Home, Archive, or Shop placeholders in this slice. Public availability is not evidence of production reuse rights.
- **Data/security impact:** No Supabase, ERP, commerce transaction, secret, credential, or remote mutation. Drive and the legacy site are development-time evidence sources only, never runtime hosts.
- **Next gate:** Owner must review shortlist subjects, ownership/license, historical-brand treatment, crops, destination, and alt text before a separate bounded production-media replacement slice.
- **Immediate gate (superseded):** The approved binary now exists at `public/brand/luminal-factory-logo-primary.png` and Header/Footer use its local runtime path. The desktop/mobile browser matrix and screenshots remain outstanding. Separately re-run historical recovery from an authorized environment if that inventory is still desired.

- **Baseline commit at slice start:** `e1cf50c02600ec8999f4a3378c08e359ccb4aac3` on local branch `work`. Remote/default-main identity was unavailable.
- **Deployment status:** Unknown; no Vercel project metadata or authenticated remote is present. This PR must not be described as deployed.
- **Completed slice:** Phase 0–2 code complete: repository foundation, storefront UI primitives, homepage skeleton. Current documentation slice drafts the formal raffle-first Home specification only.
- **Blockers:** Approval of the draft raffle-first Home experience script, approval of `specs/home/home-page-specification.md`, approved brand imagery/logo, approved hero mode/content/assets, canonical raffle time zone, canonical production origin confirmation, remote/PR/check/deployment visibility, and manual browser/a11y review.
- **Deferred duplicates:** Deprecated GitHub clone skill, inspection guide, comparison image, and empty placeholder directories; see audit.
- **Environment:** `NEXT_PUBLIC_APP_BASE_URL` is optional for local builds and required for an absolute production canonical. Supabase variables are not required by current source. `VERCEL_ENV` is platform-provided for robots behavior.
- **Operator-only actions:** Configure/verify canonical origin; inspect CI; approve and trigger deployment; verify production; authorize any future secrets, SQL/migration, payment, or live mutation.
- **Exact next approved Codex slice:** Review and approve the raffle-first Home Page Experience Script draft in `docs/page-scripts/home-raffle-first-experience-script-draft.md` and the formal Home Page Specification in `specs/home/home-page-specification.md`. After approval, the first implementation slice is Global visual foundation + Home raffle discovery hero shell.
- **Production verification:** After deployment, request `/`, verify HTTP 200 and metadata, keyboard-test desktop/mobile navigation, crawl every internal link, test 390/768/1440px layouts, and confirm preview robots are noindex while production is indexable.
- **Known warnings:** No approved media; abstract CSS studies are intentional. Social/contact links are omitted. Privacy/Terms are plain labels. Sitemap is deferred until stable routes exist. System font rendering may vary slightly by platform.
- **Forbidden live actions:** Production SQL/migrations, secret edits, payment operations, order/inventory/customer mutations, raffle or commission mutations, and ERP changes without explicit operator approval and an applicable forward/validation/rollback package.


## 2026-08-05 formal Home specification handoff

- **Branch:** `docs/home-raffle-first-spec`.
- **Commit:** This documentation commit; exact SHA is reported in the completion report because embedding the final SHA would change the commit hash.
- **Documents created:** `specs/home/home-page-specification.md`.
- **Documents updated:** `docs/ECOMMERCE_IMPLEMENTATION_ROADMAP.md`, `docs/current-ecommerce-operator-handoff.md`.
- **Validation:** Passed before commit: `git diff --check`, `npm run check`, referenced-path check, approval/status review, ERP-boundary review.
- **Specification status:** `DRAFT` / `REVIEW_REQUIRED` because the source experience script is still `DRAFT_FOR_REVIEW`.
- **Home implementation status:** `BLOCKED` until the experience script, formal specification, hero mode, CTA, assets, time zone, and data boundaries are approved.
- **Next approved slice after approval:** Global visual foundation + Home raffle discovery hero shell.
- **Approval questions:** Hero mode, navigation order, primary CTA, account/cart visibility, first-hero 3D need, production assets, raffle time zone, no-active-raffle fallback, archive source, and Home-level prominence of Shop/Commission.


## 2026-08-05 owner-approved Home hero first slice

- **Approval recorded:** The raffle-first Home experience script and formal Home specification are approved only for the first implementation slice.
- **Implementation scope:** Global visual foundation + Home raffle discovery hero shell.
- **Approved decisions:** Non-transactional release placeholder; navigation order Raffle, Archive, Shop, Commission, About; CTA “Khám phá bản phát hành” anchors to Home release/raffle information; account/cart hidden; no 3D; presentation time zone Asia/Ho_Chi_Minh; no-active-raffle fallback copy “Đợt raffle tiếp theo đang được chuẩn bị”; curated static archive preview boundary for future server data; Shop/Commission are secondary and marked “Sắp mở” when unavailable; light sticky header; internal placeholder media clearly labeled.
- **Still blocked:** Real raffle entry, payment, order, cart, account/authentication, production raffle schema/enum, Supabase queries, production media approval, full Archive/Shop/Commission pages, ERP workflows, live data mutation, deployment verification, and manual browser/a11y review.


## 2026-08-05 Home Archive Preview + Archive route foundation

- **Branch:** `feat/home-archive-preview-foundation`.
- **Technical plan:** `specs/archive/archive-preview-foundation-technical-plan.md`.
- **Implementation scope:** Home Archive Preview section after raffle-first release information, `/archive` route foundation, curated static presentation data, typed presentation boundary, and real Archive navigation href.
- **Data status:** Curated placeholder presentation data only; not production product, inventory, raffle, order, customer, CMS, or Supabase data.
- **Still blocked:** Full Archive system, production archive content approval, Archive detail pages, search/filter/pagination, Supabase-backed archive collection, Shop and Commission routes, raffle transaction, payment, order, cart, account/authentication, ERP workflows, deployment verification, and manual browser/a11y review.
- **Operator-only actions:** Approve production archive content/media, configure any future server data source, inspect CI/PR checks, approve deployment, and perform production smoke/browser review.
- **Next suggested slice:** A bounded Shop or Commission discovery shell may follow only after owner approval; do not continue automatically.


## 2026-08-05 Home Shop Discovery Preview + Shop route foundation

- **Branch:** `feat/shop-discovery-foundation`.
- **Technical plan:** `specs/shop/shop-discovery-foundation-technical-plan.md`.
- **Implementation scope:** Home Shop Discovery Preview after Archive, `/shop` route foundation, curated static presentation data, typed presentation boundary, empty-state capability, and real Shop navigation href.
- **Data status:** Curated placeholder presentation data only; not production product, price, inventory, cart, checkout, payment, order, customer, CMS, or Supabase data.
- **Still blocked:** Full Shop/catalog system, production product/content/media approval, product detail pages, search/filter/sorting/pagination, Supabase-backed catalog, cart, checkout, payment, order, account/authentication, ERP workflows, deployment verification, and manual browser/a11y review.
- **Operator-only actions:** Approve production shop content/media, configure any future server data source, inspect CI/PR checks, approve deployment, and perform production smoke/browser review.
- **Next suggested slice:** Commission discovery/page foundation may follow only after owner approval; do not continue automatically.


## 2026-08-05 Future LazyFactory asset handoff preparation

- **Owner-provided source pending:** A future Google Drive folder may contain images and videos from older LazyFactory projects, but this slice does not wait for it, download it, hard-code its URL, or treat Google Drive as a production CDN.
- **Current implementation boundary:** Home, Archive, and Shop presentation content continues to use clearly labeled internal placeholder media only. No logo, brand name, current copy, product claim, price, stock, or commerce status has been changed to LazyFactory.
- **Presentation model readiness:** Storefront media records can distinguish image/video type, source path, alt text, dimensions, aspect ratio, poster, credit/source note, LazyFactory historical archive status, production approval status, focal/object positioning, and placeholder fallback.
- **Asset classifications:** Future records must explicitly distinguish `lazyfactory-historical-archive`, `luminal-current-brand`, and `internal-placeholder` sources, and must keep `productionApproved` false until rights, brand, crop, alt text, optimization, and production usage review are complete.
- **Future migration slice:** When assets arrive, run a separate approved slice for inventory, usage-rights and branding review, Home/Archive/Shop/Process/social metadata classification, production image/video selection, size/format optimization, video poster creation, alt-text completion, placeholder replacement, and performance/responsive crop validation.
- **Still forbidden without approval:** External downloads, Google Drive URLs in source, Google Drive as production CDN, production-media claims, LazyFactory rebranding of current Luminal content, live data mutation, payments, orders, inventory, raffles, commissions, or ERP workflows.

## 2026-09-07 Homepage Wave 1 implementation

- **Status:** `CODE_COMPLETE_WITH_ASSET_SYNC_LIMITATION`; owner-approved six-part Luminal Revival composition is implemented as a server-rendered Home feature with responsive CSS and reduced-motion behavior.
- **Repository baseline:** implementation began from clean `work` at `3e2b447`, matching `origin/master`; GitHub access was later available for the requested PR handoff.
- **Assets:** approved local Luminal logo is used. The connected-resource inventory returned no Drive resources/templates and no product photography exists in the repository, so honest media frames remain pending rather than fabricating or hotlinking product media. See `specs/home/homepage-wave-1-technical-plan.md`.
- **Boundaries:** no Auth, cart, merge, order, payment, inventory, raffle, Supabase schema/RLS, runtime flag, OTP, Production data, or gated feature behavior changed. No production master is published.
- **Validation:** lint, typecheck, all 152 tests, static security gate, production dependency audit, and Next production build passed. Desktop and mobile screenshots were reviewed locally and then excluded from Git because PR creation rejects review-only binaries; final crop review remains gated on real media.
- **Delivery:** branch `work` was pushed only to create PR #44 after validation and removal of review-only PNG binaries. It was not merged and no deployment was triggered. Next action is review, approved Drive media sync, asset-only replacement, and final visual validation.

## 2026-09-17 Homepage colorway gallery

- **Status:** `CODE_COMPLETE_LOCAL`; the Homepage now includes a below-fold Masonry-style archive gallery between Selected Archive and Made at Luminal.
- **Assets:** nine owner-provided photographs were selected as three studies each for Lolipop, Mictlán and Mono, normalized to browser-safe WebP, and stored under `public/images/home/gallery/`. Drive remains an import source only and is not present in storefront runtime paths.
- **Motion/performance:** a narrow client component uses the existing GSAP dependency for one intersection-triggered opacity/translate/blur reveal. It falls back to static content for reduced motion, uses lazy `next/image`, and adapts from three to two to one column.
- **ERP follow-up:** `specs/integration/homepage-gallery-erp-management-task.md` queues upload, ordering, crop/focal point, alt text, preview and publication through the signed Commerce Admin API. No ERP, Supabase, Storage, secret, runtime flag or live data was changed in this slice.
- **Validation:** `npm run check` passed with 223 tests, zero production dependency vulnerabilities and a successful production build. Local SSR returned HTTP 200 with gallery content. The environment did not provide the browser automation binary, so final 390/768/1440 visual and console review remains a post-push Preview gate.

## 2026-09-17 Homepage Dome Gallery and Hero pointer pass

- **Approval:** Owner approved `GALLERY-DOME-01 + HERO-POINTER-01`.
- **Gallery direction:** the prior tall Masonry layout is replaced by a bounded three-row Dome for fine-pointer desktop clients. It uses the same nine local optimized images, a slow 120-second revolution, pauses only for active drag/lightbox, resumes after drag release, opens a tile when pointer-down/up completes without a drag, and keeps a horizontal snap-strip fallback for touch and narrow viewports.
- **Hero direction:** the existing Google `<model-viewer>` delivery, capability gates, poster fallback, idle loading, and reduced-motion behavior remain intact. The object is static and front-facing by default; fine-pointer clients hold and drag within a bounded `22° × 8°` range, then the model slowly returns to the authored center on release, cancel, or pointer leave. Renderer-level autonomous rotation is disabled even for older remote records.
- **Boundaries:** no new runtime dependency, Supabase migration, Production data mutation, ERP change, runtime flag, secret, push, or deployment is included in this local slice.
- **Validation:** `npm run check` passed with 223 tests, zero production dependency vulnerabilities, static security gate success, and a successful Next.js Production build. Browser automation could not reach the workspace-local dev server, so desktop/mobile motion, drag, lightbox, pointer settle, and console inspection remain the required Preview gate before Production delivery.

## 2026-09-18 Raffle detail + guest-entry planning

- **Production inspection:** Read-only inspection confirmed the Commerce project
  has no `raffles` or `raffle_entries` table. Existing public tables use RLS;
  sensitive limiter/replay data uses the policy-free `private` schema.
- **Plan:** `specs/raffle/raffle-detail-entry-schema-rls-technical-plan.md`
  defines separate raffle and entry records, server/database-authoritative time,
  transactional uniqueness/idempotency, private hashed rate limiting,
  Turnstile, and a default-off server mutation boundary.
- **Boundary:** No SQL was authored or applied, no Production row was written,
  no runtime flag or secret was changed, and no order/payment/inventory/winner/
  ERP behavior was introduced.
- **Next gate:** `RAFFLE-SCHEMA-01` authorizes the exact migration plus disabled
  application implementation only. Production migration and live entry remain
  separately gated as `RAFFLE-PROD-MIGRATION-01` and `RAFFLE-LIVE-SMOKE-01`.

## 2026-09-18 Raffle schema + disabled application foundation

- **Approval:** Owner approved `RAFFLE-SCHEMA-01` for migration authoring and
  the default-off application slice only.
- **Schema package:** Migration
  `20260918063545_create_raffle_entry_foundation.sql` defines separate public
  raffle metadata, a browser-inaccessible entrant ledger, private keyed-hash
  limiter state, server-role-only RPCs, RLS/grants, concurrency-safe duplicate
  and retry handling, and bounded Cron cleanup. It does not create a raffle,
  entrant, winner, order, payment, inventory reservation, or ERP mutation.
- **Application package:** Dynamic `/raffle/[slug]` public detail reads and the
  POST-only `/api/raffle-entry` mutation boundary are implemented behind
  independent exact-true flags. Entry requires same-origin JSON, a custom
  request header, bounded input, Turnstile, durable source/email limits, and
  database-authoritative status/time/rules checks.
- **Validation:** `npm run check` passed with 233/233 tests, static security
  gate success, zero Production dependency vulnerabilities, and a successful
  Next.js Production build. Standalone disabled-runtime smoke returned HTTP 404
  for both an unknown raffle detail and entry POST; the API returned only
  `entry_unavailable`.
- **Boundary:** No Supabase migration or fixture was executed, no generated
  Production type was changed, no runtime flag/secret was enabled, and nothing
  was pushed or deployed. Generated types remain pending until the reviewed
  migration exists in Production.
- **Next gate:** `RAFFLE-PROD-MIGRATION-01` separately authorizes transactional
  rollback validation, one exact Production migration application, postflight,
  fixture cleanup, and generated-type refresh. Live public entry remains
  blocked by `RAFFLE-LIVE-SMOKE-01`.

## 2026-09-18 Raffle Production schema migration

- **Approval:** Owner approved `RAFFLE-PROD-MIGRATION-01`.
- **Result:** Transactional rollback validation passed, then migration
  `20260918063545_create_raffle_entry_foundation` was applied once to Commerce
  Supabase `bkmbhcfokobmhfzgsfzh`.
- **Security:** All raffle tables have RLS; browser roles can only select
  published raffle metadata. Entrant and limiter records remain inaccessible,
  and both mutation RPCs are `SECURITY INVOKER` plus service-role-only.
- **Functional postflight:** Concurrent same-email submission, idempotent
  replay, token conflict, rules mismatch, published-row visibility, and limiter
  exhaustion checks passed.
- **Cleanup:** All temporary raffle, entrant, and limiter rows were deleted;
  their final counts are zero. Orders, payments, inventory, customers, carts,
  and Auth users were unchanged.
- **Code sync:** Production-generated Supabase types were refreshed and the
  raffle adapters now consume the canonical generated contract.
- **Validation:** Full `npm run check` passed after the Production type refresh;
  the added generated-contract assertion brought the suite to 234/234 passing
  tests, with zero Production dependency vulnerabilities and a successful
  Next.js build.
- **Boundary:** Both raffle runtime flags remain off. No push, Vercel deployment,
  public raffle, real entrant, winner, order, payment, inventory, or ERP change
  was made.

## 2026-09-19 Cart UI definition

- **Status:** `DRAFT_FOR_OWNER_REVIEW`; no application code or runtime changed.
- **Documents:** `docs/page-scripts/cart-experience-script-draft.md` and
  `specs/cart/` define the first guest-first `/cart` review experience,
  server-only batch catalog enrichment, current-price estimate, aggregate stale
  line notice and quantity/remove interaction.
- **Existing boundary:** The cart service returns only product/variant identity,
  requested quantity, expiry and unavailable-line count. Product name, approved
  media, variant label and current VND price must be re-read and validated from
  the published catalog; the cart never locks price or reserves inventory.
- **Non-goals:** No checkout button, order, payment, inventory read/reservation,
  address use, raffle line, global navigation, Supabase schema, Production data,
  ERP mutation, runtime activation, push or deployment.
- **Next gate:** `CART-UI-01` authorizes local default-off implementation only.
  Production activation and smoke remain separately gated; all Commerce and
  raffle runtime flags stay false.

## 2026-09-19 Cart UI implementation

- **Approval:** Owner approved `CART-UI-01`.
- **Status:** `CODE_COMPLETE_LOCAL_RUNTIME_OFF_PREVIEW_REVIEW_PENDING`.
- **Implementation:** Private/no-store `/cart`, server-only guest-cart read,
  four-way parallel public catalog enrichment, validated direct-product and
  active-variant mapping, exact VND price selection, checked subtotal, approved
  media/fallback handling, stale-line notice, and accessible quantity/remove
  controls through the existing POST-only API.
- **Safety:** Viewing Cart never creates a cart. Missing or ambiguous price
  prevents a partial subtotal. The browser receives no cookie token, hash,
  database cart ID or privileged key. No checkout, order, payment, inventory,
  raffle, address, schema, ERP or global-navigation behavior was added.
- **Known boundary:** This first slice resolves the opaque guest cookie only.
  Verified customer-attached cart reads and mutations require a separate
  service/request design before Cart, Auth and merge are enabled together.
- **Runtime:** Guest cart, Customer Auth, merge, addresses, raffle detail and
  raffle entry remain false; no Production data or environment value changed.
- **Local validation:** `npm run check` passed with 242 tests, zero Production
  dependency vulnerabilities and a successful build. The production build
  returned dynamic `/cart` with HTTP 200, `private, no-store`, `noindex` and the
  disabled-state content.
- **Remaining delivery gate:** The cloud browser could not reach workspace
  localhost and no local Chromium binary was installed. After an explicitly
  approved push/deploy, review the Vercel page at 390/768/1440 px, exercise
  quantity/remove controls only in an independently approved runtime smoke, and
  inspect the console. Runtime flags remain false during read-only review.

## 2026-09-19 Cart UI Production delivery and customer-cart boundary draft

- **Production delivery:** Remote `master` commit `c00410f` (tree-equivalent to
  approved local `5587f95`) deployed as
  `dpl_37kBSAJbYXUikiHKvpNkomjoF9RT` and reached `READY`.
- **Read-only smoke:** `/cart` returned HTTP 200 with private/no-store, noindex
  and the disabled state. `/account` remained disabled, the address API remained
  unavailable and raffle exposed no entry action. Vercel showed no application
  runtime errors.
- **Visual evidence:** At 1363×936 the Cart page had one `h1`, no horizontal
  overflow, a visible disabled panel and no application console error. Exact
  390px/768px checks remain pending because the available browser cannot change
  viewport size.
- **Runtime/data:** No Vercel environment, Supabase schema/data or Production
  content changed. Customer Auth, guest cart, customer-cart merge, addresses,
  raffle detail and raffle entry all remain false.
- **Next design:** `specs/cart/customer-cart-boundary-specification.md` plus its
  technical plan and task list define verified-subject customer cart reads and
  mutations. A verified session never falls back to guest ownership; a retained
  guest cookie requires explicit POST-only merge retry rather than GET-side
  mutation.
- **Next gate:** `CART-CUSTOMER-BOUNDARY-01` permits only local default-off
  implementation and migration preparation. Production SQL, delivery and any
  runtime smoke remain separately gated.

## 2026-09-19 Verified customer-cart boundary implemented locally

- **Approval:** Owner approved `CART-CUSTOMER-BOUNDARY-01` for default-off local
  implementation and migration preparation only.
- **Identity:** Cart resolves a fresh Supabase user into anonymous, verified or
  fail-closed unavailable state. Verified sessions never fall back to guest
  ownership when customer cart/configuration fails.
- **Application:** `/cart` and `POST /api/cart` now route verified read/set/remove
  through the customer service. A retained guest cookie produces
  `sync_required`; merge retry is explicit, same-origin POST-only, rate-limited
  and clears the cookie only after atomic success.
- **Database:** Supabase CLI `2.117.0` created
  `20260919123447_verified_customer_cart_boundary.sql`. It contains bounded
  read/set/remove RPCs, uses the merge subject advisory-lock namespace and
  keeps cart tables browser-denied. After owner approval, exact rollback
  validation passed and Supabase applied it as
  `20260919140429_verified_customer_cart_boundary`.
- **Production postflight:** Signature, invoker mode, fixed search path,
  timeouts, service-role-only grants, browser-role denial, read/set/remove,
  concurrency and exact fixture cleanup passed. Generated types include all
  three RPCs. Advisors added no warning or error.
- **Live impact:** Production schema changed only by the approved functions and
  migration history entry. Production customer/cart/product tables returned to
  zero rows after fixture cleanup. No Vercel value, push, deploy or runtime
  value changed. All Commerce and raffle flags remain false.
- **Validation:** Full `npm run check` passed with 259/259 tests, lint,
  TypeScript, static security, zero Production dependency vulnerabilities and a
  successful Next.js Production build.
- **Next gate:** Obtain separate push/deploy approval for the resulting local
  commit, then perform read-only Production verification with every Commerce
  and raffle flag false. Runtime activation remains a later gate.

## 2026-09-20 Customer-cart delivered; integrated smoke prepared

- **Delivery:** The connected GitHub path recreated local commits `42f2248` and
  `87ef904` as tree-equivalent remote commits `b467984` and `a7facd1`, then
  fast-forwarded `master` without force-push.
- **Deployment:** Vercel Production deployment
  `dpl_Cd492r7HdWWX8FNgLNkYQzuAamjJ` reached `READY` for `a7facd1`; the Vercel
  GitHub status passed.
- **Read-only evidence:** `/cart` and `/account` rendered their disabled,
  noindex boundaries; raffle remained discovery-only without entry; GET on the
  POST-only Cart API returned 405. Vercel reported no runtime error. The cloud
  browser lacked WebGL, so Home used its 3D fallback; this did not produce a
  corresponding application runtime error.
- **Runtime/data:** No environment value, Supabase row/schema, Auth state or
  Production content changed during delivery verification. Every Commerce and
  raffle runtime flag remained false.
- **Prepared next gate:**
  `specs/cart/customer-cart-integrated-production-smoke-runbook.md` defines the
  bounded Production transition and exact rollback/cleanup. It requires one
  approved, already-published direct-shop catalog line; it does not authorize
  creating a temporary public product.
- **Next approval:** `CART-INTEGRATED-SMOKE-01`. Until separately approved and
  until the catalog prerequisite exists, do not enable flags, send OTP, write
  cart/customer data or execute cleanup.

## 2026-09-20 Catalog prerequisite preflight and onboarding plan

- **Read-only baseline:** Commerce Production contains zero products, published
  products, variants, active variants, prices, active prices and product-media
  rows. Storage contains one public `homepage-hero` bucket and zero objects.
- **Boundary decision:** The Hero bucket remains purpose-specific. The first
  catalog item will use one explicitly approved local storefront WebP; no Drive
  URL, Storage upload, schema change or browser write grant is part of this
  slice.
- **Prepared package:** `specs/catalog/` maps one permanent published direct
  product, one active variant, one variant-specific active USD price and one
  primary image to the deployed schema. It includes exact preflight,
  transaction, public-read validation and ID-scoped rollback.
- **Runtime/data:** The preflight was read-only. No Supabase row, schema,
  Storage object, environment value, Auth state or Production source changed;
  every Commerce and raffle runtime flag remains false.
- **Next owner input:** Approve the remaining final product content and exact
  WebP/alt text; price is `$70.00 USD` and SKU is
  `LF-MEOWHE-LOLIPOP-01`.
- **Next live gate:** `CATALOG-PROD-ONBOARDING-01`. The integrated cart smoke
  remains separately gated by `CART-INTEGRATED-SMOKE-01` after catalog
  postflight passes.

## 2026-09-21 Cart USD decision and local implementation

- **Owner approval:** `CART-USD-01`, Meowhe Lolipop at `$70.00 USD`, internal
  SKU `LF-MEOWHE-LOLIPOP-01`.
- **Reference review:** Artkey Universe publicly presents artisan releases in
  USD, grouped by collection/colorway and sculpt, with availability and release
  timing. SKU is treated as an internal Luminal operational identifier rather
  than required customer-facing copy.
- **Currency invariant:** Cart persistence, guest/customer service documents,
  public price validation and subtotal formatting move together to USD. `$70`
  is stored as `7000` cents; no exchange-rate conversion is introduced.
- **Migration package:** `20260921001942_use_usd_for_cart.sql` changes only the
  Cart currency constraint/default and the three verified-customer Cart RPC
  literals. It preserves security-invoker, fixed-search-path and
  service-role-only boundaries.
- **Read-only Production baseline:** Products, prices, customers, carts, cart
  items, orders, payments and raffles are all zero-row. Advisor output contains
  only the existing intentional default-deny/no-policy INFO findings, existing
  unused/unindexed INFO findings and the pre-existing leaked-password
  protection warning; `CART-USD-01` has not changed any of them.
- **Production migration:** The owner approved
  `CART-USD-PROD-MIGRATION-01`. Exact-SQL rollback validation passed, then
  Supabase applied the migration once as
  `20260921022741_use_usd_for_cart`. Postflight confirmed the validated USD
  default/check, USD-only RPC documents, invoker/fixed-search-path/timeouts,
  service-role-only execution, browser denial and RLS.
- **Behavior/data evidence:** Disposable read/remove calls returned empty USD
  documents; set against a missing product failed closed as
  `catalog_selection_unavailable`. Products, prices, customers, carts, cart
  items, orders, payments and raffles remained zero-row. Advisors added no new
  finding relative to baseline.
- **Unaffected scope:** Orders/payments remain a Phase 7 decision. No catalog
  row, runtime flag, Vercel value, Auth state, raffle data or ERP data changed.
- **Next gate:** Source delivery and Vercel read-only verification require
  separate push approval. Catalog publication and integrated Cart smoke remain
  distinct later gates.
