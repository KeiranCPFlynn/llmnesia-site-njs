# Conversion assessment, 23 September 2026

The September 20 landing-page work and September 21–22 Vault purchase-flow improvements are deployed. Keep them in place. The remaining evidence-backed work is measurement: complete the website Vault funnel, exclude confirmed development traffic, and make Insights report comparable conversion cohorts. There is not yet enough post-change evidence to justify another copy, layout, pricing, or CTA-position change.

Scope: Insights and website conversion assessment. Localization, outreach execution, and the owner's uncommitted homepage demo are excluded. This assessment refreshes evidence but does not replace the existing full Insights review or Strategy Ledger.

## Evidence and freshness

`npm run insights:prepare` refreshed and saved evidence to Supabase through September 23. The pack was prepared at **05:45:34 UTC / 12:45:34 Bangkok**. Focused GA4, PostHog, and Search Console queries began at **05:49:21 UTC / 12:49:21 Bangkok**. September 23 and the current week are partial.

- GA4 returned data through September 23, in the property's **Asia/Bangkok** timezone. Recent dates remain provisional. Report responses indicated no sampling metadata or `dataLossFromOtherRow`. Queries used a 100,000-row limit; all returned fewer rows.
- Search Console was explicitly queried through September 23. Its latest observed date was September 22 and its API returned **`firstIncompleteDate: 2026-09-21`**. Consequently, every post-change search row is provisional. GSC date bins are Pacific time, not Bangkok time.
- PostHog was queried through collection time. Its follow-up queries use UTC date bins, so do not reconcile its daily counts directly to GA4's Bangkok dates. The detailed CTA query was rerun with `LIMIT 10000` after identifying the default result limit; the complete response contains 396 rows.
- Bing sync ran, but no rows were available for the September 21–23 reporting period. Missing coverage is not zero search demand.
- The prepared pack's current period is three partial/completed days versus seven prior days. Its automatic week-over-week changes are **not evidence of a conversion or acquisition decline**. Likewise, newly installed users have not all had 24 hours to activate.

The production-only GA4 rerun was collected at 2026-09-23T05:57:50.396Z. A hostname audit identified local-test contamination and prompted this rerun.

The adjacent [evidence JSON](conversion-audit-2026-09-23-evidence.json) preserves selected daily source rows, metadata, live-page checks, deployment provenance, and definitions. It contains aggregate analytics, no credentials or user identities. The complete refreshed pack remains in the Insights repository's ignored `.insights/evidence-pack.json`; its existing `review.json` was preserved.

## Deployment and tracking verification

Vercel reports the current production alias `www.llmnesia.com` as READY on **`9a6e4024742317332fb8be8028ab9aa468688ab6`**, deployment `dpl_EHye6m93fCAJjhd4dNCXZMG9EtS4`. It became ready September 23 at **01:16:55 Bangkok**. Its ancestry includes all assessed changes. The owner's current uncommitted homepage-demo edits are not this deployment.

| Change | Deployment evidence | Assessment |
|---|---|---|
| `8f961c4`, targeted landing copy, titles, Google AI Mode mapping, recovery-route guard | READY September 20 **23:48:12 Bangkok** | All five live articles return 200, contain their new tailored CTA copy, and retain intro/bottom CTA attributes. |
| `af39f9b`, Vault positioning and public pricing | Production deployment created September 21 22:56:34 Bangkok, READY | Current live Vault copy and pricing match. |
| `fa55ffe`, embedded purchase on `/vault` and setup guidance | Included in later deployed ancestry | Live `/vault` contains the email sign-in form directly in the price card. No extra trip to `/pricing` is required. |
| `402e685`, subscribe anchors | Production deployment created September 22 13:29:36 Bangkok, READY | Clicking the live hero CTA reaches `#vault-pricing`; the settled card top was 96px below the viewport top. Closing CTA points to the same anchor. |
| `100283a`, checkout-return positioning | READY September 22 **22:52:20 Bangkok** | `/pricing?checkout=success` redirects to `/account?checkout=success`; the confirmation headline and extension setup instructions render at the top. |

The checkout-return inspection was a URL/routing check, **not a purchase**. The success presentation is query-driven and is not proof of payment. No OTP email was sent, no account was created, and no charge was attempted. Authenticated checkout creation, Stripe payment, and entitlement settlement were not independently transacted during this audit.

