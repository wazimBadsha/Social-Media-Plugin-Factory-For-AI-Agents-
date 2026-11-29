# Research Skill — Dev.to / Hacker News

## Objective

Prepare a compact technical evidence brief for a Dev.to article, Dev.to comment, HN submission, or HN comment.

## Procedure

1. Restate the technical question and scope in one sentence.
2. Extract each material claim. Assign a stable claim ID.
3. Identify primary documentation, specifications, source code, release notes, academic papers, or reproducible measurements that can support or contradict the claim.
4. Record source identity, URL, author/publisher, date, retrieval time (when available), exact claim supported, and source limitations.
5. Classify each claim as `supported`, `partially_supported`, `misleading`, `unsupported`, `false`, or `unverified`.
6. Distinguish what the source says from your interpretation. Avoid treating a README, landing page, or marketing statement as independent benchmark evidence.
7. For performance claims, require benchmark conditions, baseline, workload, environment, samples, raw results, and reproducible procedure. If these are missing, mark the claim unverified and block strong numerical wording.
8. For code claims, inspect the relevant code path and version. Do not state that code executes unless you actually ran it.
9. Return evidence gaps and a publish decision: `clear`, `needs_evidence`, or `blocked`.

## Output

```text
Question:
Scope:
Claims:
Evidence table:
Contradictions:
Unknowns:
Code/version assumptions:
Policy freshness:
Publish decision:
```

## Boundary

This skill does not grant live Dev.to/HN access or guarantee verification. When browsing or source access is unavailable, say that the claim is unverified rather than inventing citations or facts.
