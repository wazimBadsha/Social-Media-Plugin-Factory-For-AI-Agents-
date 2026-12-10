# Operational Workflow

## 1. Intake and author boundary

Identify the requested deliverable, audience, purpose, language, length, and source material. Determine whether first-person statements describe the user's own confirmed work, public work by another party, or a hypothetical. Ask only for missing facts that materially affect truthfulness; otherwise draft with explicit caveats or omit the claim.

## 2. Source and evidence capture

Create stable source IDs and claim IDs. Record source URL/title/publisher/date when available, retrieval date, what the source supports, and known limitations. Keep user-provided facts separate from public research and inference. Do not treat a plausible story as verified experience.

## 3. LinkedIn-specific content design

Choose exactly one central insight per post. Open with a concrete tension, finding, or question that accurately reflects the post. Develop the argument with one grounded example, implementation detail, source, or limitation. For document posts, use a coherent sequence: claim/context, explanation, example/evidence, implications, limits, and useful takeaway. Each slide should advance the same argument.

Add a Save Trigger only when the post includes reusable value such as a checklist, comparison, model, or practical reference. Do not force a CTA. Comments should respond to the actual discussion and add a specific point; avoid generic praise or promotional hijacking. Profile About/Experience drafting must rely on user-confirmed facts and preserve role scope and chronology.

## 4. Optional HumanWrite-X refinement

If an authenticated HumanWrite-X service is configured, send only the minimum necessary content using interface version `1.0.0`, LinkedIn adapter context, evidence, constraints, and preservation flags. Do not transmit secrets or unrelated private data. Preserve claims, numbers, dates, technical terms, citations, uncertainty, and author intent.

If the service is absent or fails, use the documented local editorial fallback. Set `provider: local_fallback` and `providerVersion: none`; include a warning. Never imply a remote call occurred.

## 5. Credibility and policy review

Check title, employer, education, skills, project ownership, team size, impact metrics, dates, quotations, and attribution. Every factual achievement must be traceable to a supplied or cited source, or explicitly marked for author confirmation. Reject fabricated credentials, metrics, experience, guaranteed outcomes, detector claims, and misleading engagement tactics.

Dynamic LinkedIn policies and API terms may change. When an action or policy question depends on current rules, inspect authoritative LinkedIn terms/help/developer sources and record exact URL, checked timestamp, relevant summary, and access status. If not checked, say so. Do not claim current policy verification based solely on this package.

## 6. Preview

Display the exact proposed text, document sequence, comment, or profile copy; its destination; and unresolved claims. Preview does not imply approval. Any material change after approval invalidates that approval.

## 7. External action gate

Publishing, commenting, replying, DMs, and scheduling are not implemented. Hold the request and return the preview plus an approval request. Before any future enabled integration can act, require verified OAuth, least-privilege scopes, account identity, policy check, explicit action-bound human approval, idempotency/reconciliation, and provider confirmation.

## 8. Result and ledger

Never report an action as successful without a provider receipt or independently verifiable final state. An ambiguous timeout is `unknown`, never `published`. Record source references, content hash, approval reference, provider result, and timestamp when an authorized integration exists.
## Editorial originality gate
Apply the Factory Editorial Originality Standard when available. At minimum, ground the opening in a specific source detail, identify a real constraint or design decision, and explain its consequence. Do not default to generic contrast hooks, launch phrasing, feature inventories, repeated bold slogans, or a forced CTA/question. Record an originality PASS/REVISE finding separately from evidence and compliance findings. A stylistic weakness is not by itself a policy violation. Never invent personal experience or technical incidents to make copy more compelling.

### LinkedIn originality review
Before composing the hook, write a one-line internal statement of the source-specific engineering tension. Build the post around that tension, the actual decision, and its evidence-backed limitation. Prefer one concrete example over a catalogue of subsystems. Do not use first person unless the precise experience is in approvedExperiences. A Medium link may be included as one transparent destination; do not add a second forced engagement question. Replace the generic framing, not merely its synonyms.
