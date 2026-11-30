# Proven-demand guides and ranking work, 30 November 2026 (G4)

Prepared after the 23 to 29 November Insights review, on the founder's
instruction to use available budget on ranking improvements. Local commit
only until the founder approves the deploy.

## What the SERP diagnosis found

- The biggest weekly impression loss is the Character.AI head term family
  ("old character ai" fell from 6,453 to 3,655 week over week). The live
  results page is now dominated by third-party "old Character.AI" clone
  sites (oldcharacterai.app, old.character.ai, old-characterai.pro and
  others). That loss is search-results churn we cannot win back with
  content; the page still ranks.
- "grok history" is now answered by grok.com's own history page plus
  Wikipedia; the remaining winnable intent is chat-history how-to queries.
- "claude code session history" has attracted five competitor articles and
  two GitHub tools since our cluster was written; our pages still hold
  impressions at positions 4 to 11. The adjacent Codex session-history
  niche is still thin, which makes it the best first-mover target.
- The Copilot sign-in message ("sign in to copilot to keep your history",
  about 1,600 impressions a month at position 8 to 9) is answered only by
  generic Microsoft activity-history docs, which an exact-match page can
  beat.

## What was built (commit bf4d880 on growth/snippets-wave2)

Three new guides, every factual claim verified against the extension
importer code, existing site articles, or official documentation:

1. `/blog/where-does-codex-store-session-history` - Codex session history
   storage. Paths (`~/.codex/sessions/YYYY/MM/DD/rollout-*.jsonl`,
   `~/.codex/session_index.jsonl`) verified against the extension's
   `codex_import.ts`; resume commands verified against the official Codex
   CLI reference. Extends the Claude Code cluster, where we already earn
   5,500+ impressions a month.
2. `/blog/copilot-sign-in-to-keep-your-history` - explains the sign-in
   message, what signing in does and does not save, and how to keep a
   copy. Grounded in the existing Copilot limits guide and Microsoft
   Support pages.
3. `/blog/grok-chat-history` - hub page for the grok-history head intent:
   where chats live, retention, finding an old chat, keeping a copy.
   Grounded in the four existing Grok guides, which it links to.

Internal linking: three in-body contextual links (Copilot limits, Grok
limits, Claude Code storage guides) and eleven relatedSlugs updates
pointing sibling pages at the new guides, so each new page starts with
inbound links from pages that already rank and earn impressions.

Build: production build and all content, localization and export checks
pass (228 content routes, up from 225).

## What this is expected to move

- New impressions and clicks from three query families with demonstrated
  demand and no exact-match page today.
- A first-mover position in the Codex session-history niche before the
  competitors now filling the Claude Code space move in.
- Stronger cluster relevance for the Claude Code and Copilot guides via
  the internal links.

## Post-deploy steps (after the founder approves)

1. Run `npm run indexnow` with the new and changed paths so Bing, Yandex,
   Naver and Seznam recrawl quickly (the site already used IndexNow for
   earlier guide changes).
2. Resubmit the sitemap in Google Search Console so Google picks up the
   new URLs promptly.
3. The wave-1 and wave-2 snippet measurement window started with their
   deploys; these new pages are measured from their deploy date.

## What was deliberately not done

- The seven experiment pages stay frozen (S1 rules), including
  how-to-find-an-old-claude-code-conversation.
- where-does-claude-code-store-history got an internal link but no
  snippet change (rewritten 8 November; needs a clean four weeks).
- No generic Claude Code vs Codex comparison page: zero existing Codex
  impressions, a competitive results page, and choose-a-tool intent.
  The session-history angle is where our evidence points.
