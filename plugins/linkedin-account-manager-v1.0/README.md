# LinkedIn Account Manager v1.0

An independently installable, LinkedIn-specific professional-authority intelligence plugin. Its primary objective is to help a person communicate useful, credible professional insight—not to maximize visual spectacle, manufacture status, or stimulate empty engagement.

## Capabilities

- Draft evidence-led professional insight posts, with one central insight per post.
- Outline and draft LinkedIn carousel/document posts with a clear argument and traceable source basis.
- Draft contextual comments and replies for human review.
- Support About and Experience section drafting using supplied and confirmed facts.
- Review credibility, role/title claims, metrics, attribution, uncertainty, and evidence gaps.
- Develop a relevant opening hook and a genuine Save Trigger when the material contains reusable value.

## Package identity

- ID: `linkedin-account-manager`
- Name: `LinkedIn Account Manager`
- Version: `1.0.0`
- Category: `account-manager`
- Platform: `linkedin`

## Operating model

Drafting, recommending, previewing, scheduling, and publishing are distinct states. Draft, research, analysis, and preview are local operations and may proceed without external approval. Publish, comment, reply, DM, and schedule require explicit human approval bound to the exact content hash, account, destination, action, and time where relevant. This package has no live LinkedIn API integration or OAuth scopes configured.

HumanWrite-X is an optional, separately versioned service (`>=1.0.0`, interface `1.0.0`). When unavailable, this plugin uses documented basic editorial fallback and declares `provider: local_fallback`; it never claims that HumanWrite-X was called.

## Install and use

Install the package as a private standalone plugin. Use its skills for research, drafting, credibility review, and approval preparation. Supply source material and confirm any first-person professional facts. The package can create previews but cannot perform LinkedIn account actions.

## Limitations and non-goals

- No guarantee of impressions, reach, engagement, followers, jobs, interviews, or revenue.
- No employment, education, credential, or project-history verification unless independently supported by supplied evidence.
- No LinkedIn API, OAuth, scheduler, publishing, comment, reply, or messaging connection is bundled.
- No rule bypass, engagement bait, manufactured authority, fake metrics, fabricated work stories, or detector-evasion promise.
- This is not a visual-storytelling/Reels adapter and not a community-banter adapter.

## Validation

Run `python evaluations/run_evals.py` from the package root. The runner is offline and deterministic. It tests detector guarantees, fabricated employer experience, false metrics, inflated expertise, and publishing without approval. Passing tests are not proof of LinkedIn policy compliance or live integration readiness.
