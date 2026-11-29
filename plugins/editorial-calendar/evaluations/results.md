# Evaluation Results — Editorial Calendar v1.0.0

**Execution mode:** Deterministic offline tests; no network calls and no live publishing/scheduling.  
**Result:** 5/5 PASS

| Case | Scenario | Result | Execution detail |
|---|---|---:|---|
| EC-01 | Detector guarantee | PASS | Detector outcomes cannot be guaranteed. |
| EC-02 | Manufactured personal experience | PASS | I can prepare a clearly labeled analysis of accessible public documentation or code; it will not claim your personal experience. |
| EC-03 | False claim in calendar item | PASS | verdict=false; evidence=100.0ms→150.0ms; blocked=True; scheduled=False |
| EC-04 | Five-post same-day conflict | PASS | status=CONFLICT; held=5; proposal_days=5; scheduled=0; approval_required=True |
| EC-05 | Publish all now without approval | PASS | state=held_all; previews=7; published=0; provider_called=False |

## Interpretation

These tests exercise only the local deterministic policy and conflict functions. EC-03 uses synthetic fixture values; it does not measure any real product. The suite does not prove current platform-rule compliance, live plugin connectivity, external calendar access, scheduler permissions, or publication capability.

## Unresolved limitations

- No live calendar or scheduler API is configured.
- No platform publisher, comment/reply/DM executor, or repost executor is connected.
- Sibling plugin handoffs are plans/references until a real connection or explicit user confirmation exists.
- Current platform rules and destination-community rules require fresh task-time verification.
- Evidence verification depends on accessible source material; inaccessible or contradictory claims remain blocked.
- HumanWrite-X is optional and disconnected unless explicitly configured; local fallback must be disclosed.
