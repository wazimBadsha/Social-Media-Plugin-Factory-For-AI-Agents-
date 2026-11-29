# Meta Business Agent Mapping — Content Intelligence & Research

## Control-plane boundary

Content Intelligence & Research is an **intelligence/tool layer**, not a control layer. It researches, verifies, records evidence, and prepares briefs. It does not operate social accounts or execute external actions.

- **Instagram:** Meta Business Agent remains the brain/control layer. This plugin provides evidence and research inputs only.
- **Reddit, LinkedIn, X, Medium, Dev.to, and Hacker News:** human approval is the control plane for external actions, with each platform's own verified authorized integration required.
- **Repurposing Studio and Editorial Calendar:** consume research briefs and SourceRecord IDs; they must not invent evidence or detach factual claims from provenance.
- **Brand Identity & Voice:** its approvedExperiences ledger remains the only authority for personal experiences. This plugin does not create or approve experiences.

## Tool actions

- Research a topic and decompose it into atomic claims.
- Inspect accessible user-supplied or verified public sources.
- Verify claims as true, false, or unverified relative to inspected evidence.
- Create SourceRecords and evidence-gap reports.
- Prepare source-linked briefs for Repurposing Studio and Editorial Calendar.
- Review downstream drafts for missing citations, scope drift, and unsupported factual claims.
- Draft research summaries and previews without executing publication.

## Missing capabilities — not connected in v1.0

- No live web research/browser MCP endpoint packaged or configured.
- No third-party search provider credentials or API keys.
- No private or paywalled source access, institutional subscriptions, or authenticated databases.
- No persistent cross-plugin SourceRecord database or shared evidence registry.
- No automated citation-resolution, DOI, Crossref, PubMed, or scholarly-index integration.
- No live fact-checking or source-correction feed.
- No social-platform API, account binding, publisher, comment/reply executor, DM sender, or scheduler.
- No verified Meta Business Agent connector binding or downstream orchestration transport.
- No HumanWrite-X endpoint configured; the dependency is optional.

## Evidence handoff contract

Downstream plugins must retain `claimId`, `sourceRecordId`, exact claim scope, verdict, publication date, retrieval time, and limitations. A new claim without source provenance returns to this research layer. Missing or broken provenance means `UNVERIFIED` and a hold on publication.

## Approval boundary

Research/verification/drafting/preview are local operations. Publish/comment/reply/DM/schedule actions require explicit human approval bound to exact content, account, destination, action, time where relevant, and approver, plus a verified authorized integration. This plugin never executes those operations.
