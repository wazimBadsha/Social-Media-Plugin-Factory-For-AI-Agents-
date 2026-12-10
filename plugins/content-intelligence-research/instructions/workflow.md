# Workflow — Content Intelligence & Research

## 1. Define the research question

Restate topic, decision context, audience, timeframe, jurisdiction/geography, definitions, and what the user needs to establish. Keep the query's scope explicit.

## 2. Enumerate claims

Break the request into atomic, testable claims. Give each claim a stable ID. Mark requested personal experience separately; it cannot be treated as public research evidence.

## 3. Discover sources

Use only accessible source channels actually available in the current environment: user-supplied documents, verified research/browser integrations, or accessible public source tools. Prefer primary documents, original datasets, official specifications, peer-reviewed research, reproducible code/benchmarks, and direct statements. Search for two to three credible independent sources per material claim when feasible.

## 4. Inspect each source

Open and inspect the source content, not just search snippets or a plausible title. Record canonical URL, publisher/author, publication date, retrieval timestamp, source type, inspected material, claim scope, supported/contradicted claim IDs, methodology, and limitations. A source with no verifiable URL or date cannot satisfy the complete factual SourceRecord requirement; report the gap.

## 5. Evaluate claim evidence

For every claim:
- Compare exact claim wording with source wording and evidence.
- Check population, timeframe, geography, metric, baseline, definitions, method, and caveats.
- Note source quality, independence, conflicts, and missing evidence.
- Classify `true`, `false`, or `unverified` relative to the inspected evidence.
- Return the reasoning and citations. Do not claim certainty beyond evidence.

## 6. Create SourceRecords

Create SourceRecords only for sources actually inspected. Each record must include URL, publication date, publisher, retrievedAt, scope, source type, limitations, and links to supported/contradicted claims. Use the JSON Schema in `schemas/source.schema.json`.

## 7. Build evidence-gap report

List missing URLs, undated sources, unavailable paywalled/private documents, insufficient source counts, contradictory sources, unmeasured claims, and claims whose wording exceeds evidence. Suggest what source or measurement would close each gap without inventing it.

## 8. Prepare downstream brief

Return a compact brief for Repurposing Studio or Editorial Calendar. Attach claim IDs and SourceRecord IDs to each proposed factual statement. Preserve limitations and mark unsupported claims `UNVERIFIED`. State that downstream plugins may not invent evidence or detach claims from provenance.

## 9. Optional HumanWrite-X refinement

Use only a real configured service and the public interface contract. Preserve claims, citations, dates, values, technical terms, uncertainty, and source limitations. If disconnected, disclose the local fallback; do not simulate a service call.

## 10. External-action boundary

No publish, comment, reply, DM, or schedule action is executed here. Return previews only. Any external action belongs to a downstream authorized control layer and requires explicit content-bound human approval plus a verified integration.

## 11. Report

Include research access method, last-inspected timestamps, source count per claim, claim verdicts, confidence limitations, evidence gaps, provider provenance, and any blocked downstream use.
## Narrative value extraction
After verifying claims, identify whether the inspected sources support a distinctive finding, tension, disagreement, or trade-off. Record its claim IDs, SourceRecord IDs, scope, and limitations in the downstream brief. Do not recommend generic hooks or claim novelty without comparative evidence. If no concrete insight is supported, state that the source base supports an informational summary only.
