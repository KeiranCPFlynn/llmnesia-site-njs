# Site content wave 3, 30 November 2026 (G7 to G10)

Prepared on the founder's instruction to pick up the standing "site content
wave 3" offer: continue the G-series guide grid and land the uncommitted
conversion-audit documents. Local commit only until the founder approves the
deploy. All work is on `growth/snippets-wave2` in the wave-2 worktree, on top
of the undeployed G6 commit.

## What was built

Four new pages, picked by the content plan's demand-weighting rule (compare
pages are the highest conversion-intent tier, then use-case promotions). Every
competitor was verified real and active against its official site before
writing, and every factual claim about a competitor comes from those sites:

1. `/compare/llmnesia-vs-pieces` (G7). Pieces is the on-device workflow-memory
   tool for developers (snippets, screenshots, work context, MCP server).
   The angle: Pieces remembers your work, LLMnesia retrieves your AI
   conversations. Both are local-first, so the page positions them as
   complementary rather than head-to-head.
2. `/compare/llmnesia-vs-recall` (G8). Recall is the cloud AI knowledge base
   that summarizes saved web content into knowledge cards. The angle: one
   keeps what you read (cloud, synced), the other keeps what you asked
   (local-first).
3. `/compare/llmnesia-vs-glasp` (G9). Glasp is the social highlighter whose
   highlights are public by default. The angle: social reading versus
   private retrieval, with the visibility default as the honest
   differentiator.
4. `/use-cases/lawyers` (G10). Promoted the strongest persona audience into a
   full use-case page: retrieving past AI legal research while keeping the
   index on the device. No legal advice; discovery and verification framing
   follows the existing persona post.

Saner.ai and Msty were also verified real and active, but were not written
this wave: Saner.AI positions for ADHD planning rather than history
retrieval, and Msty is a chat client (closer to the TypingMind comparison,
which already exists). They remain listed as compare gaps.

Internal linking: three `relatedSlugs` updates on existing pages
(readwise to recall, typingmind to pieces, the lawyers persona post to the
new use-case page), so each new page starts with inbound links from pages
that already earn impressions. The three new compare pages cross-link each
other and the knowledge-base explainer.

`docs/content-plan.md` updated: compare inventory 18 to 22 (adding the
previously uncounted `llmnesia-vs-memoryplugin`), use-cases 6 to 7, blog
count corrected from the stale 186 to the actual 195, and the gap lists
reflect what this wave closed.

## What was landed

The uncommitted conversion-audit work, copied byte-identical from the
primary checkout (which stays untouched, on its own branch):

- `docs/conversion-audit-2026-09-23.md` and its evidence JSON: the September
  conversion assessment, previously untracked since September. Aggregate
  analytics only; a secret-pattern scan found nothing sensitive.
- `ops/support-automation/README.md`: the SA-00 support-automation setup
  record (data path, Gmail proof, paused state, proposed retention).

## Post-deploy steps (after the founder approves)

1. Run `npm run indexnow` with the new and changed paths.
2. Resubmit the sitemap in Google Search Console.
3. Measure new compare pages from their deploy date, alongside the still
  fresh G4 to G6 pages.

## What was deliberately not done

- No snippet changes to any existing page: the wave-1 and wave-2 snippet
  measurement window is still open, and the experiment pages stay frozen.
- No push or deploy: G6 and this wave sit local on `growth/snippets-wave2`
  awaiting the founder's deploy decision.
- The primary checkout's uncommitted `app/data/changelog.json` edit (the
  0.4.27 to 0.4.29 entries) was left alone: those changelog entries are
  already published on `origin/main`, and the checkout is on a branch with
  unique WP-14 pricing commits that must not be disturbed.
