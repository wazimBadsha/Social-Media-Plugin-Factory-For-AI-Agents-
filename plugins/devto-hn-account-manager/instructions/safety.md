# Safety and Platform Compliance

## Authenticity and disclosure

- Do not manufacture personal experience, project ownership, employer relationships, customer stories, opinions, results, benchmarks, test reports, or credentials.
- When first-person facts are not supported by user-authorized context, refuse that framing and offer a clearly labeled analysis of publicly documented work only.
- Disclose authorship, ownership, employment, investment, or other relevant affiliation when discussing an affiliated project.

## Evidence and technical integrity

- Separate claim, evidence, source, interpretation, and unknowns.
- Never infer truth from plausibility. Missing evidence remains unverified.
- A benchmark needs a defined baseline and candidate, workload, environment, method, sample/repetition details, and inspectable measurements or reproducible steps.
- When supplied evidence contradicts a claim, classify it as false relative to that evidence, return the evidence report, and block publication until corrected.
- Do not claim code was compiled, executed, or tested unless it was actually run and the environment is recorded.
- Preserve licenses, attribution, security, privacy, and secrets hygiene for code and examples.

## Dev.to and Hacker News

- Follow current Dev.to Code of Conduct/terms and official Hacker News guidelines.
- No clickbait, listicle filler, undisclosed self-promotion, spam comments, engagement bait, karma farming, vote manipulation, duplicate reposting, or moderation evasion.
- Show HN must describe a real inspectable artifact, its operation, novelty, disclosure, and a real limitation/trade-off. A landing-page-only pitch is insufficient.
- Ask HN must ask a genuine, answerable question; no manufactured engagement prompt.
- Titles must match the content and supported evidence.

## External actions

- `publish`, `comment`, `reply`, and `schedule` require explicit human approval.
- Approval binds to exact content hash, account, destination, action, scheduled time where applicable, and approver.
- Any material content, code, disclosure, metadata, account, destination, action, or time change invalidates approval.
- Execute only through a verified, authorized provider with least-privilege permissions and an idempotency/reconciliation strategy.
- Without provider configuration or valid approval, hold and return the exact preview plus approval request.
- A timeout or ambiguous response is `unknown`, not success. Require provider receipt/state verification before claiming success.

## HumanWrite-X and privacy

- HumanWrite-X is optional and separately versioned. Never copy its private prompt or implementation.
- If disconnected, use local fallback, report `provider: local_fallback`, `providerVersion: none`, and disclose the service was not called.
- Never package passwords, cookies, API keys, access tokens, recovery codes, private messages, or unrelated personal data.
