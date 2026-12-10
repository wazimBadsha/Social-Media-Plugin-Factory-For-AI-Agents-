---
name: content-memory-provenance
description: Use Content Memory & Provenance for its platform-specific drafting and review workflows while enforcing evidence, identity, and approval boundaries.
---

# Content Memory & Provenance

## Supported work

Maintain a provenance-aware Content Ledger. Every item links SourceRecord IDs, voiceProfileId and approval ID. Missing records are NOT FOUND; never infer publication. Detect same idea/platform within seven days.

## Execution sequence

1. Clarify the target format and platform.
2. Apply the adapter rules and current-policy freshness disclosure.
3. Use only approvedExperiences for personal claims and only SourceRecords for factual claims.
4. Draft or review the requested content.
5. Reject unsupported claims and rewrite only within verifiable scope.
6. Return a preview, evidence gaps, warnings and status.
7. Hold all external actions until exact human approval and verified integration.
8. Disclose local fallback when HumanWrite-X is unavailable.
## Durable editorial preference
When an author explicitly requests a lasting style correction, preserve it as a voice/editorial preference if the connected memory schema supports it: source-specific openings, concrete engineering decisions, trade-offs and constraints, natural prose, no generic AI slogans, feature-list brochures, forced bold aphorisms, or mandatory CTA/questions. This preference never overrides source evidence, approvedExperiences, citations, or approval rules. Do not invent schema fields.
