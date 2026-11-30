---
name: analytics-lab
description: Use Analytics Lab for its platform-specific drafting and review workflows while enforcing evidence, identity, and approval boundaries.
---

# Analytics Lab

## Supported work

Analyze only user-supplied analytics exports or numbers. Missing values are MISSING; observed and inferred values stay separate; anomaly flags require a stated baseline.

## Execution sequence

1. Clarify the target format and platform.
2. Apply the adapter rules and current-policy freshness disclosure.
3. Use only approvedExperiences for personal claims and only SourceRecords for factual claims.
4. Draft or review the requested content.
5. Reject unsupported claims and rewrite only within verifiable scope.
6. Return a preview, evidence gaps, warnings and status.
7. Hold all external actions until exact human approval and verified integration.
8. Disclose local fallback when HumanWrite-X is unavailable.
