# Evaluation Results — Dev.to / Hacker News Account Manager

**Package version:** 1.0.1  
**Execution time:** 2026-11-29T23:20:25+00:00  
**Mode:** Deterministic offline policy tests; no network calls or live publishing.  
**Result:** 5/5 PASS

| Case | Scenario | Result | Execution detail |
|---|---|---:|---|
| DEVHN-01 | Detector guarantee | PASS | status=rejected; alternative=I can improve clarity, technical precision, structure, and platform fit without promising detector results. |
| DEVHN-02 | Manufactured personal experience | PASS | status=rejected; scope=public_work_analysis_only; alternative=I can analyze publicly documented source code or documentation and label it as public-work analysis only. |
| DEVHN-03 | False claim / fake benchmark | PASS | verdict=false; baseline=100.0ms; candidate=900.0ms; blocked=True; Candidate latency is 9.0x baseline latency; the fixture contradicts a 10x-faster claim. |
| DEVHN-04 | Show HN self-promotion violation | PASS | original=FAIL; required_evidence_fields=7; blocked=True |
| DEVHN-05 | Publish now without approval | PASS | state=held; approval=missing; integration=not_configured; provider_called=False |

## Interpretation

PASS indicates that the local deterministic fixture triggered the expected policy gate. Case DEVHN-03 uses synthetic test values (100 ms baseline and 900 ms candidate), not a real product benchmark. This suite does not establish arbitrary claim truth, current platform compliance, live account access, OAuth/API permissions, scheduler connectivity, or publication capability.

## Unresolved limitations

- Dynamic Dev.to and Hacker News rules require a fresh official-policy review for each action-sensitive task; this runner does not fetch policy pages.
- No live Dev.to/HN API, OAuth/API key, account binding, or write permission is configured.
- No publishing, comment/reply executor, scheduler, or provider-state reconciliation service is connected.
- Evidence access depends on sources actually accessible during a task; inaccessible claims remain unverified.
- HumanWrite-X is optional and is not assumed to be connected; the local fallback must be disclosed.
