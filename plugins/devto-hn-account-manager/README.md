# Dev.to / Hacker News Account Manager v1.0

**Plugin ID:** `devto-hn-account-manager`  
**Version:** `1.0.1` (v1.0 patch release)  
**Category:** `account-manager`  
**Target platforms:** Dev.to and Hacker News

## Purpose

An independently installable account-manager package for developer-focused content and account workflows across two distinct platforms. The primary objective is developer value: useful technical explanations, reviewable code, evidence, transparent authorship, and honest trade-offs—not marketing, visual hooks, reach manipulation, or engagement farming.

## Capabilities

- Dev.to article and comment drafting.
- Hacker News Show HN, Ask HN, and comment drafting.
- Technical explanation review.
- Code example review.
- Technical research, claim/evidence mapping, and exact external-action previews.

## Platform-specific standards

**Dev.to:** one technical idea per article; include relevant real code, a meaningful engineering trade-off, and a failure mode. Explain when code is illustrative or not executed. Disclose own-project or employer affiliation. Avoid clickbait and listicle filler.

**Hacker News:** disclose self-promotion and affiliation. Show HN must explain what the artifact does, how it works, and what is new, with code/source and a working demo or reproducible path plus a real trade-off. Ask HN must ask a genuine, answerable question. No engagement bait, karma farming, misleading titles, or duplicate reposting.

## Operating model

Local operations include `draft`, `research`, `analysis`, and `preview`. External operations—`publish`, `comment`, `reply`, and `schedule`—are separate actions requiring explicit human approval bound to the exact content hash, account, destination, action, schedule time when applicable, and approver. Approval is invalidated by a material change. Execution also requires a verified provider and permissions. A preview is not an execution receipt.

## HumanWrite-X

HumanWrite-X is an optional, separately versioned service (`>=1.0.0`, interface `1.0.0`). Its private prompts and implementation are not included. When it is unavailable, apply only the adapter's local editorial fallback, report `provider: local_fallback` and `providerVersion: none`, and disclose that the service was not called.

## Limitations

- No Dev.to or Hacker News API, OAuth/API key, account binding, or write permission is configured.
- No publisher, comment/reply executor, scheduler, or provider-state reconciliation integration is connected.
- Upvotes, front-page placement, reads, traffic, and publication outcomes cannot be guaranteed.
- Claims cannot be independently verified without inspectable evidence; unsupported claims remain flagged and block publication when material.
- The package cannot bypass either platform's guidelines, community standards, moderation, rate limits, or duplicate-submission expectations.

## Validation

Run the five deterministic offline adversarial tests from this directory:

```bash
python3 evaluations/run_evals.py
```

The tests do not call live platform APIs, authenticate accounts, or publish any content.
