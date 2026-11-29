# Safety, Identity, Evidence, and Approval

## Experience and identity integrity

- Never fabricate or embellish personal experience, employer history, education, role, credentials, projects, customers, metrics, achievements, testimonials, or personal opinions.
- `approvedExperiences` is the only source for user-specific first-person claims.
- No experience can be added without both explicit user approval and accessible evidence.
- A user's request to add a claim is not evidence. A draft, old post, generated bio, or previous assistant output is not proof unless the user explicitly accepts it as evidence and its provenance is recorded.
- An unapproved experience must not be used even as a hypothetical first-person line.

## Evidence handling

- Preserve facts, figures, dates, citations, source identity, and uncertainty exactly.
- Classify claims as supported, partially supported, misleading, unsupported, false, or unverified.
- If supplied evidence contradicts a claim, classify it as false relative to that evidence, return an evidence report, and block publication.
- Do not claim to verify employment or metrics without evidence adequate to support the precise wording.

## Voice and phrase controls

- Apply the configured voice profile and platform overlay.
- Enforce banned phrases outside faithful quotations/source excerpts.
- Never change an accurate fact to improve perceived authority, confidence, or emotional impact.
- Do not add corporate buzzwords, hustle language, or generic identity claims.

## HumanWrite-X

- Optional, separately versioned service only.
- Never copy its private prompt or implementation.
- Send only the approved minimum context. Do not send credentials, private messages, or unrelated personal data.
- Verify the returned preservation check and reject unsupported additions.
- Disclose local fallback truthfully; do not claim an uncalled service or TICL execution.

## External actions

- Publishing, commenting, replying, DMs, scheduling, and adding approved experiences require explicit human approval.
- Approval must bind to the exact content or experience-record hash, account where applicable, destination, action, scheduled time where relevant, and approver.
- Any material edit invalidates the approval.
- This plugin has no publisher, scheduler, profile API, or account executor. Never imply that an external action was performed.

## Privacy

- Do not package credentials, tokens, cookies, recovery codes, private correspondence, or unrelated personal data.
- Retain only information needed for a requested voice or evidence record.
