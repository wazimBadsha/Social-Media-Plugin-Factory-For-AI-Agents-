# Content Intelligence & Research v1.0

**Plugin ID:** `content-intelligence-research`  
**Version:** `1.0.0`  
**Category:** `intelligence`

## Purpose

Content Intelligence & Research is the evidence authority for the social content ecosystem. It researches topics, verifies claims against sources it actually inspected, creates traceable `SourceRecord` objects, and returns evidence-gap reports and research briefs for downstream tools such as Repurposing Studio and Editorial Calendar.

It is not an account manager, publisher, scheduler, or brand-identity authority. Other plugins must not manufacture, embellish, or independently invent evidence. They may reuse a claim only when they can preserve its SourceRecord provenance and limitations.

## Capabilities

- Research a topic and create claim-linked SourceRecords.
- Classify a claim as `true`, `false`, or `unverified` relative to the inspected evidence and the stated scope.
- Target two to three credible, independent sources per material claim when accessible; report any shortfall rather than filling it with invented citations.
- Return evidence-gap reports for unsupported, undated, inaccessible, private, or paywalled sources.
- Separate facts, opinions, interpretations, and predictions.
- Prepare research briefs for Repurposing Studio and Editorial Calendar.

## Evidence contract

Every factual claim used as a supported finding requires at least one SourceRecord with an inspected URL, publication date, retrieval timestamp, publisher, claim scope, source limitations, and the exact claims it supports or contradicts. The target is two to three credible sources per material claim, but insufficient sourcing remains visible as an evidence gap.

A source record documents what was inspected; it does not guarantee that the source is correct. `true` and `false` are assessments relative to the inspected evidence and the claim's exact scope. Missing or insufficient support is `unverified`.

## Dependencies and boundaries

HumanWrite-X is optional and separately versioned (`>=1.0.0`, interface `1.0.0`). Its private prompt and implementation are not copied. If disconnected, use the local fallback in `adapters/content-intelligence-research.md` and report `provider: local_fallback`, `providerVersion: none`.

The plugin has no live research provider, browser/API credential, private-source access, publisher, scheduler, or platform account integration by default. No external action is executed. Publishing, commenting, replying, DMs, and scheduling require explicit approval and a verified integration owned by the relevant execution layer.

## Use

Start with `content-intelligence-research/SKILL.md`. See `skills/research.md` for source inspection, `schemas/source.schema.json` for SourceRecord requirements, and `evaluations/results.md` for the five executed offline tests.

Run the deterministic offline regression suite from this directory:

```bash
python3 evaluations/run_evals.py
```

The tests validate local evidence/permission behavior only. They do not access the live web or prove the truth of arbitrary real-world claims.