Live browser inspection found GA4 tag `G-BGLC5X995N` and PostHog assets. Received production CTA events in both analytics systems establish that tracking is active beyond merely loading a script. At a 390px viewport, the Google AI Mode article hides desktop install controls, shows both email-link forms, and has no horizontal overflow. No synthetic install click was generated. Audit browsing can add a handful of page views and must not be mistaken for new demand.

Existing checks pass: `npm run test:vault-release` and `npm run test:static-content` (220 routes). These validate local source/export contracts; live checks above independently establish deployment behavior.

## Periods and landing-page results

Use September 7–19 as historical pre-change context, September 20 as a transition date, September 21–22 as the initial post-landing period, and September 23 separately as partial. The 13-day baseline and two-day post period are not volume-matched. September 14–15 provides a same-weekday, two-day pre comparison; it is also too small for causal inference.

All GA4 assessment tables below filter hostName to `www.llmnesia.com` and `llmnesia.com`. The other observed proxy/deployment hosts are excluded consistently; this is a reporting boundary, not a localization recommendation.

Below, each fraction is **organic landing sessions containing `install_click` / organic landing sessions**, with the same landing page, device/channel scope, and dates in numerator and denominator. It measures outbound install intent, not completed installs. Repeated clicks do not count as extra converted sessions within each reporting cell.

| Landing page | Sep 7–19 context | Sep 14–15 matched weekdays | Sep 21–22 provisional |
|---|---:|---:|---:|
| Google AI Mode history | 11/220 (5.0%) | 3/55 | 7/39 (17.9%) |
| Find old Character.AI chats | 1/129 (0.8%) | 0/29 | 2/15 (13.3%) |
| Search Character.AI history | 9/113 (8.0%) | 0/13 | 0/6 |
| Recover deleted ChatGPT chat | 2/203 (1.0%) | 0/35 | 0/11 |
| Recover deleted Claude chat | 0/153 | 0/25 | 1/14 (7.1%) |

The first two rows are encouraging observations, not established lift. The other rows do not establish failure. Each post-change page has only 6–39 sessions and 0–7 converted sessions. The Character.AI old-history row has **four click events but only two click sessions**; reporting 4/15 as a conversion probability would exaggerate it.

Two unchanged article candidates, `chatgpt-conversation-disappeared` and `can-my-employer-see-my-chatgpt-conversations`, show 0/20 and 0/12 post-change organic click sessions respectively. They provide context, not a reliable control group: intent, traffic, shared site changes, and small samples differ.

Search Console page/device totals, separately from the stored query-grain summary:

| Changed page | Sep 7–19 clicks / impressions | Sep 21–22 clicks / impressions, incomplete |
|---|---:|---:|
| Google AI Mode history | 30 / 10,949 | 8 / 2,421 |
| Find old Character.AI chats | 41 / 9,977 | 5 / 1,446 |
| Search Character.AI history | 24 / 1,149 | 1 / 89 |
| Recover deleted ChatGPT chat | 55 / 19,981 | 6 / 2,388 |
| Recover deleted Claude chat | 18 / 5,276 | 0 / 628 |

There is no mature post-change search period yet. Snippet recrawling, query mix, rankings, and reporting delays prevent attributing these figures to the title changes.

## Device, platform, and CTA placement

Post-change organic cohorts for the five changed pages:

| Page | Desktop click sessions / sessions | Mobile click sessions / sessions | Mobile email-capture events | Tablet click sessions / sessions |
|---|---:|---:|---:|---:|
| Google AI Mode | 6/20 | 0/16 | 0 | 1/3 |
| Find old Character.AI | 2/6 | 0/8 | 1 | 0/1 |
| Search Character.AI | 0/0 | 0/6 | 0 | 0/0 |
| ChatGPT recovery | 0/6 | 0/5 | 0 | 0/0 |
| Claude recovery | 1/14 | 0/0 | 0 | 0/0 |

Mobile visitors are offered an email link, so desktop install-click rate is the wrong mobile success metric. In particular, the search-Character.AI post cohort is entirely mobile. Its zero install clicks do not justify changing desktop copy. Tablets are too sparse to assess separately.

Across all website channels on September 21–22, GA4 received **51 `install_click`**, **37 `cta_install_click`**, and **7 `mobile_email_capture`** events. The first two series overlap and must never be added. Canonical install events split 47 Chrome / 4 Edge; those counts do not support store-specific optimization. AI platform names refer to CTA topic, not the visitor's operating system or actual product usage.

