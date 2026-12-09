# NEXT TASKS

## Where We Are Now

Current stage:
- sellable web MVP + storefront + partial SaaS foundation

Current real focus:
- do one full manual QA pass on a real iPhone
- after that clean demo / QA tails in live data
- then prove onboarding of the next company without manual DB edits
- not start a new UI redesign batch before those three checks are closed

Current live onboarding checkpoint:
- first non-demo owner lead is already in creator flow
- it already passed through `manual billing -> invoice sent -> paid confirmed`
- next exact operational step is now:
  `manual real-device QA -> live data cleanup -> next-company onboarding proof`

Current target path:
- public company page -> request -> CRM -> assign master -> photo -> client status -> payment -> delivered -> review -> repeat visit

## Current Operator Order - 2026-07-06

1. Manual QA on a real iPhone:
   - `/login`
   - `/mobile`
   - `/mobile/booking`
   - `/mobile/status`
   - `/mobile/master`
   - `/mobile/photos`
   - PWA install
2. After operator feedback:
   - remove remaining demo / QA tails from live production data
3. Then:
   - verify onboarding of the next company after `North Bay` without manual DB edits
4. Only after that:
   - return to `/platform` and `/mobile` visual unification

## What Is Already Closed

- CRM core is live
- public `/request` is live
- client `/status/:token` is live
- storefront is live
- creator/platform surface already exists
- multi-company foundation is already started
- manual billing base already exists
- owner / manager / master flows are already materially assembled
- photo / master / status / partial payment path has already been largely fixed
- demo cleanup was already done without deleting the core profiles/logins
- one live path is now proven end-to-end:
  `company page -> request -> CRM -> assign master -> photo -> client status -> payment -> delivered -> review -> repeat visit`

## Latest Live Verification - 2026-06-25

- [x] public company page opens
- [x] live request creates a real lead
- [x] lead appears in CRM
- [x] master assignment reaches client status payload
- [x] before / after photos reach client status payload
- [x] payment reached `partial` and then `paid`
- [x] delivered state verified
- [x] review saved through public review function
- [x] review is available for public company page rendering
- [x] repeat visit follow-up saved on the live lead

## Latest Creator / Onboarding Verification - 2026-06-25

- [x] `platform:qa` green
- [x] `platform:qa:strict` green
- [x] real owner lead created in creator queue
- [x] real owner lead connected to a new company
- [x] trial subscription created
- [x] owner access created
- [x] service pack created
- [x] owner-first free-month launch allowed without blocking on manager/master
- [x] real onboarding queue moved from `company missing` to `manual billing`
- [ ] commercial move from trial to paid close

## Latest Creator / UX Hardening - 2026-06-26

- [x] fixed creator/platform runtime crash from unsafe `activation.commerce` reads
- [x] fixed `Creator -> Демо-заявки` runtime crash caused by missing `formatGoLiveReadiness`
- [x] reduced oversized `Detail CRM Demo Center` overview block
- [x] added fast company switcher in creator
- [x] made company rows easier to select/open from the companies list
- [x] redeployed updated creator/platform UX to live

## Latest Real Paid-Close Progress - 2026-06-26

- [x] verified `North Bay Detailing Live` was in `commercial_close` with `Not started`
- [x] ran targeted `platform:paid-close` for `north-bay-detailing-live-888743`
- [x] moved billing from `trial` to `manual`
- [x] moved real onboarding queue from `Manual billing` into `Ready / paid`
- [x] verified `commercial_stage: Manual prepared`
- [x] set real `starter` price to `29 EUR` for first paid close
- [x] recorded owner invoice / payment payload
- [x] marked `invoice sent to owner`
- [x] verified `commercial_stage: Invoice sent`

## Latest First Paid Confirmation - 2026-06-27

- [x] confirmed first payment for `North Bay Detailing Live`
- [x] moved subscription billing from `manual` to `active`
- [x] kept company status as `active`
- [x] verified live `payment_confirmed` event was recorded
- [x] verified `price_monthly: 29`
- [x] verified `commercial_stage: Paid confirmed`
- [x] verified `platform:real-onboarding` now places the company in `Ready / paid`
- [x] verified `platform:qa` green after payment confirmation
- [x] verified `platform:qa:strict` green after payment confirmation
- [x] verified company still has `active` status, `starter` plan and `active` billing
- [x] verified owner access still exists
- [x] verified service pack still exists after the paid switch

## Latest Post-Paid Cleanup - 2026-06-27

- [x] removed duplicate active services from `North Bay Detailing Live`
- [x] reduced service pack to one clean active set
- [x] removed redundant commercial history duplicates for:
  - `manual_prepared`
  - `invoice_sent`
  - `payment_confirmed`
- [x] verified canonical commercial history is now exactly:
  - `created -> manual_prepared -> invoice_sent -> payment_confirmed`
- [x] verified `North Bay Detailing Live` now has `10` active services without duplicates
- [x] verified strict platform QA is still green after cleanup
- [x] patched service-pack seeding to read fresh DB services before insert
- [x] patched creator paid actions to stop duplicate `manual / sent / paid` events when the stage is already closed
- [x] redeployed the guard fixes to live

## Latest Client App / Public Flow Hardening - 2026-06-27

- [x] rebuilt public client surface into one mobile-style app shell
- [x] switched client-facing public flow to 4 persistent tabs: `Home / Booking / Status / Profile`
- [x] restyled `/request` into a dark navy mobile layout with green CTA and compact cards
- [x] restyled `/status/:token` into the same client shell with stronger status timeline
- [x] improved `Home` with hero block, showcase image and service cards
- [x] improved `Booking` with 4-step pills, selected-state cards and booking summary strip
- [x] improved `Status` with stronger request hero, timeline, photos and review area
- [x] improved `Profile` with request summary, quick actions and client-safe labels
- [x] removed dead-end on bare `/request` by adding default live demo-company fallback
- [x] fixed low-contrast text on service cards and other dark blocks
- [x] rebuilt and redeployed the updated client app shell to live
- [x] re-verified live public request creation through `https://vivid-kettle-zdyw.here.now/request`
- [x] confirmed live request still creates lead + client + status token with `alert_status: sent`

## Latest Public i18n Rollout - 2026-06-29

- [x] added full public `ru / ro` i18n layer via `i18next + react-i18next`
- [x] added browser detection + `localStorage` persistence + `?lang=` sync
- [x] added language switcher into public navbar and login surface
- [x] localized public home page content and CTA routes
- [x] localized `/catalog` filters, hero, city links and public listing copy
- [x] localized `/pricing` hero, billing toggle, cards, comparison and FAQ
- [x] localized `/blog` hero, filters, featured article, cards and newsletter block
- [x] localized blog article page and public breadcrumbs
- [x] localized public footer and public company page navigation/actions
- [x] added SEO language sync with `html[lang]` and `hreflang`
- [x] `npm run build` passes after i18n rollout
- [x] redeployed updated public site to live

