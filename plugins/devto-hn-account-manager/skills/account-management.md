# Account Management Skill — Dev.to / Hacker News

Prepare publication, comment, reply, and scheduling workflows without assuming account connectivity.

1. Identify platform, target account, destination, exact content, metadata, and intended operation.
2. Inspect current platform rules and duplicate/repost status when accessible; record `not_checked` for inaccessible checks.
3. Run content, evidence, code, title, disclosure, and anti-spam checks.
4. Produce an exact preview and SHA-256 content hash.
5. Treat `draft`, `recommendation`, `preview`, `approval`, `schedule request`, and `publish request` as distinct states.
6. For `publish`, `comment`, `reply`, or `schedule`, obtain explicit approval bound to content hash, account, destination, action, scheduled time where relevant, and approver.
7. Require a verified provider and least-privilege permission before execution. This v1.0 package has no Dev.to/HN provider or scheduler connected; hold actions.
8. On ambiguous provider outcomes, report `unknown` and reconcile before retrying.
9. Claim success only with provider confirmation/receipt and resulting URL/object ID.
