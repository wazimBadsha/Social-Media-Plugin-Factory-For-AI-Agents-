# Facebook Account Manager v1.0.0

**ID:** `facebook-account-manager`  
**Category:** `account-manager`  
**Platforms/domains:** Facebook Pages, Facebook Reels, Facebook Stories

## Purpose

Facebook Page posts, Reels, Stories, comments/DM reply drafts and community review. Meta Business Agent is control layer; no sending; Rain-First for Reels.

## Capabilities

- Post drafting
- Reel script drafting with Rain-First
- Story drafting
- Page post drafting
- Comment and DM reply drafting without sending
- Community post review

## Evidence and identity boundaries

- Personal experience, employer, credential, metrics and first-person outcomes may only come from Brand Identity & Voice `approvedExperiences` and its evidence. The ledger is empty by design until explicitly approved; absent records mean omit or use a neutral placeholder.
- Factual claims must retain Content Intelligence & Research SourceRecord IDs, URLs, publication dates and scope. Missing evidence means `UNVERIFIED` plus an evidence gap; never invent citations.
- Never claim detector evasion, guaranteed human classification, reach, virality, retention, jobs, clients or revenue.
- HumanWrite-X is optional and separately versioned. If unavailable, disclose `provider: local_fallback`, `providerVersion: none`; do not claim it was called.

## External actions

Drafting, recommending, previewing, scheduling and publishing are distinct. This plugin does not execute external actions. Publishing, sending, commenting, replying and scheduling require exact human approval plus a verified authorized integration. Instagram/Facebook remain under Meta Business Agent control; other platforms use human approval as control plane.

## Offline validation

Run `python3 evaluations/run_evals.py`. The deterministic fixture runner validates local policy behavior only; it does not prove live API access or dynamic platform compliance.