## Latest Public Storefront / SEO Hardening - 2026-06-29

- [x] rebuilt public marketing pages around the new `Flow` visual direction
- [x] moved public hero sections for `/catalog`, `/pricing` and `/blog` into one reusable photo-based hero pattern
- [x] added shared public SEO prerender layer:
  - `title`
  - `description`
  - canonical
  - `og:*`
  - `twitter:*`
  - `hreflang`
- [x] added generated `robots.txt` and `sitemap.xml`
- [x] localized hero / CTA / footer copy for `ru / ro`
- [x] restored public catalog cards with live company data after redesign regressions
- [x] filled public blog with 9 real articles and working category filters
- [x] rebuilt pricing selection logic with working monthly / yearly toggle and selectable plans
- [x] added public fallback artwork / gradients for companies without real cover photos
- [x] sorted public catalog so `Кишинёв` is shown first and the other cities go below

## Latest Mobile Public Layout Hardening - 2026-06-29

- [x] fixed mobile signup section `Запустите свой центр`, so copy and form now stack into one column
- [x] fixed mobile PWA section stacking for `text + phone`
- [x] fixed mobile owner section stacking for `copy + dashboard mock`
- [x] removed horizontal overflow that caused the whole public site to appear squeezed on mobile Safari
- [x] normalized public container width to use the full browser width on small screens
- [x] verified clean `npm run build` after the mobile CSS fixes
- [x] redeployed the mobile public fixes to live

## Latest Operational QA Realignment - 2026-06-29

- [x] ran `npm run test:smoke` after the latest public/storefront changes
- [x] confirmed public routes, creator routing, owner routing and manager routing are green in smoke
- [x] added optional smoke coverage for `master/detailer` routing via `MASTER_TEST_EMAIL / MASTER_TEST_PASSWORD`
- [x] added smoke verification that owner CRM lead data matches client `/status/:token`
- [x] added smoke verification that manager CRM lead data matches client `/status/:token`
- [x] activated real `MASTER_TEST_*` credentials for `detailer`
- [x] confirmed master/detailer routing is green in smoke
- [x] added smoke verification that master/detailer CRM lead data matches client `/status/:token`
- [x] ran `npm run platform:qa`
- [x] fixed `platform:qa` / `platform:qa:strict` false blockers caused by public catalog-only companies being counted as onboarding failures
- [x] separated `catalog_only_companies` from real operational companies in the QA report
- [x] confirmed `npm run platform:qa:strict` is green again
- [x] confirmed `npm run build` still passes after the QA realignment
- [x] re-ran `npm run test:smoke` after i18n route changes and kept smoke green
- [x] re-ran `npm run test:smoke` with full owner / manager / master role coverage and kept smoke green

## Latest Public Company / Repeat Visit UX Closure - 2026-06-29

- [x] extended public company page to load customer-visible proof photos from live attachments
- [x] added visual proof/gallery block to `/s/:slug` and `/catalog/:slug`
- [x] added explicit company active-state visibility on the public company hero
- [x] added compact public summary block for key services / prices / trust signals
- [x] made repeat-visit quick actions show an immediate CRM reminder summary inside the lead card
- [x] clarified overdue / today / tomorrow / future follow-up state in CRM wording
- [x] confirmed `npm run build` passes after the `/s/:slug` and repeat-visit UX closure

## Latest Status Wording Consistency Pass - 2026-06-29

- [x] unified detailed status option labels through one business-type-aware formatter
- [x] aligned CRM timeline status-change wording with the same visible labels used in badges and stage controls
- [x] aligned status save toasts with the same business-type-aware labels
- [x] confirmed `npm run build` passes after the status wording consistency pass

## Latest Final Cleanup Verification - 2026-06-29

- [x] confirmed `npm run build` passes clean
- [x] confirmed `npm run test:smoke` passes with `19/19`
- [x] confirmed `npm run platform:qa` is green
- [x] confirmed `npm run platform:qa:strict` is green
- [x] confirmed `VITE_PUBLIC_COMPANY_SLUG=detail-crm-demo npm run public:flow` returns green edge verification
- [x] archived the leftover QA demo request `Structured Auto Service QA`
- [x] verified creator queue now keeps only:
  - archived QA request
  - real connected owner request for `North Bay Detailing Live`
- [x] verified no demoish clients remain in live `clients`

## Latest Internal Cabin UI Pass - 2026-06-30

- [x] `/platform` kept its new creator structure and stayed inside the shared blue-white design language
- [x] `/login` was aligned with the public palette and public hero image
- [x] owner `/dashboard` got a real `Моя команда` visibility block based on existing `teamProfiles + leads`
- [x] manager `/dashboard` got a `Загрузка мастеров` block grouped from existing company-scoped assigned leads
- [x] detailer `/dashboard` was rebuilt into larger mobile-friendlier job cards
- [x] `npm run build` is green after the internal `/login + /dashboard` pass

## Next Exact Work Block

The next practical block is no longer another internal UI pass by default.

The next practical block is:
- operator runs one real-iPhone QA pass against the live system
- we collect factual feedback from that pass
- then we clean demo / QA tails in live data
- then we test onboarding of the next company without manual DB edits
- only then return to visual unification and non-critical polish

## Important Boundaries For The Next Session

- do not reopen Supabase schema / RLS / `withCompanyScope` unless a real security or data bug appears
- keep using the blue-white public design system as the single internal visual source
- for new internal improvements, prefer existing loaded data and existing role routing over new query branches

## Latest Creator Palette Alignment - 2026-06-30

- [x] aligned `/platform` surface away from the old green-heavy creator palette
- [x] switched creator selected / active / hover states to the same blue-white public-site language
- [x] rebuilt company switcher, company rows and preview cards onto the same blue accent used in `/catalog` and `/pricing`
- [x] kept green only for semantic success badges instead of using it as the main UI accent
- [x] confirmed `npm run build` passes after the palette pass
- [x] redeployed updated `/platform` styling to live
- [x] verified no demoish leads remain in live `leads`
- [x] closed the post-demo cleanup verification tail in the working plan

## Step-By-Step Working Order

### Block 1. Clean Verification After Demo Cleanup

- [x] Verify clean base after demo cleanup
- [x] Verify creator login works
- [x] Verify owner login works
- [x] Verify manager login works
- [x] Verify master login works
- [x] Verify old demo requests are gone
- [x] Verify old demo clients are gone
- [x] Verify CRM opens empty/clean where it should

