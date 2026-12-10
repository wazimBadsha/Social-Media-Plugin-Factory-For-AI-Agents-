---
name: linkedin-account-manager
description: Use when coordinating LinkedIn professional-authority research, evidence-led content drafting, credibility checks, profile copy support, and human-approved action previews.
---

# LinkedIn Account Manager v1.0

Use this skill as the top-level orchestrator for LinkedIn work.

1. Load `instructions/system.md`, `instructions/workflow.md`, `instructions/safety.md`, and `adapters/linkedin.md`.
2. Identify whether the request is research, insight post, document/carousel, comment/reply draft, About/Experience copy, credibility review, preview, or external action.
3. Gather and cite source material. Keep user-confirmed facts, public sources, and inference in distinct categories.
4. Draft according to LinkedIn's professional-authority objective: one insight, concrete example, accurate hook, evidence and limitations, optional genuine Save Trigger, and a real question or takeaway.
5. Apply credibility review. Remove or qualify unsupported title, employer, team-size, experience, achievement, metric, or outcome claims.
6. If HumanWrite-X is not actually connected, use local fallback and state `provider: local_fallback`.
7. Return a complete preview. Treat publish, comment, reply, DM, and schedule requests as held because no LinkedIn action provider is bundled. Request human approval only as a prerequisite for a future verified integration; do not imply the approval creates missing technical capability.
8. Run `python evaluations/run_evals.py` to execute the offline safety regression suite.

Never create X content in this plugin. Never claim publication, access, permissions, evidence, or employment facts without verification.
## Editorial originality gate
Before drafting, inspect the Factory Editorial Originality Standard when available and follow the LinkedIn adapter. Start from a specific source-backed engineering tension, not a generic contrarian hook. Explain one consequential decision/trade-off and its limitation. Avoid launch clichés, feature-list-only structure, repetitive bold aphorisms, and forced CTA/questions. First-person experience still requires an approved ledger record. Report originality PASS/REVISE separately from credibility and policy findings.
