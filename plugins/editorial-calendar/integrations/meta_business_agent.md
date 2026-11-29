# Meta Business Agent Mapping — Editorial Calendar

## Control-plane boundary

Editorial Calendar is the **intelligence/tool layer**, not the control layer. It plans, researches, drafts, checks capacity/conflicts, prepares handoffs, and creates exact previews. It does not publish or schedule.

### Instagram

For Instagram, **Meta Business Agent remains the brain/control layer**. Editorial Calendar returns structured slot plans, Rain-First creative constraints, evidence, and approval metadata for that control plane. A calendar preview is not an instruction to publish.

### Reddit, LinkedIn, X, Medium, Dev.to, and Hacker News

These are not controlled by Meta Business Agent. Their external actions remain under explicit **human approval** and each platform's own verified authorized integration/control path. Editorial Calendar cannot grant access or override platform rules.

## Tool actions supported

- Research, normalize, prioritize, and maintain an idea backlog.
- Draft weekly/monthly editorial calendars and platform slot matrices.
- Map one primary idea to four platform-specific slots where suitable.
- Prepare Cross-Platform Repurposing Studio source briefs and handoff requests.
- Detect same-day overload, duplicate ideas, seven-day same-platform duplication, evidence gaps, and capacity conflicts.
- Propose a spread without applying date changes.
- Prepare content previews, approval queue records, and status reports.
- Recommend downstream scheduling windows; scheduling can only be performed by a separately approved and verified scheduler under the responsible control plane.

## Missing capabilities — not connected in v1.0

- No Meta Business Agent API or direct control-plane connection is configured.
- No live Reddit, Instagram, LinkedIn, X, Medium, Dev.to, or Hacker News account/API connection is configured.
- No account IDs, OAuth grants, API keys, scopes, or write permissions are configured.
- No live calendar provider, shared calendar, queue, or scheduler integration is configured.
- No publisher, comment/reply/DM executor, or repost executor is included.
- No automatic cross-plugin handoff transport or delivery receipt is connected.
- No analytics/reach/upvote/impression data source is connected.
- No verified provider receipts or external-state reconciliation service is configured.

## Handoff and approval contract

Each slot preview includes exact content/version hash, target platform, account (if verified), destination, action, planned time/timezone, citations, disclosures, and status. The responsible control plane must validate all requirements and collect explicit human approval for every external action: publish, comment, reply, DM, schedule, or repost. Material edits invalidate the approval. If the required integration is `not_configured` or `unverified`, the item remains held.

## State semantics

`idea` → `draft` → `approved` → `scheduled` → `published` is a tracked lifecycle, not an automatic transition. `approved` requires a valid human approval. `scheduled` and `published` require confirmation from the responsible authorized provider. A timeout or ambiguous response remains `unknown`.
