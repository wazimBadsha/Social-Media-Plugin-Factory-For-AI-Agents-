# Workflow Coordination Skill — Editorial Calendar

This skill coordinates downstream plugin work; it does not manage or control social accounts.

## Supported coordination

- Assign each calendar slot to one intended downstream plugin.
- Prepare a handoff brief containing primary idea ID, audience, content type, facts, citations, disclosures, format notes, constraints, deadline, and requested review.
- Track handoff lifecycle: `not_started`, `prepared`, `sent`, `received`, `complete`, `blocked`.
- Track editorial item lifecycle: `idea`, `draft`, `approved`, `scheduled`, `published`.
- Maintain a queue of evidence, capacity, duplication, and approval blockers.

## Rules

- Do not claim a handoff was sent or received without a tool receipt or explicit user confirmation.
- Do not assume installed plugin IDs, account IDs, scopes, scheduler access, or provider connectivity.
- Do not publish or schedule. External operations belong to the relevant platform control plane and always require explicit human approval.
- Keep item status unchanged until a valid approval or downstream provider confirmation is available.
