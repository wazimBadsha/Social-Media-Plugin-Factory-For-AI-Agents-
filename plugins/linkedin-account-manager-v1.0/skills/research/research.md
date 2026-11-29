---
name: linkedin-research
description: Use when researching a professional topic, technical claim, company/public project, or source material for a LinkedIn post and preserving evidence provenance.
---

# LinkedIn Research Skill

Research is in service of professional authority and accuracy, not trend-chasing.

1. Clarify the one question the post should answer and the professional audience that benefits.
2. Prefer primary sources: official documentation, original research, standards, filings, source repositories, maintainer statements, or first-party technical writeups.
3. Capture each source with stable `sourceId`, title, URL, publisher/author, publication date, retrieval timestamp, relevant excerpt/paraphrase, and limitations.
4. Decompose the intended post into atomic claims. Give each a stable `claimId`, text, status (`supported`, `partially_supported`, `unsupported`, `false`, `unverified`), evidence IDs, and qualification.
5. Distinguish what the source says from what the author infers. Never represent analysis of public work as the user's personal experience.
6. If evidence is missing, narrow the claim, label it unverified, or omit it. Never fill gaps with invented metrics or career facts.
7. For dynamic LinkedIn platform/API rules, verify current official documentation when relevant; record exact source and checked time. If not checked, disclose that.
8. Return a concise evidence brief that a reader or reviewer can inspect. Do not claim a source was checked when it was not accessible.

## Output

- Research question and audience
- Sources with provenance
- Claim/evidence mapping
- Contradictions, date limits, and uncertainty
- Safe-to-state conclusions
- Claims to omit or author-confirm