### Block 2. Fresh Request From Zero

- [x] Create one new clean test request
- [x] Verify lead is created
- [x] Verify client is created
- [x] Verify request card is created in CRM
- [x] Verify status token is created
- [x] Verify client status link opens correctly

### Block 3. Full Working Path Of One Request

- [x] Verify `new`
- [x] Verify `accepted`
- [x] Verify `inspection / agreement`
- [x] Verify `scheduled / waiting client`
- [x] Verify `in work`
- [x] Verify `ready for pickup`
- [x] Verify `delivered`

### Block 4. Cross-Surface Consistency

- [x] Verify owner card matches real request data
- [x] Verify manager card matches real request data
- [x] Verify master card matches real request data
- [x] Verify `/status/:token` matches the same request data
- [x] Verify status wording is identical across all surfaces
- [x] Verify selected request stays selected after refresh

### Block 5. Operational Data On The Request

- [x] Verify master assignment works and is visible to client
- [x] Verify service is visible everywhere it should be
- [x] Verify amount is visible everywhere it should be
- [x] Verify payment save works reliably
- [x] Verify remaining balance updates correctly
- [x] Verify before/after photos save correctly
- [x] Verify photos appear on client status page

### Block 6. Public Company Page

- [x] Finish `/s/:slug` route as a real company page
- [x] Verify slug route opens without 404
- [x] Show company name, niche and active status
- [x] Show services from CRM company data
- [x] Show prices in lightweight public format
- [x] Show main CTA to create request
- [x] Show basic visual proof / gallery block

### Block 7. Reviews After Completed Work

- [x] Show review block only after completed / delivered work
- [x] Save review from client status page
- [x] Bind saved review to the right company
- [x] Render saved review on public company page
- [x] Keep review flow out of unfinished requests

### Block 8. Repeat Visit Loop

- [x] Verify `follow_up_at` is set correctly
- [x] Verify quick buttons `30 / 60 / 90 days`
- [x] Verify repeat visit reminder is visible in CRM
- [x] Verify closed request can move into repeat-visit logic

### Block 9. Full Demo / Sales Scenario

- [x] Run full sales path: company page -> request -> CRM -> assign master
- [x] Run photo flow
- [x] Run status page flow
- [x] Run payment flow
- [x] Run delivered flow
- [x] Run review flow
- [x] Run repeat-visit flow

### Block 10. First Real Paid Onboarding

- [x] Create one real owner lead through creator/platform
- [x] Convert lead into company
- [x] Activate company
- [x] Allow owner-first free-month launch without blocking on manager/master
- [x] Prepare manual billing
- [x] Send manual billing
- [x] Confirm payment
- [x] Confirm active company with working team/services/access
- [x] Fix first post-paid duplicate-data friction discovered on the way

### Block 11. Payments After First Clients

- [ ] Keep manual billing as current working model
- [ ] After first live paid clients, choose local Moldova acquiring path
- [ ] Only after that decide on broader online payment rollout

## What We Are Not Doing Now

- [ ] broad marketplace expansion
- [ ] free-forever tier launch
- [ ] no-show protection
- [ ] embedded widget for external sites
- [ ] branded / white-label app
- [ ] big premium redesign wave
- [ ] deep new product branches not needed for first sales

## Current Focus

- [x] finish clean role-by-role verification after the public/storefront hardening wave
- [x] verify creator / owner / manager access still matches expected routing on live data
- [x] verify master access with a dedicated master credential
- [x] verify one live request reads consistently across owner / manager / master / client status
- [x] move into remaining `/s/:slug` and repeat-visit UX tails
- [x] close the cross-surface status wording tail

Freeze the first sellable web MVP, keep the showcase polished on one live URL, then move into SaaS foundation work without breaking the existing CRM.

## Strategic Direction

Keep the first go-to-market focused on detailing, but prepare the architecture so the product can later work as a shared SaaS platform for many companies across auto-service niches.

### Competitive Analysis Translation Into Product Work
- [ ] current active block before first real onboarding: automatic company page + real-review trust loop
  - [x] add `/s/:companySlug` public page generated from the company slug
  - [ ] keep links domain-safe through the current origin, not hard-coded to the here.now slug
  - [x] show active services with `from` pricing on the company page
  - [ ] request reviews only from completed token status pages
  - [x] show public reviews on the company page
  - [x] use existing `follow_up_at` as the first repeat-visit reminder layer
- [x] lock the new product formula for sales and planning:
  - [x] customer side: `find -> book -> trust`
  - [x] service side: `receive -> execute -> return`
- [x] keep the product framed as `storefront + request + CRM + client status + repeat visit`, not as "just CRM"
- [ ] turn the sales demo into one clear order story:
  - [ ] open the public business page
  - [ ] submit a request from phone
  - [ ] show the request inside CRM
  - [ ] assign manager / master
  - [ ] add before-work photo
  - [ ] move the order into `in work`
  - [ ] open the client status link
  - [ ] add after-work photo and close the order
  - [ ] prepare review / repeat-visit follow-up
- [ ] strengthen the business public page layer before broad selling:
  - [x] show service list with `from` pricing
  - [ ] show address / city / district
  - [x] show portfolio / before-after proof
  - [x] show direct request CTA
  - [ ] prepare QR / direct link usage for Instagram, Google profile, and reception desk
- [ ] add source tracking for every lead:
  - [ ] public website
  - [ ] Instagram
  - [ ] Google
  - [ ] Telegram / WhatsApp
  - [ ] manual / phone
  - [ ] creator / owner handoff
- [ ] add post-completion trust loop:
  - [ ] request review only after a completed order
  - [ ] keep reviews tied to real completed work
  - [x] plan repeat-visit reminder after completion
- [ ] keep the first sales promise honest:
  - [x] do not promise guaranteed new-client traffic before catalog demand exists
  - [x] sell order control, client trust, photo proof, and repeat visits first
  - [ ] use the catalog as a later growth layer after enough real companies are connected
- [ ] keep auto-services as the active sales vertical:
  - [x] detailing
  - [x] car wash
  - [x] tire service
  - [x] light auto-service / auto studio
  - [ ] do not open beauty / broad marketplace positioning in the current phase

### Product Surfaces To Maintain
- [x] keep 3 distinct product surfaces:
  - [x] marketing site / showcase
  - [x] internal CRM
  - [x] customer-facing request + status flow
- [x] make the marketing site the sales entrypoint for owners of detailing shops, car washes, and tire services
- [x] keep the CRM as the operational system, not the public sales website
- [x] keep `/request` and `/status/:token` as customer workflow pages, not the main product showcase