The 37 article CTA events split **31 intro / 6 foot**. By reported AI platform: Google AI Mode 12 intro / 1 foot, Character.AI 6/0, generic 3/3, Gemini 2/1, Perplexity 1/1, Claude 2/0, ChatGPT 2/0, Copilot 2/0, AI Studio 1/0. These are click distributions, **not placement conversion rates**: there is no matching CTA-viewable-exposure denominator. Do not remove the footer CTA because it has fewer clicks.

For the five changed pages specifically, all-channel intro/foot counts are Google AI Mode 12/2, old Character.AI 4/0, search Character.AI 1/0, ChatGPT recovery 0/0, Claude recovery 1/0. Page and platform groupings are not interchangeable. Google AI Mode acquired an explicit platform mapping in `8f961c4`; older clicks appear under generic, and later page-level rows can still contain different platform labels. Use stable page paths for pre/post comparisons.

Instrumentation details matter:

- `install_click` carries platform, UTM placement, and store. It does **not** carry family, position, or slug directly. Both article placements use `inline_cta` as UTM placement.
- `cta_install_click` carries family, intro/foot position, platform, slug, and store. Use this event for article position analysis, while keeping `install_click` canonical for outbound totals.
- The six documented GA4 custom dimensions are registered. `emailed` is not among them. Mobile events have page/slug and position but no platform property, so derive platform from the stable page mapping when needed.
- PostHog received seven mobile captures in September 21–22 UTC, all with `emailed=true`. This verifies the application reported sending, not inbox delivery. It does not create a mobile-to-desktop install attribution chain. Those events have a different timezone and population from the organic-only GA4 rows.

Traffic composition also changed: detailed GA4 landing rows show 218 Cross-network sessions in September 21–22 versus none in September 14–15, while Organic Search rows total 373 versus 718. Recent channel assignment is still provisional. Do not use an all-site rate to claim the organic landing change succeeded, or divide all-channel clicks by organic sessions. Segmented GA4 session rows can be non-additive; obtain a fresh matching aggregate for any headline rate.

## Vault results and the actual remaining gap

September 21–22 is **Vault transition**, not a clean post period. The final assessed flow became ready late September 22; September 23 is the first full-day boundary after it, and that day is still in progress.

Production-filtered GA4 records **17 `/vault` page views across 11 sessions and 9 GA4 users** on September 21–22 (9 desktop, 6 mobile, 2 tablet). Five of those views came from one mobile session. GA4 users are analytics identifiers, not verified individual people. The data cannot identify which, if any, were the founder’s visits; referrers include search, Reddit, and internal site navigation. It also records **12 `/pricing` views** and 6 `/account` views. Landing sessions are only 5, 5, and 2 respectively. The unfiltered property misleadingly shows 177 Vault views and 66 pricing views. Of the 177, **160 are local-host page views**: 83 on `127.0.0.1` September 21 (2 GA4 users, 6 sessions) and 77 on `localhost` September 22 (2 GA4 users, 7 sessions). This is not 160 visits by the founder. Codex task history directly documents opening, reloading, and navigating the local Vault page on `127.0.0.1:4010` during September 21; those agent checks contributed to the contamination. The records do not identify the actor behind every local event, especially the September 22 `localhost` burst. Views are repeatable page loads, not unique prospects or purchases. Production hostname filtering removes localhost traffic but does not distinguish founder testing on the live domain from other visits. PostHog has 12 `vault_page_viewed` events over September 21–22 UTC, from daily counts of 4 and 5 distinct IDs (not a deduplicated nine-person cohort). These providers and dates cannot be combined into one funnel.

There is one September 22 `vault_checkout_opened` event without a website host. Inspection of its producer identifies **extension Settings (`surface: settings_paywall`)**, not the website. Product `vault_created`, unlock, and sync events demonstrate usage, not a new payment or website-attributed purchase.

`app/components/vault-purchase.js` calls OTP, verification, and `vault-create-checkout` without emitting funnel events. The Vault hero and closing anchors also lack explicit purchase CTA analytics. `vault_page_viewed` only supplies the `/vault` PostHog denominator; general automatic PostHog page views and autocapture are disabled. The backend checkout/webhook files inspected contain billing handling but no PostHog payment event emission. No paid-purchase event was returned by the focused analytics queries.

