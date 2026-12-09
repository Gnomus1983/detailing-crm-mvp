# Detailing CRM MVP - Status And Next Plan

## Very Short Version

We are no longer at the stage of "building a CRM from zero".

We are at the stage of:
- bringing one understandable live path to the first real paying client

That path is:
- company page -> request -> CRM -> assign master -> photo -> client status -> payment -> delivered -> review -> repeat visit

## Where We Are Now

Current project stage:
- sellable web MVP + storefront + partial SaaS foundation

Current practical focus:
- freeze the current product surface and do one full manual QA pass on a real iPhone
- only after that clean remaining demo / QA tails in live data
- then verify that onboarding of the next company after `North Bay` can pass end-to-end without manual DB edits
- leave `/platform` and `/mobile` visual unification for the last stage, not now

Current onboarding checkpoint:
- one non-demo owner lead is already created in creator flow
- that lead is already moved through `manual billing -> invoice sent -> paid confirmed`
- company, trial, owner access, and service pack are already present
- current remaining blocker is no longer company creation or starter team access
- first real payment is already confirmed
- current remaining blocker is now no longer billing, but operational verification on real surfaces, demo-tail cleanup, and proving repeatable onboarding for the next company

Current public client-app checkpoint:
- public `/request` and `/status/:token` now open inside one coherent mobile-style client shell
- client-facing surface is no longer just a raw public form; it now has stable `Home / Booking / Status / Profile` structure
- the public request route was re-verified live after the redesign and still creates a real lead successfully

We are not currently focused on:
- another storefront redesign
- another broad product branch
- turning the project into a pure marketplace
- full self-serve payments before first live clients
- visual cleanup waves before the real-device QA and next-company onboarding proof

## Current Working Order - 2026-07-06

1. Manual real-iPhone QA by the operator:
   - `/login`
   - `/mobile`
   - `/mobile/booking`
   - `/mobile/status`
   - `/mobile/master`
   - `/mobile/photos`
   - PWA install from Safari
2. After operator feedback:
   - clean remaining demo / QA tails in live production data
3. Then:
   - verify next-company onboarding end-to-end without manual DB edits
4. Only after that:
   - return to `/platform` and `/mobile` visual unification

## Manual iPhone QA Data Set - 2026-07-06

Use this exact live data for the current manual pass:
- real company: `North Bay Detailing Live`
- public mobile booking should expose all `10` active services
- real client scenario to check:
  - client: `юрий`
  - car: `Mazda x6`
- master scenario to check:
  - master account: `master.northbay@detailcrm.app`
  - lead must already be assigned so it appears in `/mobile/master`
- install scenario:
  - open `/mobile` in Safari
  - use `Add to Home Screen`
  - app should open back into the mobile shell, not the old public request page

## Live Verification Snapshot - 2026-06-25

Verified on live project and live data:
- public company page `/s/detail-crm-demo` opens reliably
- public request flow creates a real lead
- CRM receives the lead
- assigned master is visible on client `/status/:token`
- before / after customer-visible photos are returned by `get_public_lead_status(...)`
- client status page payload reflects status progression through the live lead
- payment path reached `partial` and then `paid`
- delivered state is live
- public review save works after `delivered`
- saved review is returned by `get_public_lead_status(...)`
- saved review is available for public company page rendering
- repeat visit follow-up was saved on the live lead

Current proven live path:
- company page -> request -> CRM -> assign master -> photo -> client status -> payment -> delivered -> review -> repeat visit

## Real Onboarding Snapshot - 2026-06-25

Verified on creator/platform flow:
- `platform:qa` and `platform:qa:strict` are green for existing real company path
- one manual non-demo owner lead was created in creator queue:
  - company: `North Bay Detailing Live`
  - request id: `83ddc0eb-1bfd-4738-aacf-550c3df88788`
- creator onboarding moved that lead into a real company:
  - company id: `b10b05d9-222a-4ee0-8e39-149d7d3cb0fb`
  - slug: `north-bay-detailing-live-888743`
- company is connected back to the owner lead
- trial subscription exists
- owner access exists
- service pack exists
- `platform:real-onboarding` now shows this lead in `Launch prep`

Current remaining onboarding blockers:
- move trial into paid close when commercial step starts

## Creator / Platform Hardening Snapshot - 2026-06-26

Verified and fixed after the first onboarding checkpoint:
- creator/platform runtime crash from `activation.commerce` access is fixed
- `Creator -> Демо-заявки` no longer crashes on missing `formatGoLiveReadiness`
- creator companies screen no longer keeps `Detail CRM Demo Center` as an oversized static block
- a fast company switcher was added so creator can move between companies without long scroll friction
- company cards are now easier to select directly from the list
- updated creator/platform UX was redeployed to the live site

## Real Paid-Close Snapshot - 2026-06-26

Verified on live onboarding:
- `platform:real-onboarding` initially showed `North Bay Detailing Live` in `Manual billing`
- `commercial_stage` was `Not started`
- targeted `platform:paid-close` was run for slug `north-bay-detailing-live-888743`
- billing moved from `trial` to `manual`
- follow-up verification moved the company into `Ready / paid`
- current `commercial_stage` is now `Manual prepared`

Then advanced one more live commercial step:
- `starter` first paid price was set to `29 EUR`
- owner payment payload was recorded with `bank_transfer`
- payment due date was set to `2026-06-29 18:00` local time
- owner payment note was recorded in subscription event payload
- live `invoice_sent` event was added
- follow-up verification now shows `commercial_stage: Invoice sent`

What remains after this step:
- leave the company stable as the first real paid onboarding checkpoint

## First Paid Confirmation Snapshot - 2026-06-27

Verified on live onboarding:
- first payment was confirmed for `North Bay Detailing Live`
- company remained `active`
- subscription billing moved from `manual` to `active`
- live `payment_confirmed` subscription event was recorded
- current paid price remains `29 EUR`
- follow-up verification through `platform:real-onboarding` now shows:
  - `queue: Ready / paid`
  - `commercial_stage: Paid confirmed`
  - `needs_action: 0`

This means the first real onboarding is no longer blocked by billing confirmation.
The next work is operational hardening after the first paid checkpoint, not another onboarding redesign.

## Post-Payment Verification Snapshot - 2026-06-27

