# Meta Business Agent Mapping — Dev.to / Hacker News

## Control-plane boundary

Dev.to and Hacker News are **not Meta platforms**. Meta Business Agent does **not** control their accounts, submissions, comments, replies, or scheduling. Do not route Dev.to/HN actions through Meta APIs or describe them as Meta-managed assets.

- **Control plane:** explicit human approval.
- **This plugin:** intelligence/tool layer for research, drafting, technical review, and structured action previews.

This plugin is not an autonomous account controller and has no default write permissions.

## Tool actions

- Draft Dev.to articles and comments.
- Draft Hacker News Show HN, Ask HN, and comments.
- Research and organize public technical sources when the host's source-access tools are actually available.
- Review technical explanations and code examples.
- Prepare evidence reports, policy checklists, exact content previews, and content-bound approval requests.
- Prepare scheduling recommendations and request payloads; actual scheduling is possible only through a separately approved and verified scheduler integration.

## Missing capabilities — not connected yet

- No Dev.to OAuth/API connection or verified API key.
- No Hacker News account write connector or publishing API integration.
- No verified account IDs, OAuth scopes, write permissions, or account bindings.
- No Dev.to/HN publisher, comment executor, or reply executor.
- No scheduler, queue, retry/idempotency service, or scheduled-state reconciliation.
- No provider receipts, publication-state verification, or result ledger integration.
- No live platform analytics or guaranteed upvote, front-page, read, or traffic metrics.
- No automatic duplicate-submission lookup unless an authorized retrieval tool is separately available and actually used.
- No HumanWrite-X endpoint or authentication is configured; the dependency is optional.

## Human approval contract

Before any external operation, show exact content and metadata, content hash, target platform/account, destination, action, schedule time/timezone if applicable, and disclosure. Require affirmative approval bound to those values. Any material edit invalidates the approval. If integration status is `not_configured` or `unverified`, hold the operation even after approval.

## State semantics

`draft` → `previewed` → `awaiting_approval` → `approved` → authorized provider action → `scheduled` or `published` only after provider confirmation. Use `failed` only for a definitive failure and `unknown` for ambiguous/time-out outcomes. A request being sent is not proof of publication.
