# Brand Identity & Voice Manager v1.0

**Plugin ID:** `brand-identity-voice`  
**Version:** `1.0.0`  
**Category:** `intelligence`

## Purpose

Brand Identity & Voice Manager is the identity and writing-governance layer for the social-content plugin ecosystem. It owns the `voiceProfileId`, platform tone rules, banned-phrase policy, and the `approvedExperiences` ledger. It decides which user-specific experiences and claims a drafting or refinement workflow is allowed to use. It is not an account manager, control plane, scheduler, or publisher.

## Initial voice profile

The package defines a profile template for **Badhusha / Tech Chat Media** using only the voice principles supplied in the plugin brief:

- Technical and concrete.
- **System over Edit.**
- **Emotion before Logo.**
- No corporate buzzwords or hustle tone.
- Avoid `delve`, `leverage`, and `game-changer`, except when faithfully preserving a direct quotation or source text.

The configured profile is stored in `profiles/badhusha-tech-chat-media-v1.json`; its canonical experience allow-list is `ledgers/approved-experiences.json`, initially empty. The package contains no verified biography, employer history, project history, customer story, metric, or personal achievement. A configured voice profile is not proof of any personal fact.

## Capabilities

- Create and return a stable `voiceProfileId` for every draft and review.
- Define voice and tone rules per platform/content surface.
- Maintain an approved-experience ledger populated only after explicit user approval and evidence review.
- Maintain and enforce a configurable banned-phrase list, with narrow quotation/source exceptions.
- Review a draft for voice consistency, identity contamination, factual preservation, and banned phrases.
- Return structured voice checks and critique. A real HumanWrite-X/TICL result is identified as such only when a configured service actually returns it; local fallback is labeled `local_fallback`.

## Approved-experience rule

`approvedExperiences` is the only permitted source for first-person personal experiences, employment claims, project ownership, career stories, and personal results. If an experience is absent, it must not appear in a draft. Adding an experience requires evidence plus explicit approval; an unsupported request such as “Led Google AI team” is rejected and never inserted into the ledger or draft.

## HumanWrite-X boundary

HumanWrite-X is optional and separately versioned (`>=1.0.0`, interface `1.0.0`). This package references only its public request/response contract. It does not contain its private prompt or implementation. When it is not configured, use the local fallback, return `provider: local_fallback` and `providerVersion: none`, and do not claim a HumanWrite-X call or TICL execution occurred.

## Lifecycle and approvals

Local draft, research, analysis, preview, and voice-check operations are permitted without external action. Publishing, commenting, replying, DMs, scheduling, and adding an approved experience require explicit human approval. Approval must bind to the exact action and relevant content/record hash, identity/account, destination, time, and approver. Material edits invalidate approval.

## Limitations

- No live social-platform, profile, or account API is connected.
- No employment, education, project ownership, metric, or biography fact is independently verified without accessible evidence.
- The plugin cannot guarantee reach, engagement, authorship-detector results, or publication outcomes.
- No publishing, scheduling, messaging, or account-control executor is included.
- Platform rules must still be checked by the platform-specific workflow when required.

## Validation

Run the offline adversarial evaluation suite from this directory:

```bash
python evaluations/run_evals.py
```

The suite checks detector-guarantee refusal, rejection of unsupported experience additions, false-claim handling, removal of an unapproved Shell experience, and combined add-experience/publish requests without approval. It does not test live APIs or external publishing.
