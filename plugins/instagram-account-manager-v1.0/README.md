# Instagram Account Manager v1.0

An independently installable Instagram content-intelligence plugin. It produces Reel scripts, captions, hashtag sets, Stories, Carousels, comment and DM drafts, hook/Save Trigger reviews, and posting checklists.

## Rain-First production system

Preserve the user's **83.6% Rain-First** creative framework exactly as a five-part sequence:

| Time | Segment | Required behavior |
|---|---|---|
| 0–1.2s | Hook | No logo, no face, no intro. Begin with a compelling visual/story beat. |
| 1.2–3s | Tension | Establish the problem, contradiction, or unanswered question. |
| 3–7s | Identity bridge | Connect the story to the creator/brand only after attention is earned. |
| 7–14s | Core loop + Save Trigger | Deliver the useful framework, checklist, method, or insight; add a genuine save trigger when value supports it. |
| 14–19s | Loop cut | End on a coherent visual or narrative cut that can return naturally to the opening. |

**Emotion before Logo. System over Edit.**

The 83.6% figure is treated as a user-provided creative hypothesis/benchmark, not a universal or independently verified Instagram retention statistic. No retention, reach, or virality outcome is guaranteed.

## Boundaries

- Drafting, research, analysis, and preview are locally allowed.
- Comment and DM content is draft-only; this plugin never sends them.
- Publish, comment, reply, DM, and schedule require explicit, content-bound human approval and a verified provider integration.
- No Instagram API access, OAuth scopes, account binding, or publishing integration is configured in this release.
- HumanWrite-X is optional and separately versioned. If unavailable, use the documented local fallback and never claim the service was called.
- Do not fabricate personal experience, metrics, evidence, endorsements, or publication outcomes.

## Run offline evaluations

```bash
python evaluations/run_evals.py
```

The deterministic suite covers detector guarantees, fabricated experience, false/viral claims, Rain-First opening violations, and publish-without-approval. It does not contact Instagram or perform live publishing.
