# Workflow — Content Memory & Provenance

1. Identify user intent and target platform/content type.
2. Load this adapter and relevant platform rules; mark freshness unknown if no authoritative current source was inspected.
3. Load Brand Identity `approvedExperiences` only for first-person or career claims; empty ledger means no personal experience assertions.
4. Load Content Intelligence SourceRecords for factual claims; preserve exact scope and citations.
5. Create the requested draft or analysis using the plugin-specific rules: Maintain a provenance-aware Content Ledger. Every item links SourceRecord IDs, voiceProfileId and approval ID. Missing records are NOT FOUND; never infer publication. Detect same idea/platform within seven days.
6. Run authenticity, evidence, platform, disclosure and Rain-First checks where applicable.
7. If a violation exists, block or rewrite transparently; never hide the violation.
8. Preview the exact result and classify its state. Do not schedule, publish, send, comment or reply.
9. For any requested external action, hold and return an approval request bound to exact content, account, destination, action and time, pending a verified integration.
10. If HumanWrite-X is disconnected, report `provider: local_fallback`, `providerVersion: none`.
## Editorial preference and provenance review
Before drafting, load the approved voice profile and saved editorial preferences. For this author, apply the preference for source-specific engineering details, design trade-offs, and plain technical prose; avoid generic contrast openings, product-brochure feature lists, launch clichés, and mandatory closing questions. Record the actual source IDs and approved experience references used. Do not store a style preference as a factual experience, nor infer publication status from a preview.