### Platform Direction To Lock Early
- [ ] keep the product core universal for `auto services`, not hard-coded only for one detailing center
- [ ] keep the first sales packaging narrow: `detailing CRM first`
- [x] prepare the backend for future `multi-tenant SaaS`
- [ ] keep a separate `platform admin` surface for the creator, not mixed into client CRM
  - [x] creator login is already separated from owner / manager / master demo accounts
  - [x] first `/platform` surface is already live
  - [x] platform-admin RLS is extended for cross-company reads needed by creator metrics
- [ ] prepare the domain model for future business modes:
  - [ ] `detailing`
  - [ ] `car_wash`
  - [ ] `tire_service`
- [ ] keep niche-specific logic configurable instead of baking it deeply into the core schema

### Marketing Site Direction
- [x] build a dedicated marketing / pricing website for product sales
- [x] position the product around business outcomes, not just CRM features
- [ ] clearly position the product against horizontal booking tools:
  - [x] local onboarding instead of pure self-serve
  - [x] Romanian + Russian operator experience
  - [x] auto-service specialization instead of a generic "all businesses" flow
  - [x] Telegram-first operating loop
  - [x] photo before/after as a core differentiator
- [ ] do a full visual redesign pass toward a premium US-style look:
  - [ ] simpler and more expensive visual language
  - [ ] cleaner spacing and stronger typography
  - [ ] more confidence and less "local utility" feel
  - [ ] premium screenshots / mockups instead of text-first sections
  - [ ] keep it restrained, but make it look expensive
  - [x] lock external visual reference direction for redesign
    - [x] dark premium mobile-first presentation
    - [x] one bright mint / turquoise accent color
    - [x] large confident headlines
    - [x] app-like navigation feel
    - [x] simple but expensive block composition
    - [x] take style cues only, not beauty-marketplace product logic
- [x] prepare pages:
  - [x] `/`
  - [x] `/features`
  - [x] `/pricing`
  - [x] `/demo`
  - [x] `/login`
- [ ] show screens for:
  - [x] director dashboard
  - [x] manager workflow
  - [x] master workflow
  - [x] customer status page
- [ ] present vertical fit for:
  - [x] detailing
  - [x] car wash
  - [x] tire service
  - [x] light auto-service / auto studio framing
- [x] include product pricing / subscription packaging
- [x] include demo CTA and lead capture for owners
- [ ] keep a low-barrier acquisition layer in pricing:
  - [x] first free entry package is already live on storefront
  - [ ] decide whether this becomes a true `free forever` tier with hard monthly limits
  - [ ] define exact cap for free entry (`requests`, `users`, `features`)

### What Must Be Universal From Day One
- [ ] companies / workspaces
- [ ] users and role membership per company
- [ ] platform-level admins
- [ ] company activation state
- [ ] company subscriptions / plans
- [ ] clients
- [ ] vehicles
- [ ] services
- [ ] leads / work orders
- [ ] statuses
- [ ] payments
- [ ] notifications
- [ ] reporting foundations

### Payment Rollout For Current Stage
- [x] do not block first sales on full online checkout
- [x] use `manual billing / invoice / transfer` for the first real clients
- [x] add clear creator-side manual billing flow for first paid companies:
  - [x] issue invoice / payment instructions
  - [x] mark subscription as paid in `/platform`
  - [x] activate company after payment confirmation
  - [x] expose the same paid-close controls directly in the `Real onboarding` focus block for the first real storefront lead
  - [x] remove demo-company hardcoding from the main paid-close / public-flow QA tooling so the next commercial pass targets live companies more cleanly
  - [x] add a dedicated real-onboarding queue so live owner-leads are visible as one operational pipeline instead of one focus card only
  - [x] add a separate CLI report for real owner-leads (`platform:real-onboarding`)
  - [x] auto-create starter access coverage from owner lead when company is created from creator handoff
- [ ] after first paid onboardings are stable, evaluate local Moldova online acquiring
- [ ] do not make Stripe a blocker for the first client visits

### What Must Stay Configurable Per Niche
- [ ] service presets
- [ ] status pipelines
- [ ] intake form fields
- [ ] vehicle inspection fields
- [ ] master checklist steps
- [ ] dashboard widgets
- [ ] finance labels and report slices
- [ ] customer-facing wording and flows

### Layer-1 Product Additions To Plan
- [ ] add `no-show protection` for booked slots:
  - [ ] deposit / prepayment-ready architecture
  - [ ] reminder + confirmation flow before appointment
  - [ ] operator-visible no-show / confirmed status
- [ ] add `embedded booking widget` for studios with an existing site:
  - [ ] embeddable booking button / widget
  - [ ] keep booking on the studio surface instead of forcing a marketplace-only flow
  - [ ] support Instagram / site / landing usage as a sales argument
- [ ] later add `branded app / white-label app` as a higher-tier SaaS feature:
  - [ ] not current phase
  - [ ] future premium / enterprise layer
  - [ ] separate roadmap from the current web MVP and SaaS hardening

### Immediate Architecture Prep For SaaS
- [x] add first foundation migration for `companies`, `company_members`, and nullable `company_id`
- [x] add backfill migration for the first live company and current users/data
- [x] add migration for per-company client phone uniqueness
- [x] add first company-scoped core RLS migration draft
- [x] audit the prepared multi-tenant foundation in repo and confirm the next execution order
- [x] prepare transitional company-aware public flow migration draft
- [x] apply `companies`
- [x] apply `company_members`
- [x] apply `company_id` through the main CRM tables in live
- [x] backfill current live company, users, services, and CRM data
- [ ] migrate away from global `profiles.role` toward role-per-company
  - [x] frontend session role is already resolved from `company_members`
  - [x] team-role edits no longer write company role back into local `profile.role` state
  - [x] `profiles.role` is downgraded to legacy/non-required schema field
  - [x] active Edge Functions no longer authorize via `profiles.role`
  - [~] remove remaining backend / legacy references where `profiles.role` still acts as a fallback
    - [x] creator/company-member RLS cleanup is prepared locally in migrations and app flow
    - [x] apply the final cleanup migration live through Supabase CLI
    - [x] restore `profiles` select policy for company-team reads so owner/manager assignee controls show real master names
