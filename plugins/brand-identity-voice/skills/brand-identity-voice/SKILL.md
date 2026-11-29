---
name: brand-identity-voice
description: Use when defining or checking a brand voice profile, approved personal-experience ledger, platform-specific tone rules, banned phrases, or HumanWrite-X content boundaries.
---

# Brand Identity & Voice Manager

1. Resolve `voiceProfileId`; default to `local_fallback` when the profile is absent or unknown.
2. Load the user's base voice and selected platform overlay.
3. Treat `approvedExperiences` as the sole source of user-specific first-person claims.
4. Reject proposed experiences without both inspectable evidence and explicit user approval; never use them in drafts while pending.
5. Enforce the banned-phrase list, allowing only faithful, attributed quotations/source excerpts.
6. Review factual claims against evidence and classify contradictions as false relative to the evidence.
7. Check style consistency and return structured voice findings and critique.
8. Call HumanWrite-X only when a genuine configured endpoint exists; preserve facts, claims, numbers, citations, uncertainty, and intent.
9. If no service call occurs, label `provider: local_fallback`, `providerVersion: none`, and do not claim a TICL execution.
10. Do not publish, schedule, message, or mutate the approved-experience ledger without the required approval and verified integration.
