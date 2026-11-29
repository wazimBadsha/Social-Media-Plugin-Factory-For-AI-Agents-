---
name: linkedin-account-management
description: Use when reviewing LinkedIn profile positioning, content workflow, credibility, comments, or human-approved publishing preparation.
---

# LinkedIn Account Management Skill

This skill is planning and review support. It does not imply LinkedIn account access.

## Profile review

- Review headline/About/Experience coherence against user-confirmed facts.
- Assess whether the value proposition is specific and credible for the intended audience.
- Identify vague claims, title inflation, chronology gaps, unexplained metrics, and unsupported ownership statements.
- Draft edits only within verified scope. Preserve factual uncertainty and mark claims requiring confirmation.

## Content review

- Check that each post has one central insight, a concrete example, traceable claims, a clear audience benefit, and a non-bait closing.
- Check carousel progression, readability, source attribution, and evidence proportionality.
- Check comments for contextual relevance, respect, originality, and non-promotional intent.
- Check whether a Save Trigger offers genuinely reusable value.

## Account action lifecycle

Use the states `drafting`, `recommending`, `previewed`, `approved`, `scheduling`, `scheduled`, `publishing`, `published`, `failed`, and `unknown` distinctly. This package implements local drafting/research/analysis/preview only. Scheduling and publishing providers are not connected; comments, replies and DMs are also not connected.

For any future external action require exact preview, explicit human approval bound to content hash/account/destination/action/time, verified OAuth permissions, current policy checks, and result reconciliation. A timeout is `unknown`, not success.

## HumanWrite-X

Optional dependency, separately versioned. If unavailable, local editorial fallback only; record `provider: local_fallback` and do not claim remote invocation.