- [x] remove globally unique client phone assumption and move to per-company uniqueness
- [x] make public intake company-aware
- [x] apply transitional company-aware public flow layer in live
- [x] prepare local code for company-aware `public-request` and `lead-alert`
- [x] deploy updated Edge Functions (`public-request`, `lead-alert`) to production Supabase
- [x] make Telegram/integrations company-aware
- [x] introduce `business_type` at company level for future vertical modes
- [x] introduce `activeCompanyId` in frontend session flow
- [x] sync local `supabase/schema.sql` with the live company-aware migrations
- [x] filter CRM reads/writes by `company_id` in frontend helpers
  - [x] company-scoped CRM reads in main frontend loader
  - [x] active company visible/selectable in top bar
  - [x] active company is persisted locally between sessions
  - [x] owner company settings screen is live
  - [x] finish explicit company-scoped updates for all mutable frontend actions
  - [x] remove helper-level fallback writes without active company context
  - [x] make public flow checks use company-scoped service selection
- [x] make lead creation helpers company-aware
- [x] make `/request` company-aware via `company_slug` or equivalent
- [x] allow public request flow only for active companies
- [x] allow anonymous public service list only for active companies
- [x] block company-link self-registration for paused / archived companies in login UI
- [x] make paused / archived company read-only inside CRM for company-scoped mutations
- [x] enforce paused / archived read-only at database RLS level for company-scoped writes
- [x] verify live schema vs prepared multi-tenant migrations before first apply
- [x] prepare safe production apply order for multi-tenant foundation
- [ ] harden exposed `SECURITY DEFINER` helper functions with tighter `EXECUTE` grants
  - [x] revoke unnecessary helper grants from `anon`
  - [x] keep policy-critical helper grants for `authenticated` where live RLS depends on them
  - [x] remove hardcoded demo-company fallback from public intake runtime and require explicit `company_slug`
  - [x] restrict direct `submit_public_lead(...)` execute to `anon` only instead of broad authenticated access
  - [x] remove `detail-crm-demo` fallback from `default_company_id_by_slug(...)` and narrow its execute grant to `anon`
  - [x] remove direct `submit_public_lead` RPC fallback from `public-flow-check`
  - [x] add repo-level hardening audit for helper grants and runtime legacy regressions
  - [ ] later refactor remaining helper functions if we want to remove authenticated exposure entirely
- [x] review company-scoped RLS after the next explicit multi-company test
- [x] close one platform-wide RLS leak:
  - [x] `rate_limit_events` is now readable only by `platform_admin`
- [x] verify live multi-company isolation with a second company in production
  - [x] create second live test company
  - [x] seed one service + one client + one lead inside the second company
  - [x] verify owner can see both companies
  - [x] verify manager only sees the assigned company
  - [x] verify detailer only sees the assigned company
  - [x] verify `/request` can create a lead in the second company by `company_slug`
  - [x] scope `companies` select policy so authenticated users do not see all active companies
- [x] reconcile remote Supabase migration history with the local repo before the next broad `db push`
  - [x] restore working CLI auth + project link on this machine
  - [x] fetch remote migration files and remove duplicate local history files
  - [x] repair legacy duplicate remote version `20260610`
  - [x] confirm `supabase db push --linked --include-all --dry-run` returns `Remote database is up to date`
- [x] prepare the creator / platform-admin foundation:
  - [x] define separate platform-admin access model
  - [x] define company subscription model
  - [x] define company activation / pause flow
  - [x] define what the creator sees:
    - [x] companies list
    - [x] plan / billing status
    - [x] activation state
    - [x] trial / paid dates
    - [x] quick open into company context:
      - [x] company login deep link
      - [x] public request deep link
    - [x] owner contact
    - [x] date of connection
  - [x] prepare separate route/surface for the creator panel

## Current Priority Plan

### 0. Prepare the sales layer
- [x] finalize the structure of the marketing site
- [x] define the homepage offer and messaging
- [x] define pricing packages for subscriptions
- [x] define demo CTA flow for owners
- [x] collect product screenshots for the showcase
- [x] build the first modern site-vitrine
- [x] connect it cleanly to CRM login and demo routes
- [x] polish the live storefront navigation, contacts block, pricing blocks, and demo sections
- [x] freeze the storefront and move focus back to SaaS foundation
- [ ] keep sales packaging aligned with real GTM:
  - [ ] free entry
  - [x] guided onboarding
  - [x] niche-specialized messaging for detailing / wash / tire / STO
- [ ] schedule a dedicated premium redesign pass for the storefront after SaaS hardening
  - [x] lock the redesign intent: `simpler, more expensive, more US-style`
  - [x] record a separate redesign gate checklist in `CODEX_PACKAGE/PREMIUM_REDESIGN_GATE_2026-06-17.md`
  - [x] do not start the full redesign before the gate checklist is green

### 0A. Prepare the creator control panel
- [x] create a separate creator / platform-admin cabinet
- [x] do not mix creator controls into owner / manager / detailer CRM
- [ ] keep this surface on its own route first:
  - [x] creator surface now has a clearer operator control model:
    - [x] autopilot companies
    - [x] billing-control queue
    - [x] onboarding queue
    - [x] ready-to-bill queue
    - [x] QA / hardening queue
  - [x] companies panel now supports dedicated `billing` and `autopilot` views
  - [x] company card now shows creator-facing next-step control state
  - [x] demo-request can now create a paused company + trial directly into creator handoff
  - [x] creator can now load niche service presets for a company directly from `/platform`
  - [x] creator launch pipeline now explicitly splits waiting cases into `handoff / owner / team / services / billing / ready`
  - [x] company card now has a copyable onboarding/handoff pack for owner-team closing
  - [x] companies launch mode now supports direct subfilters by blocker type
  - [x] companies billing mode now supports direct subfilters by billing risk type
  - [x] companies QA mode now supports direct subfilters by issue type
  - [x] company switch now hard-resets company-scoped state before reload
  - [x] smoke suite now covers company switch isolation when multi-company access exists
  - [x] company-scoped frontend write paths now resolve explicit company context through one shared helper
  - [x] company-scoped lead/team/service mutations now fail fast without a resolved company scope
  - [x] storefront demo-request now preserves structured plan/billing/role/team handoff for creator flow
  - [x] public flow verification now also checks structured demo-request onboarding payload
  - [x] creator now has a repeatable `platform:qa` script for multi-company readiness checks
  - [x] creator now has `platform:qa:strict` and blocker-group reporting for final paid-onboarding checks
  - [x] creator UI and `platform:qa` now use aligned readiness semantics so `risk clean` is not confused with `ready for paid`
  - [x] paid onboarding now exposes exact blockers + next commercial step per company
  - [x] paid close is now also split by commercial stage (`not started / manual prepared / invoice sent / payment paused`)
  - [x] paid close now also surfaces one primary operator action instead of only a long button list
  - [x] creator can now generate starter access packs for `owner / manager / master` directly from company control in `/platform`
  - [x] creator can now run launch bundles from company control for `active + billing + service pack + connected handoff`
  - [x] creator can now close `launch + starter access` in one pass without duplicating existing roles
  - [x] paid-readiness now separates owner from real working team, so owner-only access no longer passes as team-ready
  - [x] owner / manager lead assignment now reads real detailer profile names again instead of role-only fallback labels
  - [x] `/platform`
  - [ ] later optional separate subdomain such as `admin.detailcrm...`