Verified immediately after the paid switch:
- `platform:qa` is green
- `platform:qa:strict` is green
- `North Bay Detailing Live` stays `active`
- company subscription stays on:
  - plan: `starter`
  - billing: `active`
  - price: `29 EUR`
- owner access still exists
- service pack is still attached and active after the paid switch

Observed cleanup items after the first paid checkpoint:
- duplicate active services were found in the company pack
- duplicate commercial close events were found in subscription history

So the next practical block is not "can we close the first payment?" anymore.
The next practical block is "clean post-paid operational data and remove demo / duplication tails from the first real company."

## Post-Paid Cleanup Snapshot - 2026-06-27

Completed on live production data:
- duplicate active services were removed from `North Bay Detailing Live`
- the company now has one clean active service pack with `10` active services
- redundant commercial history rows were removed so the billing sequence is now:
  - `created`
  - `manual_prepared`
  - `invoice_sent`
  - `payment_confirmed`
- `North Bay Detailing Live` remains:
  - `status: active`
  - `plan_code: starter`
  - `billing_status: active`
  - `price_monthly: 29 EUR`
- `platform:qa:strict` stayed green after cleanup

Preventive hardening added in code:
- service-pack seeding now reads fresh DB services before inserting, so repeated package actions do not clone the same pack again
- creator paid actions now stop duplicate `manual_prepared / invoice_sent / payment_confirmed` writes when the commercial stage is already closed
- these guard fixes were redeployed to the live site

This means the first real paid company is now in a much cleaner state for manual verification.
The next work can move up one level: manual whole-company verification and then broader product cleanup, not this same paid-close tail again.

## Client App Hardening Snapshot - 2026-06-27

Verified on live client-facing flow:
- public `/request` was rebuilt into a dark navy mobile web-app shell closer to the intended client product
- the client shell now has 4 persistent tabs:
  - `Home`
  - `Booking`
  - `Status`
  - `Profile`
- `Home` now carries the storefront role: hero CTA, showcase image, service preview cards
- `Booking` now carries the request role: 4-step pills, stronger selected states, compact summary strip
- `Status` now carries the trust role: clearer timeline, photos, progress and review block
- `Profile` now carries the self-service role: request summary, quick actions and client-safe labels
- bare `/request` no longer dies on an unconfigured company state; a default demo-company fallback now opens a usable client surface
- low-contrast text issues on dark service cards were fixed
- live public request creation was re-checked after the redesign and still succeeds through:
  - `https://vivid-kettle-zdyw.here.now/request`
- latest verified live result after the redesign:
  - lead created
  - client created
  - status token created
  - `alert_status: sent`

Observed operational blocker during this pass:
- creator-side auth signup hit Supabase email rate limiting while trying to auto-create extra starter accounts
- because of that, owner was created, but manager/master auto-creation did not finish in the same pass

Applied product fix after that finding:
- owner-first `free_month` onboarding is now treated as a valid first launch mode
- creator flow no longer treats missing `manager/master` as a blocking condition for that first owner-first launch
- readiness now moves such companies into commercial close instead of keeping them stuck in launch prep

## Public i18n Snapshot - 2026-06-29

Completed on the public storefront layer:
- full public `ru / ro` language switching is now wired through `i18next`
- selected language is detected from browser / query param and persisted in `localStorage`
- public header and login now expose a visible language switcher
- public pages now switch live between Russian and Romanian for:
  - home
  - catalog
  - pricing
  - blog
  - blog article page
  - shared footer
- public CTA links now preserve the selected language instead of dropping users back to default Russian
- SEO language layer was added:
  - `html lang`
  - canonical per page

## Internal UI Alignment Snapshot - 2026-06-30

Completed on the internal cabin layer without touching Supabase / RLS architecture:
- `/platform` was already restructured into the creator-first surface with 3 practical views:
  - `Сегодня`
  - `Компании`
  - `Лиды и продажи`
- `/login` is now aligned with the same blue / white public palette:
  - blue primary CTA
  - same hero photo as the public site
  - lighter shell and cleaned right-side media treatment
- `/dashboard` owner view is no longer just metrics + finance:
  - added visible `Моя команда`
  - owner now sees manager cards and detailer workload cards from already loaded `teamProfiles + leads`
  - no new queries were added
- `/dashboard` manager view now includes `Загрузка мастеров`
  - grouped from existing company-scoped leads by `assigned_to`
  - no new queries were added
- `/dashboard` detailer view was rebuilt into larger mobile-friendlier job cards
  - today queue is now easier to use from the phone in the box
  - active lead cards are clearer and larger
- shared owner/manager/detailer visuals were brought closer to the current public blue-white design language
- local `npm run build` is green after the `/login + /dashboard` internal UI pass

Current internal product state:
- data isolation / role architecture was left untouched
- this step changed only JSX / Tailwind / global visual CSS
- next internal work is no longer "invent new structure", but:
  - visually finish any remaining old green / dark pockets in other internal screens
  - then do targeted manual live verification per role on the deployed build
  - `hreflang` alternates for `ru` and `ro`
- build passes after the i18n rollout
- updated public version is already redeployed to:
  - `https://vivid-kettle-zdyw.here.now/`

This means the public sales / SEO layer is no longer Russian-only.
The next language work, if needed later, is internal cabinet translation — not the public storefront.

## Public Storefront / SEO Snapshot - 2026-06-29

Completed on the public marketing layer:
- public storefront pages were moved onto the new `Flow` visual structure without touching CRM / auth / role logic
- `/catalog`, `/pricing` and `/blog` now share one hero pattern with the detailing photo background and reusable overlay component
- public catalog cards were restored after the redesign regressions and now render live company data again
- `/blog` is now filled with 9 real articles, category filters and non-empty featured / grid states
- `/pricing` now has working plan selection and monthly / yearly switching logic
- shared public SEO build-time generation is in place:
  - prerendered meta tags
  - canonical
  - `hreflang`
  - Open Graph
  - Twitter cards
  - `robots.txt`
  - `sitemap.xml`
- catalog ordering was tightened so `Кишинёв` appears first before the remaining cities

This means the public storefront is no longer in temporary redesign state.
It is now in a usable sellable shape and the next work should shift back to operational consistency, not more surface-only redesign.

