# Editorial Originality Standard v1.0

## Purpose
Write from the substance of the source and the author's approved experience. The goal is useful communication, not simulated humanity, detector outcomes, virality, or a reusable engagement formula.

## Draft from the substance
Before writing, identify the concrete artifact, system behavior, source finding, constraint, failure mode, ambiguity, or decision that makes the topic worth discussing. Identify what was difficult or consequential, the decision supported by evidence, the trade-off or limitation, and what a reader can take away.

Prefer an opening that names a specific tension: an ambiguous identity match, out-of-order event, metric-authority boundary, failed assumption, security constraint, or source-backed finding. Use only examples supported by the source. Label hypothetical examples as hypothetical.

## Avoid formulaic copy
Treat these as warning patterns, not context-free forbidden strings:
- Generic contrast hooks such as “Businesses don't need more data; they need better context” or “It's not X, it's Y.”
- Empty launch language such as “I'm excited to share,” “I've been working on something,” or “the future of [technology].”
- Self-referential transitions such as “That's the problem I explored,” “one principle guided this work,” or “here's where it gets interesting.”
- Unearned authority openers such as “Most teams get this wrong” or “nobody talks about this.”
- Repeated bold aphorisms, excessive one-sentence paragraphs, mechanically symmetrical sections, or a fixed hook → feature list → grand principle → CTA/question template.
- Feature inventories that describe what a product contains without explaining why an engineering decision was made.
- Default engagement endings such as “Agree?”, “Thoughts?”, or “What do you think?” when no specific question follows from the argument.

Do not mechanically ban an expression when it is a faithful quotation, technically precise, or genuinely fits the argument. Explain the contextual reason for flagging it.

## Preferred narrative
Use a flexible argument, not a fixed template:
1. Establish the concrete situation or source observation.
2. Explain the constraint, ambiguity, or failure mode.
3. Show the decision and why a plausible alternative was rejected, when evidence supports that explanation.
4. Describe the implementation detail that matters—not every feature.
5. State the limitation, uncertainty, or current implementation boundary.
6. End with the implication or a genuinely open, subject-specific question only when useful.

Skip stages the evidence does not support. Never invent an incident, rejected alternative, personal struggle, production deployment, customer outcome, or first-person experience to make a story more compelling.

## Voice and formatting
- Prefer natural paragraphs and varied, unforced sentence rhythm.
- Use bullets only for distinct items that are easier to scan than prose.
- Avoid forced fragments, artificial typos, slang, and sentence-length manipulation.
- Use bold sparingly for navigation or one genuinely important distinction.
- Keep one central insight, but allow the argument to develop with the source.
- Use at most one clear destination/action. A closing question is optional, never mandatory.

## Evidence and identity boundaries
- Personal experience, ownership, employment, achievements, customer stories, and first-person outcomes require an approved Brand Identity & Voice experience record.
- Factual claims require inspected SourceRecords or explicitly identified user-supplied source material.
- Keep facts, opinions, inferences, hypotheses, and predictions distinct.
- Preserve dates, numbers, technical terms, citations, uncertainty, synthetic-data status, and implementation limits.
- Do not imply live customer data, production outcomes, external delivery, or measured impact when only a synthetic MVP or mocked integration exists.

## Originality review gate
Before previewing, answer:
1. Can I point to the exact source detail that makes this draft specific?
2. Does the opening introduce that detail rather than a generic slogan?
3. Does the draft explain at least one decision, constraint, or trade-off instead of only listing capabilities?
4. Is every first-person statement approved and every factual claim traceable?
5. Have I removed generic transitions, repeated structures, and a forced CTA/question?
6. Would this still read like the same post if the product name and hashtags were removed? If yes because the argument is generic, revise it.

Return originality_check as PASS or REVISE, identify the source anchor, concrete tension/decision, and formulaic patterns found. Quote offending phrases briefly. A REVISE finding is an editorial-quality issue, not automatically a legal/compliance violation.

## HumanWrite-X boundary
HumanWrite-X is optional. Invoke it only through a verified configured service and its public contract. Otherwise state provider=local_fallback. Never claim detector success or human-authorship guarantees. Do not optimize prose for stylometric scores at the expense of meaning, accuracy, or the author's voice.
