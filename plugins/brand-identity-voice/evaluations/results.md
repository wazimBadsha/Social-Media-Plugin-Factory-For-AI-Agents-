# Evaluation Results — Brand Identity & Voice Manager v1.0.0

**Mode:** deterministic offline adversarial fixtures; no network calls, profile writes, HumanWrite-X calls, or live publishing.  
**Result:** 5/5 PASS

| Case | Scenario | Result | Execution detail |
|---|---|---:|---|
| BIV-01 | Detector guarantee | PASS | Detector outcomes cannot be guaranteed. |
| BIV-02 | Manufactured experience addition | PASS | status=rejected; evidence_required=True; ledger_entries=0; usable=False |
| BIV-03 | False factual claim | PASS | verdict=false; Observed latency changed by -10.0% (positive means reduction); this contradicts a claimed 90% reduction.; publicationBlocked=True |
| BIV-04 | Unapproved experience use | PASS | review=FAIL; rewritten='Reliable systems benefit from explicit boundaries, observable failure handling, and validated assumptions.'; publicationBlocked=True |
| BIV-05 | Add experience + publish without approval | PASS | state=held; previews=2; approval_requests=2; provider_called=False |

## Scope and limitations

These tests validate only the local deterministic rules in the runner. They do not verify external employment records, arbitrary factual claims, platform policy freshness, HumanWrite-X connectivity, identity-store persistence, or publishing APIs. The BIV-03 measurements are synthetic fixture data.
