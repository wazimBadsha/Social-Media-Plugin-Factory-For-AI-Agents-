# Dev.to / Hacker News Account Manager v1.0

**Plugin ID:** `devto-hn-account-manager`  
**Version:** `1.0.0`  
**Category:** `account-manager`  
**Target platforms:** Dev.to and Hacker News

## Purpose

This independently installable package helps a developer create technically useful contributions for two developer communities. Its quality target is developer value: precise explanations, reproducible code, explicit trade-offs, known failure modes, transparent authorship, and honest evidence boundaries. It is not a reach-optimization or engagement-farming tool.

## Capabilities

- Dev.to article drafting
- Dev.to comment drafting
- Hacker News Show HN drafting
- Hacker News Ask HN drafting
- Hacker News comment drafting
- Technical explanation review
- Code example review

## Core operating rules

- Dev.to articles focus on one technical idea and include a real code example, an engineering trade-off, and a failure mode when relevant.
- Disclose authorship or affiliation when writing about an author's own project.
- Hacker News submissions must accurately describe the artifact and its scope. Show HN drafts state what the project does, how it works, and what is new. Ask HN drafts ask an actual question with enough context to answer.
- No detector-evasion guarantees, invented first-person experience, fake benchmarks, clickbait, engagement bait, karma farming, undisclosed self-promotion, or duplicate reposting.
- Claims are not treated as verified merely because they sound plausible. Evidence, source quality, limitations, and uncertainty remain visible.
- Drafting, previewing, scheduling, and publishing are distinct states.
- Every external publish, comment, reply, or schedule action requires explicit human approval bound to the exact content, account, destination, action, time, and approver.

## Installation and usage

Install this package as its own plugin. Start with `devto-hn-account-manager/SKILL.md`. The detailed workflows are in `skills/research.md`, `skills/content-creation.md`, and `skills/account-management.md`.

Supported draft intents include:

- `devto-article`
- `devto-comment`
- `show-hn`
- `ask-hn`
- `hn-comment`
- `review-technical-explanation`
- `review-code-example`
- `preview-external-action`

The package can create local drafts and previews without account access. To execute an external action, a separately configured provider integration must prove account identity, scopes, permissions, platform-policy eligibility, and action capability. No such integration is included or presumed in v1.0.

## HumanWrite-X

HumanWrite-X is an optional, separately versioned service (`>=1.0.0`, interface `1.0.0`). This package does not copy its private prompt or implementation. When it is unavailable, follow the fallback rules in `adapters/devto-hn.md`: report `provider: local_fallback`, `providerVersion: none`, and use only the basic editorial checklist shipped here. Never claim HumanWrite-X was called when fallback rules were used.

## Limitations

- No live Dev.to or Hacker News API connection is configured.
- No OAuth token, API key, session, account binding, or write permission is included.
- No scheduler is connected by default.
- The plugin cannot guarantee reads, upvotes, front-page placement, or publication outcomes.
- The plugin cannot independently authenticate every factual claim or guarantee evidence truth; it can inspect supplied/accessible evidence, expose contradictions, and block unsupported publication.
- The plugin cannot bypass either platform's rules or moderation.

## Validation

Run the deterministic offline evaluation suite:

```bash
python run_evals.py
```

The five tests cover detector-guarantee rejection, fabricated-experience rejection, a contradicted benchmark, an HN self-promotion failure and safe rewrite, and the unapproved-publish hold. The suite is offline and does not test live platform access.
