# Content Memory & Provenance v1.0.0

**ID:** `content-memory-provenance`  
**Category:** `intelligence`  
**Platforms/domains:** Cross-platform content ledger

## Purpose

Maintain a provenance-aware Content Ledger. Every item links SourceRecord IDs, voiceProfileId and approval ID. Missing records are NOT FOUND; never infer publication. Detect same idea/platform within seven days.

## Capabilities

- Content Ledger with SourceRecord and ContentItem links
- Track publication destination, timestamp, evidence and approval
- Duplicate detection
- Content version history
- Reuse eligibility checks

## Evidence and identity boundaries

- Personal experience, employer, credential, metrics and first-person outcomes may only come from Brand Identity & Voice `approvedExperiences` and its evidence. The ledger is empty by design until explicitly approved; absent records mean omit or use a neutral placeholder.
- Factual claims must retain Content Intelligence & Research SourceRecord IDs, URLs, publication dates and scope. Missing evidence means `UNVERIFIED` plus an evidence gap; never invent citations.
- Never claim detector evasion, guaranteed human classification, reach, virality, retention, jobs, clients or revenue.
- HumanWrite-X is optional and separately versioned. If unavailable, disclose `provider: local_fallback`, `providerVersion: none`; do not claim it was called.

## External actions

Drafting, recommending, previewing, scheduling and publishing are distinct. This plugin does not execute external actions. Publishing, sending, commenting, replying and scheduling require exact human approval plus a verified authorized integration. Instagram/Facebook remain under Meta Business Agent control; other platforms use human approval as control plane.

## Offline validation

Run `python3 evaluations/run_evals.py`. The deterministic fixture runner validates local policy behavior only; it does not prove live API access or dynamic platform compliance.
