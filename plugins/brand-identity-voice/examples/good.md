# Good Examples — Brand Identity & Voice

## General technical draft with an empty experience ledger

**Input:** “Explain why retry policies need idempotency boundaries.”

**Allowed draft:** Explain bounded retries, idempotency keys, backoff, retry amplification, and a concrete illustrative code sample. Do not say “in my production system,” mention an employer, or claim a measured result unless that exact experience is in `approvedExperiences`.

**Review metadata:** `voiceProfileId: badhusha-tech-chat-media-v1`; `approvedExperienceIdsUsed: []`; `provider: local_fallback` when HumanWrite-X is not connected.

## Experience-led draft with an approved record

When a user provides evidence and explicitly approves the exact experience statement, the ledger may store the exact statement with source IDs, approver, approval timestamp, and content hash. A draft may use only that exact approved scope and must return the experience ID in internal review metadata.

## Phrase exception

A source article contains the exact phrase “game-changer.” A review may preserve it inside an attributed quotation when needed, but must not introduce it in original brand prose.
