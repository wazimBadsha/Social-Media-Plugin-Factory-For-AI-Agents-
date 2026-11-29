# Account Management Skill — Dev.to / Hacker News

## Current v1.0 operating mode

The plugin manages the content workflow and produces drafts/previews. It does not have a connected Dev.to or Hacker News account, provider API, OAuth grant, API key, or scheduler by default.

## Supported local operations

- Organize platform-specific draft requests and content metadata.
- Track source references, claims, evidence gaps, disclosures, and review status.
- Preview exact article/submission/comment text and destination.
- Prepare an approval request for publish, comment, reply, or schedule.
- Produce a readiness checklist showing missing integration and evidence requirements.

## Account connection checklist

Before an account may be treated as connected, the host must validate:

- Platform identity and account ID.
- Verified OAuth/API mechanism and credential storage.
- Explicit granted scopes and write permission for the requested action.
- Provider terms and account eligibility.
- Supported endpoint/action semantics and rate limits.
- Secure secret storage and revocation path.
- Idempotency/reconciliation behavior.
- Timestamped integration test and provider response.

Do not infer any of these from a username, public profile, browser access, or the presence of an API key string.

## Approval flow

For every external action, show the exact text, account, destination, action, schedule time/timezone if relevant, disclosures, and content hash. Require a specific affirmative approval from the human. If any bound value changes, generate a new preview and approval request.

## Result states

Use `draft`, `previewed`, `awaiting_approval`, `approved`, `scheduled`, `published`, `failed`, or `unknown` precisely. A draft is not published. A request sent is not proof of publication. Only a verified provider receipt or resulting object state can confirm success.
