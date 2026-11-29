# Cross-Platform Repurposing Studio v1.0

Independent social-content intelligence plugin for Reddit, Instagram, LinkedIn, and X.

- Extract claims, facts, citations, audience, and constraints before drafting.
- Preserve supported claims and exact citation strings across derivatives.
- Never invent personal experience, facts, credentials, metrics, or publishing outcomes.
- Produce distinct platform-native variants; return SKIP with a reason when unsafe or unsupported.
- Keep research, drafting, review, approval, scheduling, and publishing distinct.
- Require exact content-bound human approval and a verified provider for every external action.

## Adapters

- Reddit: community-first contribution and self-promotion/spam risk review.
- Instagram: faceless/no-logo/no-face; Rain-First hook in 0–1.2 seconds; no fake metrics.
- LinkedIn: evidence-based professional authority; no inflated expertise or ownership.
- X: concise factual content; no engagement bait.

## Integration boundary

The plugin is an intelligence/tool layer. Meta Business Agent remains the Instagram brain/control layer; human approval controls Reddit, LinkedIn, and X. No OAuth, connected accounts, provider scopes, executor, publisher, scheduler, queue, uploader, or live-policy endpoint is included. Human approval does not grant API access.

HumanWrite-X is optional and separately versioned. When disconnected, use the local editorial fallback and disclose it was not invoked.

## Validation

Run `python3 evaluations/run_evals.py`. Recorded deterministic offline evaluation: 5/5 PASS. This does not prove live platform connectivity, permissions, current policy access, or publishing behavior.

Plugin ID: `cross-platform-repurposing` · Version: `1.0.0` · Category: `intelligence`