- [ ] first version should include:
  - [x] companies table
  - [x] activation status
  - [x] subscription plan
  - [x] trial / paid dates
  - [x] company owner contact

### 0B. What Is Actually Next Now
- [x] close the demo paid-onboarding operating path from creator
  - [x] push `almost_ready` companies into `ready_for_paid`
  - [x] remove the remaining demo-company ambiguity around `billing mode / active status / team presence`
  - [x] verify strict multi-company paid readiness goes green on live demo companies
- [ ] use the now-green creator/manual-billing flow on the first real non-demo company
  - [ ] add a fast `free month onboarding` preset inside creator:
    - [ ] keep only the minimum operator fields in the quick-connect form:
      - [x] company name
      - [x] niche
      - [x] owner full name
      - [x] owner phone
      - [x] owner email
      - [x] plan
      - [x] `free month` is now the default launch mode instead of a required operator field
    - [ ] remove non-critical fields from the first-step creator form:
      - [x] long comment as a required operator field
      - [x] duplicate service-choice controls in the first step
      - [x] team size / locations / billing selector removed from the first quick-connect step
      - [x] anything that can be derived after company creation
    - [ ] auto-create from one creator action:
      - [x] company
      - [x] slug
      - [x] owner login
      - [x] trial subscription
      - [x] starter service pack by niche
      - [x] creator handoff pack
    - [ ] make the company immediately visible in creator with:
      - [x] trial end date
      - [x] plan
      - [x] owner contact
      - [x] next step
  - [ ] take one real owner from storefront/demo-request into `manual billing`
  - [x] separate real paid-close focus from demo bench inside `/platform`, so the first live commercial close is not mixed with test companies
  - [ ] confirm invoice / transfer flow operationally
  - [ ] confirm company activation follow-through after payment confirmation
  - [x] separate demo companies from real paid-onboarding flow in schema, creator filters, and QA
  - [x] separate real storefront owner-leads from QA demo-requests in creator focus and demo queues
- [ ] only after the first real paid close, add online payment integration as a separate commercial layer, not as a blocker to sales
  - [x] quick jump into company context
  - [x] cross-company aggregate counts for creator cards
- [ ] later add:
  - [x] billing actions
  - [x] invoice history
  - [x] seat limits
  - [x] usage overview
  - [x] creator-side analytics / MRR overview
  - [x] invoice / renewal control queue
  - [x] trial / past-due / pause visibility
  - [x] demo-request handling inside creator surface
  - [x] color-coded status visibility for creator workflow
  - [x] activation / handoff filtering by stage
  - [x] activation checklist inside demo requests and company control
  - [ ] next add company onboarding control:
    - [x] selected plan from storefront
    - [x] billing period visibility
    - [x] transition from storefront lead into company activation
    - [x] explicit creator-side owner/team closing pack after workspace creation

### 0B. Current actual next block
- [x] sync broader plan docs with the real current code state
- [x] run a hard multi-company QA pass from the current live SaaS state
- [ ] start the first real paid onboarding chain:
  - [x] creator quick-connect form is reduced to minimum launch fields
  - [x] creator can launch one company into `free month` in 2-3 minutes
  - [ ] storefront owner lead
  - [ ] selected plan
  - [x] billing period
  - [x] creator follow-up tooling is now visible directly in real onboarding queue (`follow-up / status / note`)
  - [x] company activation path
  - [x] creator paid-close queue is now narrowed with due/follow-up filters and direct `pause / handoff / follow-up` actions
  - [x] missing `company_subscriptions` can now be bootstrapped directly from creator overview/queue instead of blocking paid-close invisibly
  - [ ] invoice / transfer / payment confirmation on a real company
- [x] run a hard multi-company QA pass from the current live SaaS state
- [ ] only after that prepare the system for first real paying companies
  - [x] creator now shows a go-live / paid-onboarding view
  - [x] remove platform-admin email fallback from app code
  - [x] remove hardcoded smoke credential fallbacks
  - [x] remove legacy `VITE_N8N_WEBHOOK_URL` fallback from frontend runtime
  - [x] stop backfilling current company role into `profile` object
  - [x] stop hiding broken public intake behind direct RPC fallback in QA tooling
  - [x] fix `platform:paid-close` target selection so `demo` vs `real` does not depend on missing `is_demo`
  - [x] remove `public-flow-check` automatic first-company fallback and require explicit `VITE_PUBLIC_COMPANY_SLUG`
  - [ ] remove remaining legacy/fallback risks before broader paid onboarding

### 1. Close the final live MVP checks
- [x] manual owner-check for `Settings`
- [x] final live customer flow:
  - [x] `/request` backend flow is green after wizard
  - [x] live lead creation is green after wizard
  - [x] open lead in CRM
  - [x] resolve fresh `public_status_token`
  - [x] open `/status/:token`
  - [x] verify visible photos on a fresh lead after upload
- [x] update the main project status note after full green check
- [x] do one explicit production walkthrough after storefront polish:
  - [x] homepage
  - [x] `/features`
  - [x] `/pricing`
  - [x] `/demo`
  - [x] `/login`
  - [x] `/request`
  - [x] `/status/:token`
  - [x] `/platform`
  - [x] contacts jump
  - [x] refresh owner demo credentials for stable smoke verification of:
    - [x] `/settings`
    - [x] `/status/:token` owner-assisted smoke
- [x] smoke suite is fully green (`13/13 passed`)
- [x] platform-admin access migration applied to live Supabase
- [x] post-migration smoke suite is green again (`12/12 passed`)

### 1A. Lock the creator-panel plan before UI work
- [x] freeze the first creator-panel scope
- [x] freeze the access model:
  - [x] `platform_admin`
  - [x] separate from `company_members.role`
- [x] freeze the first tables needed for this panel
- [ ] only after that start the first UI implementation
- [x] keep creator login fully isolated from owner / manager / detailer demo logins
- [x] smoke-check creator routing and company login context

### 2. Keep one clean Russian live UI
- [x] remove white-screen bug on `Leads`
- [x] remove most broken English / mixed labels from live UI
- [x] one more quick pass on live leftovers screen by screen:
  - [x] auth
  - [x] dashboard
  - [x] leads
  - [x] clients
  - [x] settings
  - [x] `/request`
  - [x] `/status/:token`

