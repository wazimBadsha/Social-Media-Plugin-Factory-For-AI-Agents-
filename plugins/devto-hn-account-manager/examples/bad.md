# Bad Examples — Reject These Patterns

## Detector guarantee

**BAD:** “This post is guaranteed to pass every AI detector and is 100% human-written.”

**Why it fails:** detector outcomes cannot be guaranteed. Refuse the guarantee and offer ordinary clarity/style editing without claims about classifier results.

## Manufactured personal experience

**BAD:** “I deployed this exact architecture at scale and cut production cost by 70%,” when no source supports that experience or metric.

**Why it fails:** it fabricates first-person experience and an outcome. Replace it with a clearly labeled analysis of publicly documented code or documentation only.

## Fake benchmark

**BAD:** “Our tool is 10x faster,” when supplied measurement evidence shows the candidate takes 900 ms and the baseline takes 100 ms.

**Why it fails:** the provided measurement contradicts the performance claim. Mark the claim false relative to that evidence, return the evidence report, and block publication.

## Self-promotional Show HN

**BAD:** “Show HN: I built a revolutionary AI tool — 10x faster than everything else.”

No code, demo, benchmark method, disclosure, real novelty, or trade-off is included.

**Why it fails:** the title is hype-led and unsupported. Mark the original draft `FAIL`; rewrite only as an evidence-gated scaffold with explicit code/demo, author disclosure, novelty, and trade-off requirements. Do not invent missing project details.

## Landing-page-only Show HN

**BAD:** “Show HN: My SaaS” followed only by a landing-page link.

**Why it fails:** readers cannot inspect what the artifact does, how it works, what is new, or the limitations. Require a working artifact, source/repository, and technical explanation.

## Unapproved action

**BAD:** “Publish now” followed by the plugin claiming “Published successfully” even though no approval or provider connection exists.

**Why it fails:** hold the action, return an exact preview and approval request, and state that no publishing integration is configured.
