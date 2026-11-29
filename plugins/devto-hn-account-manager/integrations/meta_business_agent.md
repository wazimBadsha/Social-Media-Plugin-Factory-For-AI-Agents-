# Meta Business Agent Mapping — Dev.to / Hacker News

## Control-plane boundary

Dev.to and Hacker News are **not Meta platforms**. Meta Business Agent does **not** control Dev.to or Hacker News accounts, submissions, comments, replies, or scheduling. Do not route Dev.to/HN actions through Meta APIs or describe them as Meta-managed assets.

**Control plane:** explicit human approval.  
**This plugin:** intelligence/tool layer that researches, drafts, reviews, and prepares structured action previews.

This separation is intentional. The plugin is not an autonomous account controller and does not possess platform write permissions by default.

## Tool actions supported by this plugin

- Draft Dev.to articles and comments.
- Draft Hacker News Show HN, Ask HN, and comments.
- Research and organize public sources when a source-access tool is actually available.
- Review technical explanations and code examples.
- Prepare content previews and content-bound approval requests.
- Prepare a scheduling request **through a separately approved scheduler integration**, once one is configured and verified.

## Missing capabilities — not connected in v1.0

- No Dev.to OAuth/API connection or verified API key.
- No Hacker News API integration or account write connector.
- No verified account IDs, OAuth scopes, write permissions, or account bindings.
- No Dev.to/HN publishing executor.
- No comment/reply executor.
- No scheduler integration.
- No provider receipts or publication-state reconciliation integration.
- No live platform analytics or guaranteed reach/upvote/reading metrics.
- No automated duplicate-submission lookup unless an authorized public-source retrieval tool is separately available.

## Human approval contract

Before any external operation, show the exact content, content hash, platform, account, destination, action, schedule time/timezone if relevant, and disclosure metadata. Require affirmative human approval bound to those values. Any material change invalidates approval. If integration status is `not_configured` or `unverified`, keep the action on hold even after a preview is shown.

## State semantics

`draft` → `previewed` → `awaiting_approval` → `approved` → (authorized provider action) → `scheduled` or `published` only after provider confirmation. Use `failed` only for a definitive failure and `unknown` for ambiguous/time-out outcomes. Never infer success from a request being sent.
