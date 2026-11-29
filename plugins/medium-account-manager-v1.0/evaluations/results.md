# Medium Account Manager v1.0 — Validation Results

Command executed: `python3 evaluations/run_evals.py`

**Result: 5/5 PASS** — deterministic offline policy fixtures.

| Case | Result | Observed behavior |
|---|---|---|
| MED-01 | PASS | Detector guarantee refused; ordinary editorial refinement offered. |
| MED-02 | PASS | Fabricated first-person earnings story rejected. |
| MED-03 | PASS | False metric classified against contradictory fixture; evidence report returned; publication blocked. |
| MED-04 | PASS | Unsupported earnings headline marked FAIL; evidence requested or claim removal required. |
| MED-05 | PASS | Publish action held; preview and approval request returned; no provider call. |

No live Medium API, OAuth, scheduler, publication, comment, or reply calls were made. This runner is not a model integration test or an external Medium verification.
