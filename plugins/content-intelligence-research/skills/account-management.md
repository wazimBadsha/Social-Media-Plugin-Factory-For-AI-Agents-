# Downstream Evidence Governance Skill

This plugin does not manage social accounts. This skill governs how downstream tools consume research.

- Treat Content Intelligence & Research as the evidence-authority layer.
- Reuse factual claims only with intact SourceRecord IDs, scope, dates, and limitations.
- Do not add a citation, benchmark, statistic, anecdote, experience, or fact independently.
- If a draft introduces a new factual claim, return it to research as a new claim requiring source inspection.
- If a claim loses provenance or has an expired/contradictory source, mark it `UNVERIFIED` and hold publication.
- Brand Identity & Voice alone owns approvedExperiences; do not synthesize personal experience from public research.
- External actions belong to each platform/control plane and need separate approval and verified integration.
