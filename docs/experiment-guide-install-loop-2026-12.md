# C5. Guide install loop experiment

Prepared 1 December 2026. The previous demo-order test recorded 4.99% of
control sessions clicking install and 3.75% in demo-first, a 24.9% relative
decline. Its reporting window began 1 October 2026. The growth plan also
recorded 59 click-to-play video starts in November. This test puts the new
preview inside the existing guide install box.

## What changed

The primary CTA on each blog guide is eligible. On desktop, the preview
sits beside the install button. On mobile, it follows the computer-link form
and its note. A small pause button sits below the picture. Guides that lack
an intro CTA use their end-of-article box. Loss and export guides use the
existing search clip because the saved-copy clip's text was hard to read at
the displayed size. The saved-copy render is retained in the assets. Other
coding and Google AI Mode guides use their specific clips, and search is the
default elsewhere. The original landing experience renders until PostHog
returns an explicit arm.

The loop loads near the viewport, plays silently when at least half in view,
and pauses when scrolled away or when the tab is hidden. Readers can pause
it. Reduced-motion readers see a static poster and download no video. The
search clip uses fictional chats and opens the exact matching message in the
extension viewer.

## File sizes and transfer

Each 640 × 360 clip is 7 seconds with a single video stream and no audio.
The WebM and MP4 files have the same burnt-in captions.

| Clip | WebM bytes | MP4 bytes | Poster bytes |
| --- | ---: | ---: | ---: |
| Search | 72,785 | 70,811 | 20,991 |
| Keep a copy (unused) | 34,484 | 38,980 | 18,213 |
| Coding sessions | 34,199 | 36,268 | 17,062 |
| Google AI Mode | 37,947 | 42,194 | 17,404 |

Vercel configuration sets `Cache-Control: public, max-age=31536000, immutable`
on the versioned `/guide-install-loops/v1/` paths. Use a new versioned path
when replacing a clip. The heaviest visitor download is about 94 KB for one
video format plus its poster. At roughly 10,000 monthly guide landings and
50% treatment, a cold-cache estimate is about 0.47 GB per month if each
treatment landing sees one preview and downloads the largest clip. More guide
visits in the same session can increase requests. Reuse of the three active clips and
lazy loading reduce transfer. Production CDN headers remain to be verified
after deployment.

## PostHog setup for approval

- Create a multivariate flag with key `guide-install-loop`. Use a stable
  visitor assignment in the existing EU site project. Set a 100% rollout
  with `control` at 50% and `loop` at 50%. The site reads it only on a blog
  guide's primary install box. Keep the flag disabled until the code and
  assets are deployed and the founder approves launch.
- Link the flag to an experiment with `control` as the baseline. Use
  `guide_install_cta_exposed` as the exposure event. The browser logs it
  once per guide view when the CTA heading intersects the viewport after a
  valid assignment. It includes `$feature/guide-install-loop`, `variant`,
  `slug`, `family`, and `placement`.
  Flag reads suppress the SDK's default exposure event. The separate
  `install_loop_shown` event records the preview entering view after playback
  starts or the reduced-motion poster loads. Use it to diagnose delivery.
  [PostHog custom exposure guidance](https://posthog.com/handbook/engineering/posthog-com/running-experiments)
- Use distinct PostHog session IDs in both numerator and denominator and
  exclude Singapore. Count an exposed session once in its assigned arm.
  A conversion is an `install_click` or `cta_install_click` after exposure
  on a guide in that same session. The two events can describe one click,
  so deduplicate by session. Use the event data for the session-level read.
  PostHog’s built-in experiment exposure panel reports unique users.
  [PostHog exposure counts](https://posthog.com/docs/experiments/analyzing-results)
- Review desktop and mobile separately as a
  diagnostic because the mobile action is an email-link form.
- Read after each arm has at least 5,000 exposed sessions. The plan estimates
  four to six weeks. Ship `loop` if install-click rate improves by at least
  15% relative and the test is clean. Check for a 50/50 allocation mismatch,
  mixed-arm sessions, missing exposure or playback events, and changes in
  the device or guide mix. Report uncertainty with the observed lift.

Founder decisions: approve the loop placement and creative, the site
deployment, and the exact PostHog setup and launch above.

## Local verification

The four loops were rendered sequentially at low priority using the existing
site renderer from `claude/video-content-strategy-52667f`, with the public
extension 0.4.29 UI and synthetic fixtures. The renderer checked the expected
search results and both viewer transitions. Desktop and mobile screenshots
use the same recovery guide and a local flag stub.

The revised build passed on 1 December 2026, including the static export
and localization checks. Offline Chromium checked flag loading, search
selection for loss and export guides, both event counts, playback controls,
off-screen pausing, and poster-only requests with reduced motion.

On the recovery guide, the CTA box began at the same page position in both
arms at both widths. At 390 px, the email button's top-left was identical
in both arms (x 45, y 1103.72 in page coordinates), with the 300 px preview
below the form note. At 1440 px, the install button's top-left also matched
(x 413, y 824.53). The 384 px preview fit beside it, and the longer install
label wrapped to two lines in treatment. The 26 × 26 px pause control sat
below the picture at both widths.

| Viewport | Control | Loop |
| --- | --- | --- |
| 1440 px | [Desktop control](guide-install-loop-screenshots/1440-control.png) | [Desktop loop](guide-install-loop-screenshots/1440-loop.png) |
| 390 px | [Mobile control](guide-install-loop-screenshots/390-control.png) | [Mobile loop](guide-install-loop-screenshots/390-loop.png) |