## Mobile Public Layout Snapshot - 2026-06-29

Completed on the public mobile layer:
- the broken two-column signup section `Запустите свой центр` was fixed and now stacks correctly into one column on phones
- the PWA block now stacks correctly as `text -> phone` on small screens
- the owner showcase block now stacks correctly as `copy -> dashboard`
- horizontal overflow that made the whole site look squeezed inside mobile Safari was removed
- public container widths now use the full browser width correctly on phones
- the latest mobile storefront fixes were rebuilt and redeployed live

This means the current remaining public work is no longer mobile emergency repair.

## Creator Palette Alignment Snapshot - 2026-06-30

Completed on the creator/public consistency layer:
- `/platform` was brought much closer to the same blue-white palette already used on the public site
- old green-heavy selected / active creator states were replaced with the same blue accent logic used in catalog and pricing
- creator company switcher chips, company rows, preview surfaces and neutral action surfaces now sit on white / light-slate cards instead of the earlier mint-tinted layer
- green was kept only where it still carries semantic success meaning, not as the default creator accent
- build passes after the palette pass
- updated creator styling was redeployed live

This means the next creator work is no longer "make it feel like one product visually" at the palette level.
The next real creator work can move into:
- company-by-company public catalog cleanup
- or the deeper `/platform` structural cleanup from the separate creator-panel brief

## Final Cleanup Verification Snapshot - 2026-06-29

Completed on the live operational layer:
- `npm run build` passes clean
- `npm run test:smoke` passes with `19 / 19`
- `npm run platform:qa` is green
- `npm run platform:qa:strict` is green
- explicit public flow verification with `VITE_PUBLIC_COMPANY_SLUG=detail-crm-demo npm run public:flow` is green at the edge layer
- the leftover QA demo request `Structured Auto Service QA` was archived instead of left in the active creator queue
- current creator queue now effectively contains:
  - one archived QA request
  - one real connected owner request for `North Bay Detailing Live`
- no demoish client rows were found in live `clients`
- no demoish lead rows were found in live `leads`

This closes the old "verify clean CRM after demo cleanup" tail.
The next work should move forward from cleanup into the next commercial / operational block, not back into demo hygiene again.
The next correct block is system verification across the real role surfaces.

## Operational QA Realignment Snapshot - 2026-06-29

Completed after the storefront wave:
- `npm run test:smoke` is green after the latest public/storefront changes
- creator routing is still confirmed to land on `/platform`
- owner routing is still confirmed to land inside the company dashboard surface
- manager routing and manager restrictions are still confirmed by smoke
- dedicated `MASTER_TEST_*` credentials are now wired for the real `detailer` user
- master/detailer routing is now also confirmed by smoke
- owner CRM lead card is now smoke-verified against the client `/status/:token` surface
- manager CRM lead card is now smoke-verified against the client `/status/:token` surface
- master/detailer CRM lead card is now smoke-verified against the client `/status/:token` surface
- smoke was re-aligned for public i18n routes so `/leads?lang=ru` no longer creates false failures

Important regression found and fixed:
- public catalog seed companies were being counted by `platform:qa` as if they were broken onboarding companies
- because of that, `platform:qa:strict` turned red even though the real operational companies were healthy
- the QA report now separates:
  - `catalog_only_companies`
  - real operational companies

After this fix:
- `npm run platform:qa` is green
- `npm run platform:qa:strict` is green
- build still passes

This means the project is again aligned around the real operational truth, not mixed with storefront seeding noise.

## Public Company / Repeat Visit UX Closure - 2026-06-29

Completed on the remaining customer-facing path tails:
- public company page now loads customer-visible gallery/proof photos from live request attachments when they exist
- public company hero now shows the active company state more explicitly, not only the name and niche
- public company page now has a compact summary layer for services, prices and trust signals
- when there are no public attachments yet, the company page now falls back to a clean proof/trust block instead of an empty gap
- lead detail card now shows an explicit repeat-visit CRM reminder summary right under the quick `30 / 60 / 90 days` buttons
- follow-up wording now makes it obvious whether the reminder is overdue, today, tomorrow or later
- build passes after these last `/s/:slug` and repeat-visit UX closures

This means the old "remaining `/s/:slug` tails" and "repeat-visit reminder visibility tails" are no longer the active blocker.
The next work should move above this layer again.

## Status Wording Consistency Pass - 2026-06-29

Completed on the CRM status layer:
- detailed stage options now derive their wording from the same business-type-aware status formatter
- status-change timeline events now persist the same visible labels that users see in badges and controls
- status save messages now use the same wording instead of the old generic fallback layer
- build passes after the status wording cleanup

This means the old cross-surface wording mismatch is no longer an active tail.

## What Is Already Done

- CRM core works
- public `/request` works
- client `/status/:token` works
- role-aware CRM behavior works
- storefront already exists and sells the product direction
- creator/platform surface already exists
- multi-company foundation already started
- manual billing base already exists
- photo / status / master / partial payment path already advanced materially
- demo cleanup already done without deleting the main system logins

## Current Working Order

### 1. Clean System Check

- [x] verify creator / owner / manager / master access
- [x] verify clean CRM after demo cleanup
- [x] verify no old demo requests block the current flow

### 2. One Fresh Request From Zero

- [x] create one fresh request
- [x] verify CRM card appears
- [x] verify status token appears
- [x] verify client status link opens

### 3. One Full Request Path

- [x] new
- [x] accepted
- [x] inspection / agreement
- [x] scheduled / waiting client
- [x] in work
- [x] ready for pickup
- [x] delivered

### 4. Data Consistency Across Surfaces

- [x] owner
- [x] manager
- [x] master
- [x] client status page

Must match on:
- [x] status
- [x] master
- [x] service
- [x] amount
- [x] payment
- [x] photos
- [x] selected CRM request persists after refresh inside the same company scope
- [x] status wording is aligned through one shared visible label layer

### 5. Public Company Page

- [x] `/s/:slug` must open reliably
- [x] company info must come from company data
- [x] services must be visible
- [x] CTA to request must work
- [x] page must be usable as a real sales/demo asset

### 6. Review And Repeat Loop

- [x] review only after completed / delivered work
- [x] review saved from client side
- [x] review shown on public company page
- [x] repeat visit saved through follow-up logic

