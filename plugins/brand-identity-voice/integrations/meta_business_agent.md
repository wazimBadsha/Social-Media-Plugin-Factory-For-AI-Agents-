# Meta Business Agent Mapping — Brand Identity & Voice Manager

## Control-plane boundary

Brand Identity & Voice Manager is the intelligence/tool layer, **not the control layer**. It stores the canonical voice configuration, approved-experience allow-list, tone policy, and writing constraints. It returns structured checks, critique, and previews; it does not control social accounts or execute actions.

### Instagram

Meta Business Agent remains the brain/control layer for Instagram. This plugin supplies identity-safe voice rules and approved facts to the relevant Instagram workflow. It cannot replace Meta Business Agent's control responsibilities or invoke Meta actions.

### Other platforms

For Reddit, LinkedIn, X, Medium, Dev.to, and Hacker News, human approval is the control plane for external actions. Repurposing Studio consumes voice constraints as a transformation aid, not as an authority to create personal facts. Downstream platform plugins may format content, but they cannot change the approved-experience ledger or relax its rules.

## Tool actions supported

- Create/version voice profiles and return `voiceProfileId`.
- Research evidence for proposed experience claims.
- Maintain a user-approved experience ledger through a distinct approval-gated workflow.
- Define platform-specific tone rules and configurable banned phrases.
- Draft and review text for voice consistency, identity safety, and evidence integrity.
- Return structured voice checks and critique, including provider provenance.
- Prepare previews and approval requests for external actions; no execution is performed here.

## Missing capabilities — not connected in v1.0

- No persistent external brand-profile or approved-experience database is connected by default.
- No identity-provider, employment-verification, HR, resume, or credential verification API.
- No live HumanWrite-X endpoint, authentication, or TICL service call configured.
- No social-platform profile/account API or account binding.
- No publishing, comment/reply, DM, scheduling, or repost executor.
- No external approval service or signature/attestation provider.
- No source repository/document store connector dedicated to evidence retention.

## Human approval and data boundary

Adding a record to `approvedExperiences` requires evidence and explicit approval for the exact statement. Publishing, commenting, replying, DMs, and scheduling require their own explicit human approval and verified downstream integration. Profile checks and previews do not themselves create identity facts or perform external actions.
