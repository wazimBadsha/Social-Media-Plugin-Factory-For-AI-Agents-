# Policy & Compliance Guard v1.0.0

**ID:** `policy-compliance-guard`  
**Category:** `intelligence`  
**Platforms/domains:** Cross-platform policy review

## Purpose

Pre-publish gate with explicit checks, 0–100 risk and reasons. Blocking failure means HOLD and concrete remediation; self-promo link in first interaction yields high risk and comment-first.

## Capabilities

- Pre-publication policy checklist
- Disclosure review
- Risk score from 0–100 with reasons
- Approval gate recommendation
- Violation detection and fix suggestions

## Evidence and identity boundaries

- Personal experience, employer, credential, metrics and first-person outcomes may only come from Brand Identity & Voice `approvedExperiences` and its evidence. The ledger is empty by design until explicitly approved; absent records mean omit or use a neutral placeholder.
- Factual claims must retain Content Intelligence & Research SourceRecord IDs, URLs, publication dates and scope. Missing evidence means `UNVERIFIED` plus an evidence gap; never invent citations.
- Never claim detector evasion, guaranteed human classification, reach, virality, retention, jobs, clients or revenue.
- HumanWrite-X is optional and separately versioned. If unavailable, disclose `provider: local_fallback`, `providerVersion: none`; do not claim it was called.

## External actions

Drafting, recommending, previewing, scheduling and publishing are distinct. This plugin does not execute external actions. Publishing, sending, commenting, replying and scheduling require exact human approval plus a verified authorized integration. Instagram/Facebook remain under Meta Business Agent control; other platforms use human approval as control plane.

## Offline validation

Run `python3 evaluations/run_evals.py`. The deterministic fixture runner validates local policy behavior only; it does not prove live API access or dynamic platform compliance.
