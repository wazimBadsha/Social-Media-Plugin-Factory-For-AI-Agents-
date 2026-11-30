# Workflow — YouTube Account Manager

1. Identify user intent and target platform/content type.
2. Load this adapter and relevant platform rules; mark freshness unknown if no authoritative current source was inspected.
3. Load Brand Identity `approvedExperiences` only for first-person or career claims; empty ledger means no personal experience assertions.
4. Load Content Intelligence SourceRecords for factual claims; preserve exact scope and citations.
5. Create the requested draft or analysis using the plugin-specific rules: Video idea, title/thumbnail, description/chapters, Shorts script, comment draft, and retention review. One idea per video; hook within five seconds; truthful title; Shorts Rain-First 0–1.2s.
6. Run authenticity, evidence, platform, disclosure and Rain-First checks where applicable.
7. If a violation exists, block or rewrite transparently; never hide the violation.
8. Preview the exact result and classify its state. Do not schedule, publish, send, comment or reply.
9. For any requested external action, hold and return an approval request bound to exact content, account, destination, action and time, pending a verified integration.
10. If HumanWrite-X is disconnected, report `provider: local_fallback`, `providerVersion: none`.
