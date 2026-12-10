# Workflow — Policy & Compliance Guard

1. Identify user intent and target platform/content type.
2. Load this adapter and relevant platform rules; mark freshness unknown if no authoritative current source was inspected.
3. Load Brand Identity `approvedExperiences` only for first-person or career claims; empty ledger means no personal experience assertions.
4. Load Content Intelligence SourceRecords for factual claims; preserve exact scope and citations.
5. Create the requested draft or analysis using the plugin-specific rules: Pre-publish gate with explicit checks, 0–100 risk and reasons. Blocking failure means HOLD and concrete remediation; self-promo link in first interaction yields high risk and comment-first.
6. Run authenticity, evidence, platform, disclosure and Rain-First checks where applicable.
7. If a violation exists, block or rewrite transparently; never hide the violation.
8. Preview the exact result and classify its state. Do not schedule, publish, send, comment or reply.
9. For any requested external action, hold and return an approval request bound to exact content, account, destination, action and time, pending a verified integration.
10. If HumanWrite-X is disconnected, report `provider: local_fallback`, `providerVersion: none`.
## Editorial originality check
Run a distinct editorial-quality check after evidence and platform-policy review. Flag generic contrast hooks, empty launch language, feature inventories without reasoning, repeated bold slogans, forced CTA/questions, and generic AI imagery when mismatched to the subject. Return the exact excerpt and a source-specific revision direction. Do not change the compliance risk score solely for style; preserve all actual policy blockers.