**Paid conversion is unavailable from the current evidence, not zero.** Stripe/billing totals were not independently queried in this task. Insights' standard GA4 collector currently includes only install clicks, email signup, and contact submit, so it also omits mobile capture and the paid funnel. No claim that checkout is broken, no proposed relaunch, and no pricing change follows from these gaps.

## Remaining work, ranked

1. **Complete website Vault measurement.** Track subscribe CTA clicks with page and hero/closing/card placement; OTP request and result; verified sign-in; plan selection; checkout creation success/error; and entitlement resolution. Use non-PII properties, distinguish existing subscribers and cancellations, and exclude synthetic/internal runs. Reconcile genuine paid completions from verified live-mode billing/webhook records with deduplication. A query-string success page must never count as payment. Preserve privacy boundaries; do not send email, OTP, payment details, or vault contents. This is immediate measurement work justified by the inspected gap.
2. **Remove confirmed development traffic and make the Insights conversion read reproducible.** GA4 received **358 local page views on September 21–22** (149 from `127.0.0.1`, 209 from `localhost`). At audit time, the Insights collector had no production-host filter. The required fix was to filter acquisition/conversion reports to production hosts and disable production analytics for local/preview builds. This is an observed tracking defect, not an inferred low-conversion problem. Save matching landing-session and converted-session cohorts by page/device/channel, the separate article platform/position breakdown, mobile sent-versus-fallback outcomes, and eventual paid outcomes. Retain collection timestamps, source timezone, actual latest dates, incomplete-date markers, and deployment annotations. Keep partial-week automatic deltas out of conversion judgments. Mark the September 20 copy/snippet recommendations as implemented in the next scoped, validated review, rather than repeatedly recommending the already-shipped changes. Update strategy state only through `insights:publish`; this focused assessment leaves the existing broader review intact.

**Follow-up on September 23:** The hostname filter was added to the Insights GA4 collector and website analytics initialization was limited to the two production domains. Insights evidence for September 7–13, September 14–20, and the current partial September 21–23 week was refreshed under the corrected definition. The current pack was prepared at 06:14:08 UTC; it reports 1,144 production-host website sessions through September 23, versus 1,163 in the original unfiltered pack. Website commit `342a583` and Insights commit `a7f924d` are deployed and their production aliases were verified READY. The GA4 property retains historical local events, so raw GA4 reports still need the production-host filter.
3. **Observe before another design experiment.** Hold the five landing variants through **September 21–October 4 inclusive** (14 complete Bangkok days), then refresh no earlier than **October 7**, allowing 48–72 hours and confirming source completeness rather than assuming it. Use the September 7–20 weekday-aligned baseline with September 20 explicitly flagged for its final 12-minute exposure, plus a sensitivity check excluding September 20 and earlier September 7/10 rollout dates. Those historical changes mean this remains observational, not a clean randomized test. Compare matched devices/channels and unchanged-page context; assess GSC in its own dates and after reindexing.

For Vault, the deployed-flow observation window is **September 23–October 6**, with a first mature review **October 9**. Any newly instrumented stage funnel needs **14 complete days starting the day after its verified production deployment**, followed by the same processing buffer; missing historical steps cannot be recovered merely by waiting.

At either review, publish numerators, denominators, and binomial uncertainty for converted-session rates. Fourteen days is a minimum observation period, not an automatic decision threshold. As a practical sparse-data gate, do not rank a page/device cell with fewer than 100 eligible sessions or 10 converted sessions; even above that gate, require uncertainty narrow enough to support the proposed material change. If sparse, extend to 28 days or pool only comparable intent/device cohorts. Current zero-count cells do not justify redesigns.

## Provenance and preservation

Website refs: `8f961c4`, `af39f9b`, `fa55ffe`, `402e685`, `100283a`, current production `9a6e402`. Inspected the changed article/frontmatter and CTA mapping, `inline-install-cta.js`, `site-behavior.js`, `vault-purchase.js`, Vault/pricing/account surfaces, `vault-page-view.js`, analytics initialization, and release checks. Insights inspection covered its prepare/evidence contract, `src/ga4.ts`, PostHog query conventions, freshness and prior-review evidence. A focused read of the sibling product's checkout-event producer and backend checkout/webhook files resolved the event-origin ambiguity; no product files were changed.

All pre-existing website and Insights working changes were left intact. This report and its aggregate evidence artifact are untracked in the website repository. A follow-up corrected analytics collection: website commit `342a583` and Insights commit `a7f924d` were deployed as noted above. Localization was not changed.