### 7. Full Demo / Sales Scenario

- [x] company page
- [x] request
- [x] CRM
- [x] assign master
- [x] photo
- [x] client status
- [x] payment
- [x] delivered
- [x] review

### 8. First Real Paid Onboarding

- [x] create real owner lead
- [x] convert into company
- [x] allow owner-first free-month launch without blocking on manager/master
- [x] send manual billing
- [x] confirm payment
- [x] leave company active with team/services/access ready

### 9. Payment Layer After First Paid Clients

- [ ] keep manual billing now

## Immediate Next Block

The next correct practical block after the storefront / mobile wave is:
- keep the role-by-role verification block closed and stable
- keep the public company + repeat-visit UX closure stable after the latest fixes
- then move into the next operational consistency tails, not another public-page redesign

Only after that:
- [ ] after first live paid onboardings choose local Moldova acquiring path
- [ ] only then expand online payment strategy

## What Is Deliberately Postponed

- free-forever tier
- no-show protection
- embedded widget
- branded / white-label app
- broad marketplace growth layer
- another major visual redesign wave

## 1. Product Direction

We are building not a large universal CRM, but a focused, sellable mini CRM for local service businesses, starting with auto detailing.

Core positioning:
- mini CRM
- lead dispatcher
- booking + follow-up + reminders system
- detailing lead automation system
- specialized operating stack for detailing / wash / tire / STO, not a generic booking supermarket

Core stack:
- React + Vite
- Supabase
- Supabase Edge Functions
- Supabase Cron
- optional n8n only if needed later
- later: Vercel deployment
- later: mobile app on top of stable web product

Business goal:
- help small businesses stop losing leads
- centralize incoming requests
- manage follow-ups
- automate reminders and alerts
- later sell this as a paid subscription product
- win locally through specialization, onboarding, language, and Telegram-native operations

Product shape:
- internal CRM for owner / manager / later detailer
- separate public client entry form
- automation layer through Supabase-native backend logic
- storefront + catalog + CRM-by-subscription, not just a generic CRM landing

Local advantage vs horizontal tools:
- live onboarding instead of cold self-serve only
- Romanian + Russian operator experience
- understanding of Moldova market context
- Telegram-native flow from day one
- before/after photos as a strong niche feature
- niche-specific flow for auto services instead of one generic "auto repair" form
- customer status page by link as a trust layer for owners and clients
- guided setup and team training as part of the sale, not as an afterthought

Competitive analysis conclusion now locked into the plan:
- Stilio proves the value of local visibility, public profiles, portfolio, and trust-building reviews
- CARBOOK proves the value of auto-specific transparency, work stages, approval, and vehicle history
- EasyWeek proves the value of simple booking with low friction across many channels
- Detail CRM should stay simpler than CARBOOK, more auto-specific than EasyWeek, and operationally deeper than Stilio for auto orders

Current product formula:
- for the customer: `find -> book -> trust`
- for the service: `receive -> execute -> return`

Current execution rule:
- show and sell one real order path, not a tour of all CRM menus
- the demo path is: public page -> phone request -> CRM card -> master assignment -> before photo -> in-work status -> client status link -> after photo -> close -> review / repeat reminder
- the immediate product work is to make this path clean for the first real company before adding broader marketplace features
- current implementation order changed on 2026-06-22: first finish the generated public company page and review / repeat-visit loop, then return to the first real paid onboarding check

This is a narrow MVP for detailing first, with later adaptation possible for:
- cleaning
- STO / repair
- tire service
- mobile service businesses
- other local service operations

## 2. Current Project State

Project path:
- `C:\Users\Iura\Documents\CRM detaling\detailing-crm-mvp-main`

Important source files:
- `PROJECT_HANDOFF.md`
- `README.md`
- `CODEX_PACKAGE/ARCHITECTURE.md`
- `src/App.jsx`
- `src/styles.css`
- `src/crm.js`
- `supabase/schema.sql`
- `supabase/seed.sql`
- `scripts/demo-flow.mjs`

Current stage:
- internal CRM MVP is already working
- public request flow is already live
- token-based customer status page is already live
- photos for customer status are already live
- role-aware visibility is already implemented and verified
- storefront / sales vitrine is already live
- product is now at the checkpoint: sellable web MVP + storefront + SaaS foundation is already partially live
- creator/platform hardening block is now materially further closed:
  - final creator/profile RLS cleanup is applied live
  - company-team profile reads are restored live
  - owner / manager assignee dropdown now resolves real master names again
- next layer is no longer "another CRM screen", but the separate creator / platform-admin surface for subscriptions, activations, and many companies
- next product-layer additions after current SaaS hardening are:
  - free-entry packaging finalization
  - no-show protection
  - embedded booking widget for external sites
  - later white-label / branded app as an upper tier
- payment approach for the current phase is now fixed:
  - first paid clients can be onboarded through manual billing
  - local Moldova online acquiring is the next payment layer
  - full self-serve online subscription checkout is not a blocker for first sales
  - creator handoff now auto-covers starter access roles from owner lead instead of leaving manager/master as a separate manual tail right after company creation
- storefront and CRM copy are now being shifted from generic CRM language toward a stronger vertical auto-service offer

## 3. What Was Already Done

### Base MVP
- Supabase project is connected
- schema and seed were already applied
- auth / login works
- Dashboard works
- Leads works
- Clients works
- Services works
- Settings works
- data is read from Supabase

### Leads MVP Improvements
- New lead form added
- create / reuse client flow added
- lead creation writes to `lead_events`
- timeline / notes added in lead card
- manual note creation added
- `follow_up_at` field and UI added
- lead detail card expanded
- loading / empty / error states improved
- save feedback improved
- submit/actions disabled while saving
- cleaner labels and small UX polish added

### Legacy Webhook Compatibility
- legacy `VITE_N8N_WEBHOOK_URL` frontend compatibility was removed from runtime
- `lead_created` webhook event exists
- `follow_up_updated` webhook event exists
- Settings page shows automation webhook status

### Architecture Shift
- project direction was updated away from `n8n-first`
- new target architecture is:
  - Supabase
  - Edge Functions
  - Cron
- `n8n` is now optional, not the core product layer