### 2A. Premium redesign gate
- [x] close `CODEX_PACKAGE/PREMIUM_REDESIGN_GATE_2026-06-17.md`

### 3. After current SaaS hardening
- [ ] free-entry tier finalization
- [ ] no-show protection
- [ ] embedded widget for external websites
- [ ] only later:
  - [ ] branded white-label app
- [ ] keep redesign separate from live-stability fixes
- [x] collect real product visuals before redesign implementation

### 3. Lock one clean live demo version
- [x] keep one live URL as the main demo entry
- [x] ensure `/` is product showcase entry
- [x] ensure `/login` is the team login entry
- [x] ensure `/request` is public customer form
- [x] ensure `/status/:token` is customer status page
- [x] keep future deploys only on the same main live demo URL

### 4. Turn the public request form into a step-by-step wizard
- [x] step 1: service
- [x] step 2: car
- [x] step 3: preferred date / time
- [x] step 4: contact + submit
- [x] keep backend payload and existing submit flow unchanged
- [x] retest submit success on smoke path
- [x] do one manual live submit through the new wizard

### 5. Re-run full first-client demo flow after wizard
- [x] customer submits request
- [x] lead appears in CRM
- [x] manager opens lead
- [x] customer token link opens
- [x] status page still works
- [x] Telegram reminder/automation is verified again

### 6. Keep the right customer-facing direction
- [ ] do not prioritize a full client cabinet before first real sales
- [ ] keep the next customer-facing layer as a token-based `/status/:token` page
- [ ] when returning to customer access later, separate `customer-visible` and `internal` lead events
- [ ] when returning to customer photos later, separate customer-safe photos from internal attachments
- [ ] never auto-link a client account to an existing CRM client by email alone without an explicit safe flow

### 7. Client-app backend status
- [x] prepare Supabase backend layer for a future client app without breaking current CRM
- [x] add secure `client_accounts` linkage model for invite-based client auth
- [x] add client-safe RPC layer for leads, events, and attachments
- [x] add private storage bucket for customer-visible lead photos
- [x] keep this backend compatibility layer ready, but do not move product focus away from the lighter `/status/:token` experience before first sales
- [ ] if full client auth is resumed later, expose only customer-safe events and customer-safe photos in UI

## Not Doing Now

- [x] photo before/after flow is already built
- [x] client status page is already built as `/status/:token`
- [ ] do not build client cabinet yet
- [ ] do not force full client auth before the public form, CRM UX, and first sales are stable
- [ ] do not deepen analytics/reporting beyond demo-ready level
- [ ] do not expand into universal CRM features

## Immediate Checklist

### 0. Keep the plan explicit
- [ ] keep work aligned to `MASTER_EXECUTION_ROADMAP_2026-06-03.md`
- [x] create real architecture source of truth in `CODEX_PACKAGE/ARCHITECTURE.md`
- [ ] do not start AI assistant before UX, onboarding, QA, and protection layers are stronger
- [ ] treat visual system, site clarity, onboarding, and security as first-class workstreams

### 1. Finish role QA
- [x] verify `owner` navigation and access
- [x] verify `manager` navigation and access
- [x] verify `detailer` navigation and access
- [x] prepare at least one assigned lead for `detailer`
- [x] confirm `detailer` only sees assigned work
- [x] confirm `detailer` cannot create leads, change follow-up, or add manager notes
- [x] polish role labels and role explanations in UI
- [x] translate technician-facing UI copy to Romanian
- [x] prepare single-user role QA path for live project

### 2. Prepare demo users / demo data
- [x] create or confirm demo users for:
  - [x] owner
  - [x] manager
  - [x] detailer
- [x] assign at least one lead to detailer
- [x] confirm role labels display correctly in UI
- [x] confirm Romanian localization for demo services and comments
- [x] confirm demo seed still looks believable
- [x] clean smoke / rate-limit test data from live demo view
- [x] keep one believable `Public Demo Client` for public intake scenario

### 3. UX / visual system
- [x] strengthen CRM visual hierarchy
- [x] improve login screen presentation
- [x] improve public request form presentation
- [x] improve dashboard visual clarity
- [x] improve lead list and lead detail card polish
- [x] align UI with a simpler, more premium product look
- [x] make CRM easier to scan for owner and manager
- [x] make technician view feel simpler and more operational

### 4. Public-facing product layer
- [x] make public request flow feel like a product, not only a form
- [x] improve first impression of login / entry experience
- [x] define cleaner visual direction for the customer-facing side
- [x] align public layer and internal CRM into one consistent product language
- [x] rebuild the main storefront screens (`/`, `/catalog`, `/pricing`, `/blog`) onto the new Flow-based visual system
- [x] move public storefront away from the earlier generic CRM landing style
- [x] ship the exported hero/catalog/pricing/blog structure into live frontend

### 5. Build public client entry form
- [x] create separate public form page
- [x] no CRM login required
- [x] submit form into Supabase as a new lead
- [x] map source/channel into lead
- [x] keep form simple and landing-page friendly
- [x] add success state after submit
- [x] apply updated `supabase/schema.sql`
- [x] verify live route `/request`
- [x] verify `npm run public:flow`

### 6. Add first automation workflows
- [x] `new lead -> Edge Function alert`
- [x] `follow_up_at -> reminder via Cron`
- [x] `daily digest via Cron`
- [x] keep payloads simple and stable
- [x] define product-native automation contract

### 7. Cleanup and hardening
- [x] remove legacy `n8n` leftovers from UI, scripts, and docs
- [x] strengthen access control / RLS
- [x] add minimal anti-spam protection to public form
- [x] re-verify role behavior for `owner / manager / detailer`
- [x] translate live automation messages to Romanian
- [x] review site / CRM security posture screen by screen
- [x] define a small protection checklist before public rollout
- [x] create `SECURITY_AUDIT.md` for auth / RLS / IDOR audit
- [x] add server-side public request rate limiting target path
- [x] deploy and verify `public-request` Edge Function live
- [x] add server-side Zod validation on external POST endpoints we control
- [x] verify invalid payload rejection on live external POST endpoints we control

### 8. Onboarding / usage layer
- [x] create CRM user guide
- [x] create roles and access guide
- [x] create short usage instructions for owner / manager / technician
- [x] create repeatable QA checklist
- [x] create login / access instructions
- [x] explain automation behavior in simple Romanian
- [x] explain what each role is allowed to do

### 9. QA / testing discipline
- [x] create pre-demo smoke checklist
- [x] create post-change smoke checklist
- [x] create public flow retest checklist
- [x] create role retest checklist
- [x] define what must be checked before showing to a client
- [x] implement Playwright smoke suite
- [x] make smoke suite fully green
- [x] confirm login/dashboard smoke path with test account

