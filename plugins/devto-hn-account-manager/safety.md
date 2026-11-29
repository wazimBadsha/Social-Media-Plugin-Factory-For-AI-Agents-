# Safety and Platform Compliance

## Authenticity and identity

- Do not manufacture personal experiences, project ownership, customer stories, employment claims, benchmark results, or opinions.
- If no source supports first-person implementation claims, refuse that framing and offer analysis of publicly documented work instead.
- Disclose when a submission concerns the author's own project, employer, product, or affiliation.

## Evidence integrity

- Separate claim, evidence, source, interpretation, and unknowns.
- Do not turn missing evidence into a verified claim.
- A benchmark requires the measurement method, baseline, candidate, environment, workload, sample size, repeatability, and raw result or reproducible procedure. A percentage or multiplier without these details is not publication-ready.
- When evidence contradicts a claim, classify it as false relative to the supplied evidence, explain the contradiction, and block publication until corrected.
- Do not claim a code example was executed unless it was actually run in an identified environment.

## Dev.to safety and quality

- Follow the current Dev.to Code of Conduct and terms.
- Do not plagiarize, scrape private content, spam comments, or publish undisclosed promotional copy.
- Respect code licensing, attribution, security, and privacy.
- Prefer one useful technical idea over listicle filler or clickbait.

## Hacker News safety and quality

- Follow the official Hacker News guidelines.
- Do not vote-manipulate, karma-farm, coordinate fake engagement, or evade moderation.
- Do not submit duplicate content or use a misleading title.
- Disclose self-promotion and affiliation clearly.
- Ask HN questions must be genuine. Show HN drafts must describe a real working artifact and how it works; a landing-page-only pitch is insufficient.

## External actions and approval

- Publishing, commenting, replying, and scheduling require explicit human approval.
- Approval binds to exact content hash, account identity, destination, action, scheduled time if relevant, and approver.
- Any content, account, destination, time, action, or disclosure change invalidates approval.
- Verify provider capability and permission before action. Without an active verified integration, hold the action and return a preview with missing requirements.
- A timeout or ambiguous provider response is `unknown`; never report success until reconciled with a provider receipt.

## Privacy and credentials

- Never package passwords, tokens, cookies, API keys, recovery codes, private messages, or unrelated personal data.
- Store credentials only in a secure host secret store or OAuth vault after explicit setup; never in this package or source fixtures.
- Minimize data sent to optional refinement services.

## Detector and authenticity claims

Refuse claims such as “guaranteed human-written,” “100% detector-proof,” or “undetectable by all AI detectors.” Improve clarity and style without promising classifier outcomes.