### Supabase-Native Automation Live Status
- duplicate `clients.phone` data was cleaned in the live project
- latest schema was applied to the live Supabase project
- public intake flow was verified live
- Edge Functions were deployed live:
  - `lead-alert`
  - `follow-up-reminder`
  - `daily-digest`
- all three passed live invocation after secrets were configured
- Telegram alerts and digest were confirmed working

### Hardening Progress
- live RLS was tightened for `clients`, `services`, `leads`, `lead_events`, `attachments`, and `automation_runs`
- public intake now has a minimal anti-spam layer
- public intake was re-verified live after hardening
- deployed automation was re-verified live after hardening
- full smoke suite now passes (`8 passed, 1 skipped`)
- Romanian localization was pushed further across:
  - CRM UI
  - Telegram automation templates
  - live demo data
  - role copy for `owner / manager / detailer`

### Demo Preparation
- demo-like seed data improved
- believable lead timeline entries added
- automated live demo script added: `npm run demo:flow`
- full live flow was successfully verified on real Supabase session:
  - create lead
  - create/reuse client
  - change status
  - add note
  - set follow-up
  - verify `lead_events`
  - verify webhook events
- live demo data was cleaned from smoke / rate-limit pollution
- one clean `Public Demo Client` scenario was preserved
- topbar identity was cleaned so demo no longer shows test-only naming
- white-screen bug on `Leads` detail open was fixed live
- Google login redirect was corrected through Supabase Auth URL configuration

### Role Layer
- role-aware visibility started
- frontend now moves toward:
  - `owner`
  - `manager`
  - `detailer`
- live role QA was completed

## 4. Important Recovery Note

During role work, `src/App.jsx` became technically corrupted at the byte level and had to be reconstructed.

What was done:
- `App.jsx` was restored
- role-aware visibility was rebuilt into the restored file
- build was verified again successfully

Current status after recovery:
- project builds successfully
- `npm run build` passes

## 5. Current Functional Status

### Done
- internal CRM MVP works
- demo-ready leads flow works
- timeline / notes / follow-up work
- webhook wiring works
- demo flow was verified
- frontend role layer has been added
- public intake works live
- Supabase-native automation works live

### In Progress
- legacy `n8n` leftovers were reduced to compatibility-only references
- access control can still be strengthened further for future SaaS-grade isolation
- product is now in UI-polished, QA-closed, demo-ready state
- multi-tenant database foundation has been drafted in migrations
- next active engineering step is company-aware SaaS foundation, not a redesign of the current MVP
- production database foundation is already applied at the base level (`companies`, `company_members`, `company_id`)
- company-aware `public-request` and `lead-alert` are deployed live
- per-company client phone uniqueness is already applied in production
- first company-scoped core RLS layer is already applied in production
- frontend now derives the current role from company membership when available
- frontend main CRM loader is now scoped by `activeCompanyId`
- top bar now has the first visible company context / selector layer
- frontend helper writes now require explicit company context instead of silently falling back to global behavior
- public flow verification scripts now resolve services inside the active company, not across the whole project
- local `supabase/schema.sql` has now been synced to the company-aware SaaS foundation so new environments do not lag behind the live migrations
- smoke suite is green after the SaaS-foundation apply (`9/9 passed`)
- live public flow is green after the SaaS-foundation apply
- helper grants were tightened for non-essential `anon` exposure
- some `authenticated` helper grants were intentionally kept because current company-scoped RLS depends on them
- next hardening step is refactoring policy-helper exposure more deeply only if we want stricter SaaS isolation later
- Supabase CLI auth on this machine is restored
- remote migration history was reconciled with local files
- duplicate legacy version `20260610` was repaired in remote history
- `supabase db push --linked --include-all --dry-run` now returns `Remote database is up to date`
- the next SaaS planning surface is now explicitly split into:
  - client companies using the CRM
  - creator / platform-admin controlling activations and subscriptions
- creator / platform-admin surface is already live beyond a basic foundation:
  - cross-company overview
  - companies list
  - subscription and billing states
  - trial / renewal / past-due visibility
  - usage overview
  - MRR / revenue-at-risk visibility
  - invoice queue
  - seat-limit visibility
  - quick creator actions
  - demo-request handling
- creator surface now also has a clearer operator control layer:
  - autopilot companies
  - billing-control queue
  - onboarding queue
  - ready-to-bill queue
  - QA / hardening queue
- creator can now create a paused company + starter trial directly from a storefront demo-request and continue the handoff in `/platform`
- creator can now seed niche service presets for that company directly from `/platform`
- creator quick-connect for the first live owner is now materially compressed:
  - first step keeps only company / owner / phone / owner email / niche / plan
  - `free month` is the default launch mode instead of one more operator field
  - after company creation creator lands back in paid-close context with plan, owner contact, next step, trial visibility, and auto-created owner login when email is present
  - `free month` quick launch now also делает компанию `active` и переводит лид сразу в `connected`, чтобы не тратить ещё один ручной шаг на базовую активацию
- storefront demo-request now keeps selected package, billing period, role, team size, and location count as structured handoff data for creator operations
- live verification now checks not only public client intake but also structured owner onboarding intake via `demo-request`
- multi-company creator readiness can now be checked with a repeatable CLI pass instead of only manual inspection inside `/platform`
- creator QA automation now also groups go-live blockers by type and supports a strict pre-payment mode
- creator UI and `platform:qa` now use one shared readiness logic, so the operator sees the same blockers in UI and CLI
- paid readiness is now separated from `risk clean`, which removes the old ambiguity where strict QA could be green while `ready_for_paid` was still zero
- creator launch control now shows not only billing state but also who exactly the launch is waiting on:
  - handoff
  - owner
  - team
  - services
  - billing
  - ready
- linked company cards now provide a creator-side onboarding pack with quick links for owner/team closing
- owner / manager assignment flow now reads real detailer names instead of degrading to role-only labels

## 6. Immediate Next Block

The next actual execution block is no longer creator visibility or creator RLS.

