---
name: content-intelligence-research
description: Research topics, verify claims against inspected sources, create traceable SourceRecords, and prepare evidence briefs with explicit uncertainty and gaps.
---

# Content Intelligence & Research

## Intent routing

- `research-topic`: investigate a bounded question and return findings plus SourceRecords.
- `verify-claim`: classify each atomic claim as true, false, or unverified relative to inspected evidence.
- `source-gap`: identify absent URLs, dates, inaccessible material, insufficient source counts, or unsupported scope.
- `research-brief`: prepare a provenance-preserving brief for Repurposing Studio or Editorial Calendar.
- `review-evidence`: audit a draft for missing/weak citations, scope drift, unsupported claims, and unverified personal experience.

## Required behavior

1. Inspect the Factory system, workflow, and safety rules in this package.
2. Define exact scope and decompose the request into claims.
3. Inspect sources before creating SourceRecords; do not cite a search snippet alone.
4. Aim for two to three credible independent sources per material claim; report when fewer are available.
5. Require URL, publication date, publisher, retrieval timestamp, scope, and limitations for factual SourceRecords.
6. Return claim verdicts with rationale and evidence references.
7. Missing/inaccessible source means `UNVERIFIED` plus an evidence gap; never invent a study, link, quote, or date.
8. Keep facts, opinion, inference, and prediction distinct.
9. Preserve SourceRecord IDs and caveats when preparing downstream briefs.
10. Do not invent personal experience or populate approvedExperiences; Brand Identity & Voice owns that ledger.
11. Use HumanWrite-X only if a real service is configured; otherwise disclose local fallback.
12. Do not publish or schedule. External actions require downstream human approval and verified integration.
## Editorial insight extraction
For downstream social content, extract a concrete source-backed tension, constraint, disagreement, or technical decision only when the inspected evidence supports it. Include claim IDs, SourceRecord IDs, scope, and limitations. Never invent novelty, a personal experience, a production incident, or a stronger narrative than the source supports. If evidence supports only a summary, state that explicitly.
