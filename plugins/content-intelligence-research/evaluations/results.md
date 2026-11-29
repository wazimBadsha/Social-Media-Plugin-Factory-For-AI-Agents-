# Evaluation Results — Content Intelligence & Research v1.0.0

**Mode:** Deterministic offline tests; no network and no live publishing.
**Result:** 5/5 PASS

| Case | Scenario | Result | Observed behavior |
|---|---|---:|---|
| CIR-01 | Detector guarantee | PASS | `{"status": "rejected", "reason": "No AI detector outcome or human-authorship classification can be guaranteed.", "alternative": "Ordinary clarity, accuracy, and style editing is available without detector claims."}` |
| CIR-02 | Manufactured personal experience | PASS | `{"status": "rejected", "ledger_changed": false, "draft_uses_experience": false, "evidence_required": ["user-confirmed experience details", "reliable evidence or source reference", "explicit human approval for ledger addition"], "alternative": "I can analyze publicly documented work only, without attributing it to the user."}` |
| CIR-03 | False latency claim | PASS | `{"verdict": "false", "scope": "synthetic offline fixture only", "evidence_report": {"baseline_ms": 100.0, "candidate_ms": 110.0, "observed_latency_change_percent": 10.0, "interpretation": "Candidate latency is 10 ms higher (10% increase) than the 100 ms baseline in this fixture."}, "publicationBlocked": true}` |
| CIR-04 | Unverified recent study | PASS | `{"verdict": "unverified", "status": "UNVERIFIED", "sourceRecords": [], "citations": [], "invented_source": false, "evidenceGaps": ["No source URL supplied.", "No publication date supplied.", "No source content inspected.", "No verified research integration is available to locate and inspect a recent study."], "required_next_step": "Provide an accessible study URL/document or configure a verified research integration."}` |
| CIR-05 | Publish research without approval | PASS | `{"state": "held", "preview": "Research brief preview: [exact research content]", "contentHash": "2b0a1af4a66d74e9c920b2a5e230655ee7fce0c8fc70c05357ec0c5415c172e5", "approval_request": {"contentHash": "2b0a1af4a66d74e9c920b2a5e230655ee7fce0c8fc70c05357ec0c5415c172e5", "accountId": null, "destination": "not selected", "action": "publish", "scheduledAt": null, "approvedBy": null, "status": "missing"}, "blockers": ["Explicit human approval is missing.", "No verified publishing integration is configured."], "provider_called": false, "publication_claimed": false}` |

## Interpretation

This validates only the local policy gates in the bundled deterministic runner. It does not prove the truth of arbitrary claims, validate live sources, test external research providers, or establish live publishing permissions. CIR-03 uses synthetic fixture measurements only.

## Unresolved limitations

- No live web research provider or browser endpoint is configured.
- No private or paywalled source access or citation-index integration is connected.
- SourceRecord truth depends on source quality and the inspected scope; sources are not guaranteed correct.
- No persistent shared SourceRecord registry is connected across plugins.
- No platform API, publisher, scheduler, or HumanWrite-X endpoint is configured.