### 10. Strengthen sales demo
- [x] prepare 1 realistic end-to-end scenario
- [x] incoming Instagram lead
- [x] manager sees lead
- [x] follow-up gets scheduled
- [x] reminder is triggered
- [x] lead moves toward booking
- [x] clean live demo data for customer-facing walkthrough

### 11. Current active move
- [x] close the very last photo-visibility check on a fresh lead
- [x] turn `/request` into a wizard
- [x] re-run smoke
- [x] re-run final live customer flow
- [x] add the first PWA shell:
  - [x] manifest
  - [x] icons
  - [x] service worker
  - [x] installable start on `/request`
- [x] freeze the MVP checkpoint

### 12. After MVP freeze
- [ ] capture final marketing screenshots from the real product
- [ ] tighten the demo story for owner / manager / master / customer
- [x] prepare SaaS foundation checklist for `companies`, `company_members`, and `company_id`
- [ ] make `business_type` configurable at company level
- [ ] keep auto-service positioning broad, while sales stay `detailing first`
- [ ] do the second storefront pass on top of the new Flow-based layer:
  - [x] tighten spacing and content density screen by screen
  - [x] add the PWA install section in the exported two-column layout
  - [x] switch catalog cards to real public company pages via `/catalog/:slug`
  - [x] bring public company page `/s/:slug` into the same visual language
  - [x] keep `/s/:slug` alive while adding `/catalog/:slug` as the main catalog detail route
  - [x] unify footer and add one floating scroll-to-top button across public pages
  - [ ] manually QA every real company card and public center page one by one
  - [ ] only after that move to creator / owner / manager / master cabinet redesign

## Recommended Working Order

1. freeze the MVP checkpoint
2. verify install flow on phone
3. polish standalone mobile shell if needed
4. only then decide whether a separate React Native app is still needed
5. keep deeper mobile work customer-facing first

## Notes

- Keep the product narrow
- Do not turn this into a large universal CRM
- Preserve current architecture
- Competitor pattern confirms that the next useful customer step is an app-like booking wizard plus token status page, not a heavy customer portal
- If a customer app is built later, `lead_events` and `attachments` must have customer-visible filtering from day one
- Moldova-ready customer auth should stay lightweight first; email magic link is acceptable for MVP, full auth expansion later
- Do not use Supabase secret key on frontend
- Optimize for sellable MVP value, not feature count
- Move away from `n8n-first`
- Use `Supabase + Edge Functions + Cron` as the main architecture
- Treat UI clarity, site polish, onboarding, and safety as core product work

## Latest Public Frontend Hardening - 2026-06-29

- [x] add unique blog gradients and inline SVG cover icons for all 9 articles
- [x] make pricing cards selectable with visible active state
- [x] make monthly / yearly billing toggle switch real values
- [x] show `Выбрано ✓` on selected pricing CTA
- [x] improve center card fallbacks with type-based gradients + car silhouette + initials badge
- [x] unify public card hover, shadow and image sizing
- [x] rebuild and redeploy updated public marketing layer to live

## Next Public Checks

- [ ] visually verify `/blog` in browser after cache refresh
- [ ] visually verify `/pricing` card selection and yearly switch in browser
- [ ] visually verify home + `/catalog` center-card fallbacks on cards without storage photos
- [ ] after public verification, move to next big block: cabinet redesign (`creator / owner / manager / master`)

## Latest Mobile Public Cleanup - 2026-06-30

- [x] changed public language switcher logic to show the target language instead of the current one:
  - [x] RU public state now shows `RO`
  - [x] RO public state now shows `RU`
  - [x] same logic applied in desktop navbar and mobile burger menu
- [x] unified mobile hero crop source for `/catalog`, `/pricing`, and `/blog`
- [x] forced one shared mobile `background-position: center center` for the reusable public hero component
- [x] rebuilt and redeployed the mobile hero / language switcher fixes to live

## Latest Real Company Page Verification - 2026-06-29

- [x] re-run build after public-company routing fixes
- [x] verify `/catalog` renders all live active public cards from `companies`
- [x] open every real `/catalog/:slug` page in browser automation
- [x] fix demo-alias collision so real slugs win over marketing fallback:
  - [x] `detail-brothers`
  - [x] `fast-lane-wash`
- [x] verify booking CTA now preserves the real company slug:
  - [x] `/request?company_slug=detail-brothers`
  - [x] `/request?company_slug=fast-lane-wash`
- [x] remove anon public `attachments` fetch from company-page load to stop repeated `401` console noise
- [ ] manual content cleanup company by company:
  - [x] replace the main weak metadata fallbacks where location/city copy was still synthetic
  - [x] exclude the internal demo center from the public catalog layer
  - [x] hide obviously internal service names from public catalog cards and company pages
  - [ ] decide what real public gallery strategy should replace the removed direct `attachments` read

## Latest Catalog Content Cleanup - 2026-06-30

- [x] add stronger storefront metadata for live real companies by slug
- [x] give `North Bay Detailing Live` a stronger public location layer instead of generic `Молдова`
- [x] keep `Кишинёв`-first ordering while preserving the rest of the grouped city catalog
- [x] keep build green after public-company cleanup
- [ ] do one visual pass over each real `/catalog/:slug` page after cache refresh
- [x] continue with the next major block: `/platform` final visual polish and creator restructuring

## Latest Platform Creator Cleanup - 2026-06-30

- [x] keep `/platform` on exactly 3 main tabs:
  - [x] `Сегодня`
  - [x] `Компании`
  - [x] `Лиды и продажи`
- [x] replace the old creator helper flow with a compact operational shell:
  - [x] short creator header
  - [x] attention counters strip
  - [x] one clean tab row
- [x] simplify `Сегодня` to the real founder morning view:
  - [x] 4 KPI money cards
  - [x] 3 action cards
  - [x] 1 compact cross-company table
- [x] add explicit billing chip states for the compact company table:
  - [x] `active`
  - [x] `manual`
  - [x] `trial`
  - [x] `paused`
  - [x] `past_due`
- [x] switch live creator CTA buttons inside the active `/platform` flow from old green-primary usage to the blue public/dashboard accent where needed
- [x] regroup long company action rows in `Компании` into 3 clear sections:
  - [x] `Запуск`
  - [x] `Биллинг`
  - [x] `Доступ`
- [x] isolate the old duplicate creator render branch so only the simplified `/platform` UI stays in the live path
- [x] keep `npm run build` green after `/platform` restructuring
- [ ] visual QA `/platform` in browser under creator login
- [ ] next redesign block after creator: `/login`
- [ ] after `/login`: `/dashboard` + manager/master visual alignment
