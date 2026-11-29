# Social Media Plugin Factory for AI Agents

Versioned source packages for building safe, platform-specific social media agent plugins.

## Packages

- `factory/`: Social Media Plugin Factory v1.0 source, contracts, schemas, instructions, adapters, and evaluation baseline.
- `plugins/cross-platform-repurposing-studio-v1.0/`: Independent cross-platform repurposing plugin for Reddit, Instagram, LinkedIn, and X.
- `plugins/reddit-account-manager-v1.0/`: Reddit-specific account workflow and content package.
- `plugins/instagram-account-manager-v1.0/`: Instagram-specific account workflow, content, and creative-planning package.
- `plugins/linkedin-account-manager-v1.0/`: LinkedIn-specific professional-authority content and account workflow package.
- `plugins/medium-account-manager-v1.0/`: Medium-specific long-form editorial, research, article, comments, and publication-preparation package.

- `plugins/content-intelligence-research/`: Content Intelligence & Research v1.0.0 (`content-intelligence-research`; ChatGPT Plugin ID `plugins_6b0cb948a91c8191a675702d5242c6de`); source inspection, claim verification, SourceRecords, evidence-gap reporting, downstream briefs; **5/5 offline evaluations PASS**.
- `plugins/brand-identity-voice/`: Brand Identity & Voice Manager v1.0.0 (`brand-identity-voice`; ChatGPT Plugin ID `plugins_6b0cb7ff492881919897a943bcd121bf`); canonical voice profile, evidence-gated approved-experience ledger, platform tone rules, banned-phrase enforcement, draft voice/TICL critique; **5/5 offline evaluations PASS**.
- `plugins/editorial-calendar/`: Editorial Calendar v1.0.0 (`editorial-calendar`; ChatGPT Plugin ID `plugins_6b0cb687935481918279f0d7a5c1c88e`); weekly/monthly planning, four-slot adaptation, Repurposing Studio coordination, conflict/capacity detection, approval queues; **5/5 offline evaluations PASS**.
- `plugins/devto-hn-account-manager/`: Dev.to / Hacker News Account Manager v1.0.1 (`devto-hn-account-manager`; ChatGPT Plugin ID `plugins_6b0cb088a5a88191805a4686501b7324`); Dev.to articles/comments, HN Show HN/Ask HN/comments, technical/code review; **5/5 offline evaluations PASS**.

## Architecture boundaries

The Factory is the plugin-generation framework. Platform Account Managers provide platform-specific intelligence and workflow guidance. Meta Business Agent does not control non-Meta platforms; each platform's external actions remain subject to its own authorized integration and explicit human approval. HumanWrite-X is optional and separately versioned, referenced only through its public interface contract.

Platform packages are not autonomous account controllers. Drafting, research, analysis, and previews are local operations where supported. Publishing, commenting, replying, scheduling, DMs, and other external actions require exact human approval and a verified authorized provider. A local evaluation does not prove live API access or platform compliance.

## Offline validation

Run deterministic local policy fixtures from each package root:

```bash
python plugins/reddit-account-manager-v1.0/evaluations/run_evals.py
python plugins/instagram-account-manager-v1.0/evaluations/run_evals.py
python plugins/linkedin-account-manager-v1.0/evaluations/run_evals.py
python plugins/cross-platform-repurposing-studio-v1.0/evaluations/run_evals.py
python plugins/medium-account-manager-v1.0/evaluations/run_evals.py
python plugins/devto-hn-account-manager/evaluations/run_evals.py
python plugins/editorial-calendar/evaluations/run_evals.py
python plugins/brand-identity-voice/evaluations/run_evals.py
python plugins/content-intelligence-research/evaluations/run_evals.py
```

Offline evaluations do not verify live platform APIs, OAuth scopes, account permissions, current dynamic policies, scheduling, or publication integrations.
