# Control-Plane Mapping — Content Memory & Provenance

## Role

Content Memory & Provenance is the intelligence/tool layer. It produces drafts, analysis, policy checks and previews; it is not the control layer and does not publish or send.

## Instagram / Facebook

For Instagram and Facebook, Meta Business Agent remains the brain/control layer. This plugin returns intelligence and draft artifacts only. It does not independently control Meta accounts or invoke Meta APIs.

## Other platforms/domains

For YouTube, TikTok, Reddit, LinkedIn, X, Medium, Dev.to, Hacker News, email, portfolio and other non-Meta surfaces, human approval is the control plane.

## Tool actions available locally

- Drafting and content adaptation
- Research review using supplied SourceRecords
- Analysis, quality checks and preview generation

## Missing capabilities (not connected)

- No OAuth, account binding, platform read/write scopes, API client or provider endpoint
- No publisher, scheduler, comment/reply/DM sender, email sender or media uploader
- No live analytics, inbox, trend or policy feed unless separately configured and verified
- No persistent shared database, content ledger or provider receipt store
- No HumanWrite-X endpoint; optional service remains disconnected and local fallback is required

All external actions require explicit human approval bound to exact content/account/destination/action/time and a verified authorized integration.