The next block is:
- compress creator onboarding into a fast operator preset for first connections
- keep only the minimum creator fields needed to launch a company fast
- support one-click `free month` launch with owner + trial + starter services
- close the first real paid-onboarding path from `/platform`
- make `almost_ready -> ready_for_paid` more operator-clear
- then run one final strict multi-company QA pass
- then move into first real company onboarding / payment collection readiness
- linked company cards can now also create starter access for `owner / manager / master` directly from `/platform`, so launch closing no longer stops at company creation alone
- linked company cards now also support launch bundles for `active + billing + service pack + handoff close`, so creator can move a company much faster through first paid onboarding
- creator can now also close `launch + starter access` in one pass without duplicating already existing owner / manager / master roles
- paid-readiness now separates owner presence from real working-team readiness, so owner-only access no longer looks like a fully connected team
- company launch mode is now easier to operate at scale because waiting cases can be filtered directly by blocker type
- company billing and QA modes are now also easier to operate at scale because risky cases can be filtered directly by subtype
- multi-company frontend hardening improved again: company switch now clears scoped state before reload and smoke-checks that company context does not visibly leak
- multi-company frontend write paths are also stricter now because company context is resolved through a shared helper instead of being repeated ad hoc
- lead creation plus team/service mutations now use the same explicit company-scope resolution instead of leaning on broad `activeCompanyId` fallbacks
- pricing is moving toward a lower-barrier entry model with a free package and clearer annual/monthly packaging

### Not Started Yet
- multi-company onboarding flow for self-serve creation
- onboarding flow for many paying companies
- no-show protection layer
- embedded booking widget for partner sites / external landing pages
- free-forever policy decision with hard limits
- React Native / Expo app
- App Store / Play Market packaging
- branded white-label app layer for premium plans

## 5A. Platform Admin Direction

To sell this not as "one CRM for one center" but as a real shared SaaS, we need one more product surface above company CRM:

- a separate creator / platform-admin cabinet
- not mixed into owner / manager / detailer permissions
- used only by the product owner / operator

This surface now already answers at a first working level:

- which companies are active
- which companies are on trial
- which companies are paused
- which plan each company has
- who owns the company account
- when the subscription starts / ends
- how to quickly open the company context

Current remaining gap:

- creator quick-connect is still too heavy for rapid free-month launches
- first-step creator form should be reduced to only:
  - company name
  - niche
  - owner name
  - owner phone
  - owner email
  - plan
  - billing period / free month
  - team size
  - location count
- company creation should auto-generate the rest:
  - slug
  - owner login
  - trial dates
  - starter service pack
  - handoff pack
- finish the chain from storefront lead into real company activation and subscription handling
- automate more of the owner/team closing after creator already sees the right next step
- run one hard multi-company QA pass from the current live SaaS state
  - [x] creator-side QA/readiness layer added in `/platform`
  - [x] current live verification reconfirmed with `build + public flow + smoke`

Recommended technical direction:

- keep company roles inside `company_members`
- keep creator access outside company roles
- introduce a separate platform-level access model
- build the first route as `/platform`
- later move it to a dedicated admin subdomain if needed

## 6. Role Model We Are Moving Toward

### Owner
- sees everything
- full internal CRM access

### Manager
- sees leads / clients / services
- can create leads
- can change statuses
- can manage follow-up
- can add notes

### Detailer
- should only see assigned work
- should not manage the full pipeline
- in current MVP direction:
  - can view assigned leads
  - cannot create leads
  - cannot change follow-up
  - cannot add manager notes

### Client
- does not log into CRM
- later uses separate public form / status layer
- next customer-facing step should be a token-based status page, not a full cabinet

## 7. Where We Are Right Now

We are no longer at the "start building the MVP" stage.

We are now at this stage:
- internal CRM is live and usable
- public customer loop is live end to end
- storefront is live
- creator / platform-admin surface is already live as a real operator layer
- multi-company SaaS foundation is partially live
- the next real move is not another storefront pass, but:
  - sync the broader plan with the real code state
  - finish storefront lead -> plan -> activation flow
  - run a hard multi-company QA pass

In practical terms:
- the internal back-office part is already strong enough to show
- the public/customer loop is already strong enough to sell manually
- the next big value jump now comes from making the SaaS activation/control path cleaner for many companies

## 8. Strategic Direction

The product direction is:

1. Build a strong internal CRM for small service businesses
2. Add a public lead intake layer
3. Add automations and reminders inside Supabase-native backend logic
4. Build a clear public-facing site and visual product layer around it
5. Add onboarding / usage instructions
6. Add QA / testing discipline and protection work
7. Package it as a sellable system
8. Later turn it into a reusable SaaS product
9. Add a PWA-first customer shell
10. Later optionally add a mobile app

This means:
- web first
- workflow first
- automation first
- clarity first
- safety first
- token-based customer visibility before customer auth complexity
- SaaS later
- mobile later

## 9. Roadmap

| Stage | Goal | Status | Notes |
|---|---|---|---|
| 1 | Stabilize internal CRM MVP | Done | Base CRM is working |
| 2 | Add New Lead flow | Done | Create / reuse client works |
| 3 | Add timeline / notes / follow-up | Done | Lead card now has workflow history |
| 4 | Prepare initial webhook/event layer | Done | Webhook wiring exists, but is no longer the main architecture target |
| 5 | Demo polish | Done | Better UX, better demo data, live flow verified |
| 6 | Add role-aware visibility | Done | Verified through single-user live QA path |
| 7 | Build public client entry form | Done | Implemented and verified live |
| 8 | Add Supabase-native automation flows | Done | Edge Functions deployed and verified live |
| 9 | Strengthen UX / visual system | Done | CRM and public surface were redesigned and polished |
| 10 | Build public-facing site layer | Done | Request flow and login/public visual surface now feel like one product |
| 11 | Create onboarding / usage layer | Done | Instructions, roles, and usage path are documented |
| 12 | Create QA / testing discipline | Done | Manual QA plus green smoke suite are now in place |
| 13 | Keep security / protection active | Active | RLS, anti-spam, and safe operations remain a standing stream |
| 14 | Package as sellable product | Active | Demo story + offer + onboarding + visual confidence are now largely ready |
| 15 | Move toward SaaS model | Later | Multi-business structure |
| 16 | Mobile app | Later | Only after stable web CRM + stable backend automations |

## 10. Recommended Immediate Next Steps

