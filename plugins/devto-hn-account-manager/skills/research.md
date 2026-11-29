# Research Skill — Dev.to / Hacker News

Build a compact, inspectable technical evidence brief before drafting claims that depend on external facts.

1. State the technical question and scope in one sentence.
2. Extract material claims and assign stable claim IDs.
3. Prefer primary sources: official documentation, specifications, source code, release notes, reproducible benchmarks, or peer-reviewed research where relevant.
4. For each source, record URL, title, publisher, publication date when available, retrieval timestamp, source type, supported claims, and limitations.
5. Classify each claim as `supported`, `partially_supported`, `misleading`, `unsupported`, `false`, or `unverified`.
6. Keep user-provided facts, source-derived facts, inference, and assumptions distinct.
7. For benchmark claims, capture baseline, candidate, workload, environment, measurement method, sample size/repetitions, raw results, and uncertainty. If missing, mark the claim unverified and block strong comparative wording.
8. When a supplied source contradicts a claim, produce an evidence report and mark the claim false relative to that evidence.
9. Review current official Dev.to/HN rules only when actual access is available; record checked time and access status. Never claim a page was reviewed if it was not.
10. Do not invent first-person usage, project ownership, test execution, or citations. When personal experience is unsupported, offer public-work analysis only.
