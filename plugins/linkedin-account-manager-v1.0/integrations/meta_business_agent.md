# Control-Plane Mapping: LinkedIn Account Manager and Meta Business Agent

## Boundary

**LinkedIn is not Meta. Meta Business Agent does not control LinkedIn.** It must not be presented as a LinkedIn control plane, OAuth authority, scheduler, or publisher.

For LinkedIn in this package, the control plane is **human approval**. LinkedIn Account Manager is the specialized **intelligence/tool layer** that drafts, researches, analyzes credibility, and prepares previews. Human approval does not substitute for a verified platform integration.

## Tool actions in this release

| Action | Available | Behavior |
|---|---:|---|
| Draft insight posts | Yes | Local draft generation |
| Draft document/carousel posts | Yes | Slide outline and copy preview |
| Draft comments/replies | Yes | Contextual drafts only |
| Draft About/Experience copy | Yes | Requires author-confirmed career facts |
| Research | Yes | Source and claim register; source freshness disclosed |
| Credibility review | Yes | Titles, employers, metrics, scope, attribution, uncertainty |
| Preview | Yes | Exact content and action preview |
| Schedule via approved scheduler | No | Not connected or configured |
| Publish / comment / reply / DM | No | Not connected; must be held |

## Missing capabilities — explicit

- No LinkedIn OAuth application or user authorization flow is configured.
- No LinkedIn API endpoint, token, permission, or scope is connected or verified.
- No live account/profile read or write access.
- No direct publishing, comment, reply, DM, or scheduling executor.
- No approved third-party scheduler connector is configured.
- No live action receipt, content ledger, idempotency key service, or post-publication reconcilation provider is implemented.
- No automatic verification of employment history, credentials, identity, or personal experience.

## Optional HumanWrite-X service

HumanWrite-X provides optional writing-refinement capabilities via a separately versioned service. It is not LinkedIn's control plane and does not provide LinkedIn API access. Use only the published contract when configured; otherwise local fallback is explicit.

## Future integration gate

A future LinkedIn provider would require current official developer/API eligibility review, verified OAuth, least-privilege permitted scopes, account binding, current platform-rule checks, exact human approval bound to content hash/account/destination/action/time, duplicate-safe execution, and provider-confirmed results. Do not invent endpoints or scopes and do not infer permission from a successful login.