### Step 1. Keep hardening active
- keep RLS strong
- keep anti-spam active
- maintain live automation safety
- keep safety and protection visible in the plan, not hidden in the background
- use `CODEX_PACKAGE/SECURITY_AUDIT.md` as current audit baseline
- keep `public-request` Edge Function as the active server-side throttle layer for public intake

### Step 2. Finish the SaaS operator chain
- storefront owner lead
- selected plan
- billing period
- creator follow-up queue (`follow-up / status / note`) is now in `/platform`, next is to use it on a real owner lead
- invoice / paid-close queue is now also narrowed in `/platform` with due/follow-up slices and direct `pause / handoff / follow-up` actions
- subscription bootstrap for companies without `company_subscriptions` is now also available directly from creator overview/queue
- company activation
- clean handoff into the real company context

### Step 3. Run a hard multi-company QA pass
- repeatable smoke tests now exist
- keep role verification fresh across companies
- keep company isolation verification explicit
- keep pre-deploy verification active for creator/platform changes

### Step 5. Keep customer access lightweight
- do not rush a full client cabinet before first sales
- if customer access is added next, prefer `/status/:token`
- only build full client auth after:
  - public form is simplified
  - CRM demo flow is stable
  - event/photo visibility is explicitly split into customer-safe and internal data

### Step 4. Keep architecture written down
- use `CODEX_PACKAGE/ARCHITECTURE.md` as current source of truth
- update it when core architecture changes

## 11. Suggested Execution Order

Recommended order from here:

1. Keep hardening active
2. Finish storefront lead -> activation flow
3. Run hard multi-company QA
4. Prepare first real paying-company onboarding
5. Only after that deepen product add-ons like no-show protection / widget
6. Prepare mobile app layer only after stable web + SaaS operator core

## 12. Short Plain Summary

What we are building:
- a focused CRM + automation + intake workflow product for detailing businesses

What is already true:
- the internal CRM already works
- lead workflow already works
- follow-up workflow already works
- webhook wiring already works
- demo flow already works
- public intake works live
- Telegram automations work live

What is happening now:
- the architecture is now formally documented
- QA is now formally closed
- UI polish and demo cleanup are complete
- storefront frontend has now been re-based again onto the exported Flow design direction for `/`, `/catalog`, `/pricing`, and `/blog`
- hardening remains active in parallel
- the next step is commercial readiness, storefront freeze, and first real demo conversations
- smoke suite is green again (`9/9 passed`) after aligning QA with the current storefront + `/login` routing
- public request backend check is green, while public Edge Function rate limiting remains intentionally active

What comes next:
- cleaner SaaS operator flow from storefront lead into activation
- hard multi-company QA from the current live state
- first real paying-company onboarding
- product add-ons after SaaS flow is cleaner:
  - no-show protection
  - embedded widget
  - later branded app layer

## 14. Current Checkpoint

We are currently here:

- internal CRM is working live
- public request flow is working live
- token status page is working live
- Telegram manager notifications are working live
- customer-ready Telegram linkage foundation exists
- role layer for owner / manager / detailer is already in place
- storefront / showcase now exists as a separate live sales layer

This means the project is no longer in build-from-scratch mode.

The current real stage is:

- sellable web MVP
- polished showcase + CRM + public flow
- pre-SaaS architecture preparation

Immediate practical next move:

1. freeze the current MVP state
2. keep one clean production demo path on top of the new storefront layer
3. do one more careful storefront/frontend polish pass screen by screen
4. only then return to activation/subscription flow from storefront lead into creator control
5. after that run hard multi-company QA and deepen SaaS structure for first real paying companies

## 15. Latest Storefront Frontend Redesign - 2026-06-28

What changed:

- the main public storefront screens were reworked to match the new Flow export direction:
  - `/`
  - `/catalog`
  - `/pricing`
  - `/blog`
- navigation, hero composition, catalog cards, pricing cards, blog grid, and footer were rebuilt into one cleaner visual language
- the exported `hero-car.png` asset is now used in live storefront hero
- the center-connection form remains live, but is now embedded into the newer storefront layer instead of the previous generic landing layout

What this means:

- the current active frontend move is no longer “invent a storefront”
- the current active frontend move is “polish and finish the new storefront layer carefully”
- cabinet redesign for creator / owner / manager / master is intentionally postponed until this public layer is stable

Next frontend-specific step:

1. review spacing, card density, and CTA hierarchy across the 4 public pages
2. decide where catalog cards should open `/request` directly and where they should open `/s/:slug`
3. bring `/s/:slug` into the same visual system
4. only then start cabinet redesign

## 16. Public Storefront Detail Layer Locked In - 2026-06-29

What changed:

- the public storefront now uses one shared public shell with a unified dark footer and one floating scroll-to-top button across the public pages
- `/catalog` was moved away from hardcoded-only cards and now prefers live public company data from `companies`, with service / review aggregation layered on top when available
- a new public catalog detail route `/catalog/:slug` was added without breaking the existing `/s/:slug` compatibility route
- the public company page was rebuilt into the same light Flow-style visual language:
  - hero cover
  - location / category / review badges
  - live service list with `from` pricing when available
  - contact block
  - map link
  - booking CTA
- the home page received the exported PWA-style install section in the requested left-copy / right-phone layout
- live deploy was updated again on `https://vivid-kettle-zdyw.here.now/`

What this means:

- the storefront is no longer blocked on structural frontend work for `/`, `/catalog`, `/pricing`, `/blog`, and the public center detail layer
- the active storefront work is now QA / content verification, not another blind redesign pass
- creator / owner / manager / master cabinet redesign still stays intentionally after the public layer is manually checked

Next frontend-specific step:

1. manually open and verify every real company card in `/catalog`
2. check which companies still need stronger real photos / location copy / category cleanup
3. only after this storefront QA, move to cabinet redesign

## 13. Resume Prompt For Future Codex Session

If continuing later on another computer, use this context:

"Open the project `detailing-crm-mvp-main`. Read `PROJECT_HANDOFF.md`, `PROJECT_STATUS_PLAN.md`, `NEXT_TASKS.md`, `CODEX_PACKAGE/PACKAGE_INDEX.md`, and `CODEX_PACKAGE/MASTER_EXECUTION_ROADMAP_2026-06-03.md`. This is a detailing CRM MVP built with React + Vite + Supabase. The architecture has shifted away from `n8n-first` toward `Supabase + Edge Functions + Cron`. Internal CRM works, public intake works live, automation works live, role QA has already been verified through a single-user path, and the next active priorities are: strengthen the UX / visual system, strengthen the public-facing product layer, build onboarding and usage documentation, make QA/testing discipline explicit, keep safety/hardening active, and finalize the sales demo layer. Keep the product narrow, sellable, and MVP-level. Do not turn it into a large universal CRM."

