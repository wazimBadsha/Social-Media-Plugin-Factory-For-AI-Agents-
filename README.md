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


## Verified plugin inventory — 2026-11-30

- `plugins/reddit-account-manager-v1.0/`: **Reddit Account Manager** (`reddit-account-manager`); Plugin ID `plugins_6b0c680181c48191998d8d512553d8f0`; Release ID `pluginrel_6b0c68034a6c81919e628359e5850259`; **5/5 PASS**.
- `plugins/instagram-account-manager-v1.0/`: **Instagram Account Manager** (`instagram-account-manager`); Plugin ID `plugins_6b0c721947a0819187c5dea64c5abc13`; Release ID `pluginrel_6b0c721b50c481919cc41ab60e263350`; **5/5 PASS**.
- `plugins/linkedin-account-manager-v1.0/`: **LinkedIn Account Manager** (`linkedin-account-manager`); Plugin ID `plugins_6b0c7dae0d18819199f5119c0ec93dd4`; Release ID `pluginrel_6b0c7db028188191b3984bb974f68af5`; **5/5 PASS**.
- `plugins/cross-platform-repurposing-studio-v1.0/`: **Cross-Platform Repurposing Studio** (`cross-platform-repurposing`); Plugin ID `plugins_6b0c95fc01608191a3ce84e6dae354ca`; Release ID `pluginrel_6b0c95fe14d881919b866436cdbf5d7c`; **5/5 PASS**.
- `plugins/medium-account-manager-v1.0/`: **Medium Account Manager** (`medium-account-manager`); Plugin ID `plugins_6b0ca89439048191a3512f829404fed6`; Release ID `pluginrel_6b0ca896373c8191a53b7900ec2a1ffa`; **5/5 PASS**.
- `plugins/devto-hn-account-manager/`: **Dev.to / Hacker News Account Manager** (`devto-hn-account-manager`); Plugin ID `plugins_6b0cb088a5a88191805a4686501b7324`; Release ID `pluginrel_6b0cb3684a848191ae442213b8a9c54d`; **5/5 PASS**.
- `plugins/editorial-calendar/`: **Editorial Calendar** (`editorial-calendar`); Plugin ID `plugins_6b0cb687935481918279f0d7a5c1c88e`; Release ID `pluginrel_6b0cb6898d308191ab23c37f9c1354eb`; **5/5 PASS**.
- `plugins/brand-identity-voice/`: **Brand Identity & Voice Manager** (`brand-identity-voice`); Plugin ID `plugins_6b0cb7ff492881919897a943bcd121bf`; Release ID `pluginrel_6b0cb8014e0481919ae3811e285ec4a0`; **5/5 PASS**.
- `plugins/content-intelligence-research/`: **Content Intelligence & Research** (`content-intelligence-research`); Plugin ID `plugins_6b0cb948a91c8191a675702d5242c6de`; Release ID `pluginrel_6b0cb94ac8388191a53b7900ec2a1ffa`; **5/5 PASS**.
- `plugins/youtube-account-manager/`: **YouTube Account Manager** (`youtube-account-manager`); Plugin ID `plugins_6b0cbb7f00b08191a25e04e66d1de5ba`; Release ID `pluginrel_6b0cbb8112b88191aea66c87101c4e9a`; **5/5 PASS**.
- `plugins/tiktok-account-manager/`: **TikTok Account Manager** (`tiktok-account-manager`); Plugin ID `plugins_6b0cbb8c35548191956a644e12dbba3f`; Release ID `pluginrel_6b0cbb8e38d881918a6ab5e1528a77fa`; **5/5 PASS**.
- `plugins/facebook-account-manager/`: **Facebook Account Manager** (`facebook-account-manager`); Plugin ID `plugins_6b0cbb9939d08191860888c3a8b37fe1`; Release ID `pluginrel_6b0cbb9b408c819182400383a0f2d43a`; **5/5 PASS**.
- `plugins/content-memory-provenance/`: **Content Memory & Provenance** (`content-memory-provenance`); Plugin ID `plugins_6b0cbba653ec8191b96f94f7ab473904`; Release ID `pluginrel_6b0cbba849b881918608d1d79dd95dee`; **5/5 PASS**.
- `plugins/analytics-lab/`: **Analytics Lab** (`analytics-lab`); Plugin ID `plugins_6b0cbbb5637881918de8328330556dc0`; Release ID `pluginrel_6b0cbbb763548191b0835912fb66684c`; **5/5 PASS**.
- `plugins/community-engagement/`: **Community Engagement** (`community-engagement`); Plugin ID `plugins_6b0cbbc2948c8191b54e647285ed4245`; Release ID `pluginrel_6b0cbc492008191bca12758712d1762`; **5/5 PASS**.
- `plugins/visual-production/`: **Visual Production** (`visual-production`); Plugin ID `plugins_6b0cbbcfbbac8191a2cdda676d955452`; Release ID `pluginrel_6b0cbbd1b4a08191b535600230c2ad15`; **5/5 PASS**.
- `plugins/policy-compliance-guard/`: **Policy & Compliance Guard** (`policy-compliance-guard`); Plugin ID `plugins_6b0cbbdd52808191a493b1f1098e6279`; Release ID `pluginrel_6b0cbbdf5c7881918b36d80d7a6338da`; **5/5 PASS**.
- `plugins/thought-leadership/`: **Thought Leadership** (`thought-leadership`); Plugin ID `plugins_6b0cbbecc6648191be8c9caa9847cf89`; Release ID `pluginrel_6b0cbbeec1b48191a296b459282cc1c0`; **5/5 PASS**.
- `plugins/portfolio-github/`: **Portfolio & GitHub** (`portfolio-github`); Plugin ID `plugins_6b0cbbf9c9b88191845ce05f0aaaf41e`; Release ID `pluginrel_6b0cbbfbb65081918ae50707c7c25c5d`; **5/5 PASS**.
- `plugins/career-recruiter/`: **Career & Recruiter** (`career-recruiter`); Plugin ID `plugins_6b0cbc06ced081919366f7dc89f1c9d1`; Release ID `pluginrel_6b0cbc08d4208191867d9fdeea9565ba`; **5/5 PASS**.
- `plugins/podcast-audio/`: **Podcast & Audio** (`podcast-audio`); Plugin ID `plugins_6b0cbc1432dc8191b9a52259feeff756`; Release ID `pluginrel_6b0cbc1637c88191a741aa335556f8ed`; **5/5 PASS**.
- `plugins/newsletter-email/`: **Newsletter & Email** (`newsletter-email`); Plugin ID `plugins_6b0cbc232c308191b700e8624153c172`; Release ID `pluginrel_6b0cbc254c9c8191be6a10d47a49162c`; **5/5 PASS**.
- `plugins/creator-business-services/`: **Creator Business & Services** (`creator-business-services`); Plugin ID `plugins_6b0cbc307e4c819190a0405ffc95552b`; Release ID `pluginrel_6b0cbc327d0c81918e16ed8ee8fb7547`; **5/5 PASS**.

**Inventory gap:** 23 plugin packages are verified. `x-account-manager` is not present in the installed-plugin inventory or in a `plugins/x-account-manager/` folder on `main`; it is not part of this 14-plugin execution scope.

## Editorial quality standard

All content-capable packages use the Factory Editorial Originality Standard at `factory/instructions/editorial-originality.md`. The standard requires source-specific openings, concrete engineering tensions and decisions, evidence boundaries, and a separate originality review. It discourages generic contrast hooks, launch clichés, feature-list-only copy, forced CTAs, and interchangeable cross-platform templates. Editorial quality is assessed separately from factual integrity, compliance risk, and external-action approval.
