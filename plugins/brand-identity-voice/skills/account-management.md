# Account and Profile Governance Skill

This plugin governs brand identity data; it does not manage or publish social accounts.

- Create/version voice profiles and assign stable `voiceProfileId` values.
- Maintain platform voice overlays without changing approved identity facts.
- Maintain `approvedExperiences` with exact statement, evidence source IDs, decision, approver, approval timestamp, and content hash.
- Require both evidence and explicit approval for `add-approved-experience`.
- Keep rejected/pending records out of writer and HumanWrite-X context.
- Maintain configurable banned phrases and narrow quotation/source exceptions.
- Return read-only draft previews, voice checks, and approval requests.
- Publishing, comments, replies, DMs, scheduling, and experience-ledger mutations remain approval-gated and require a verified integration. None is executed here.