## Public Marketing Frontend Snapshot - 2026-06-29

Verified in code and redeployed live:
- blog `/blog` now uses 9 editorial cards with per-article gradient covers and inline SVG icons instead of plain placeholders
- featured blog card and grid cards now render stronger visual covers without external images
- pricing `/pricing` now supports real card selection state on click
- billing toggle now switches monthly/yearly values correctly:
  - `Free: €0`
  - `Pro: €6.25 -> €5.00 yearly`
  - `Business: €12.50 -> €10.00 yearly`
- selected pricing card now shows clear active state and `Выбрано ✓` CTA label
- public center cards on home and `/catalog` now use stronger fallback visuals when a real storage photo is missing:
  - type-based gradient
  - sedan SVG silhouette
  - center initials badge
- public card hover / shadow / image height were unified to a cleaner catalog presentation
- frontend build passed and this public layer was redeployed live

Current public-frontend next step:
- visual/browser QA on live pages and then move from marketing polish into cabinet-layer redesign (`creator / owner / manager / master`)

## Real Public Company Verification Snapshot - 2026-06-29

Verified after the storefront public-page pass:

- browser automation opened all live active public company pages from `/catalog`
- current live public directory renders `10` company cards from the real `companies` table
- the earlier demo-routing bug was fixed:
  - real slugs now resolve to their own live company first
  - marketing demo aliases are used only as fallback when no real company exists for that slug
- confirmed fixed examples:
  - `detail-brothers`
  - `fast-lane-wash`
- booking CTA on those pages now points to the real public intake route:
  - `/request?company_slug=detail-brothers`
  - `/request?company_slug=fast-lane-wash`
- public company pages no longer perform anon direct reads from `attachments`, so the repeated browser `401` noise on every center page is gone
- build passed again after the fix

Remaining honest gap:

- some real companies still rely on weak storefront metadata fallbacks for city / district copy
- example: `North Bay Detailing Live` still shows `Молдова` instead of a stronger location layer
- this is no longer a routing bug or runtime bug; it is now content / metadata cleanup company by company

Correct next move:

1. manually review each real company public card and detail page
2. strengthen city / district / category copy where fallback content is still generic
3. decide whether public proof photos should come from a safe RPC/view instead of direct `attachments`
4. only after that move to cabinet redesign

## Real Catalog Content Cleanup Snapshot - 2026-06-30

Closed in code for the current public storefront layer:

- the public catalog directory now excludes the internal demo center from live public cards:
  - `detail-crm-demo`
- real public company metadata was strengthened slug-by-slug for the active catalog layer:
  - `CleanLine`
  - `Detail Brothers`
  - `Fast Lane Wash`
  - `Garage 24`
  - `Aqua Pro`
  - `Studio Glanz`
  - `Boxberg`
  - `Shine Lab`
  - `North Bay Detailing Live`
- this cleanup now feeds:
  - stronger `city`
  - stronger `district`
  - stronger public tag sets
  - stronger public hero / SEO copy on company pages
- public storefront service rendering was hardened so obviously internal service names are no longer shown in public:
  - `test`
  - `demo`
  - `onboarding`
  - `qa`
  - `internal`
- this removes noisy tails such as internal onboarding services from catalog cards and public company pages
- `North Bay Detailing Live` no longer falls back to the generic `Молдова` location layer in the public storefront
- build passed cleanly again after the metadata cleanup

What remains honest after this pass:

- a browser-by-browser visual review of each real company card is still useful
- public proof-gallery strategy is still intentionally unresolved:
  - current direct anon `attachments` read stays removed
  - future safe replacement should come from a public-safe RPC/view if needed

## Mobile Public UX Snapshot - 2026-06-30

Closed for the current public mobile layer:

- the public language toggle now shows the target language instead of the active language:
  - RU state shows `RO`
  - RO state shows `RU`
- the same toggle logic now works in both:
  - desktop navbar
  - mobile burger menu
- the shared public hero component now uses one fixed mobile crop for:
  - `/catalog`
  - `/pricing`
  - `/blog`
- mobile hero background positioning was unified to one shared `center center` rule so the visible crop is no longer drifting page by page
- build passed again and the refreshed public bundle was redeployed live

This means the current mobile public layer is no longer blocked by:

- wrong language-toggle semantics
- inconsistent hero cropping across public marketing pages

## Creator Platform Snapshot - 2026-06-30

Closed in code for the current `/platform` restructuring pass:

- the creator workspace now stays on one simplified top-level navigation:
  - `Сегодня`
  - `Компании`
  - `Лиды и продажи`
- the top creator shell was reduced to the intended operator view:
  - short creator header
  - compact attention counters
  - one clean tab strip
- the `Сегодня` tab was cut down to the practical founder morning layer:
  - 4 KPI cards for MRR / paying companies / payment risk / upcoming renewals
  - 3 action cards for billing, active lead, and new storefront leads
  - one dense cross-company table with status, billing, amount, and quick action
- billing states in the compact company table were aligned into explicit chips:
  - `active`
  - `manual`
  - `trial`
  - `paused`
  - `past_due`
- the active creator CTA buttons inside the current `/platform` flow were moved away from the older green-primary usage where it clashed with the public/dashboard blue system:
  - save lead status
  - open CRM
  - creator-side CRM disabled CTA
- the company preview inside `Компании` was reduced from one long flat button wall into 3 grouped operator sections:
  - `Запуск`
  - `Биллинг`
  - `Доступ`
- the old duplicate legacy creator render tail was isolated out of the live `/platform` path, so the creator page now renders from one active simplified branch instead of overlapping old and new UI fragments
- build passed cleanly again after the `/platform` pass

What remains honest after this creator pass:

- `/platform` still needs one live visual QA pass under creator auth in browser
- next major cabinet blocks are still open:
  - `/login`
  - `/dashboard`
  - manager / master alignment
