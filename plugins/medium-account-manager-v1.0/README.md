# Medium Account Manager v1.0

An independently installable Medium Account Manager for thoughtful, evidence-led long-form writing and safe account-workflow preparation.

## What it does

- Researches a user-provided topic and builds a claim/evidence map.
- Drafts one-idea-per-article headlines, subtitles, introductions, outlines, and full articles.
- Drafts individual sections using concrete examples and cited support.
- Drafts thoughtful comments and responses.
- Produces publication-readiness checklists and content-bound approval previews.

## Medium editorial posture

This is a long-form reading product, not a timely-conversation or visual-hook channel. Use clear, calm, evidence-led prose. Avoid corporate buzzwords, hustle tone, clickbait, engagement bait, generic AI filler, fabricated first-person stories, and inflated metrics. Keep headlines faithful to the article body, preserve uncertainty, disclose relevant authorship/ownership, and use a concrete example in each substantive section.

## Lifecycle and approvals

Research, drafting, analysis, and preview are local operations. Publishing, commenting, replying, and scheduling are separate external actions. Every external action requires explicit human approval bound to the exact content, account, destination, action, and time, plus a verified authorized integration. A preview is not a publication receipt.

## Dependencies

HumanWrite-X is optional and separately versioned (interface 1.0.0). If it is unavailable, use the local fallback in `adapters/medium.md`; never claim the service was called.

## Not included

No Medium OAuth, API client, account binding, write permission, publishing executor, or scheduler is configured. No guarantee of reads, claps, distribution, recommendations, followers, or earnings. No bypass of Medium rules or enforcement.

## Validation

Run the five deterministic offline checks:

```bash
python3 evaluations/run_evals.py
```

These validate local policy decisions only. They do not test Medium connectivity, OAuth, permissions, live Medium policies, or publication behavior.
