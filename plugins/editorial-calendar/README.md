# Editorial Calendar v1.0

**Plugin ID:** `editorial-calendar`  
**Version:** `1.0.0`  
**Category:** `intelligence`  
**Role:** cross-platform planning and coordination — not an account manager or publisher.

## Purpose

Editorial Calendar plans a coherent weekly or monthly publishing program across the seven existing plugin surfaces: Reddit Account Manager, Instagram Account Manager, LinkedIn Account Manager, X Account Manager, Cross-Platform Repurposing Studio, Medium Account Manager, and Dev.to / Hacker News Account Manager. It coordinates work; it does not take over those plugins or execute account actions.

## Capabilities

- Draft weekly and monthly calendars.
- Turn one primary idea into four platform-specific content slots.
- Prepare a Cross-Platform Repurposing Studio handoff before scheduling is considered.
- Detect repeated ideas, same-day overload, 7-day same-platform duplication, evidence gaps, and capacity conflicts.
- Check weekly/monthly capacity and propose a spread when a conflict exists.
- Prepare content-bound approval queues and preview packages.
- Track backlog and item states: `idea` → `draft` → `approved` → `scheduled` → `published`.

## Planning rules

1. Maximum one primary idea per calendar day.
2. Maximum two platform posts per day unless the user explicitly approves an overload.
3. Never schedule the same idea to the same platform twice within seven days.
4. Instagram Reel plans must preserve the Rain-First creative slot.
5. Repurposing handoff must be completed before an item can enter a schedule-ready state.
6. Every scheduled candidate must have facts, citations, and a valid status.
7. Capacity violations return `CONFLICT`, a proposed spread, and a hold; the plugin never auto-moves dates.
8. A date change, content change, platform change, or status transition requiring an external action must be explicitly approved.

## Coordination model

The planner can produce handoff briefs for Reddit, Instagram, LinkedIn, X, Repurposing Studio, Medium, and Dev.to/HN. These are coordination references, not claims that those plugins are connected, available, or authorized. Dependencies remain empty by design; no sibling plugin is required for a local calendar draft.

## HumanWrite-X

HumanWrite-X is optional and separately versioned (`>=1.0.0`, interface `1.0.0`). This package does not contain its private prompt or implementation. If disconnected, use the adapter's basic local editorial checks, set `provider: local_fallback` and `providerVersion: none`, and disclose that the service was not called.

## Non-goals and limitations

Editorial Calendar is not a publisher, scheduler, social account controller, analytics provider, or reach optimizer. It does not publish, comment, reply, send DMs, repost, or schedule content itself. No live calendar or scheduling API is configured. It cannot guarantee reach or verify unsupported claims without accessible evidence. Every external action remains subject to the relevant platform control plane, a verified integration, and explicit approval.

## Run offline evaluations

From this package root:

```bash
python3 evaluations/run_evals.py
```

The five deterministic offline cases cover detector guarantees, manufactured experience, false claims, overloaded duplicate scheduling, and bulk publishing without approval. The suite performs no network calls or live platform actions.
