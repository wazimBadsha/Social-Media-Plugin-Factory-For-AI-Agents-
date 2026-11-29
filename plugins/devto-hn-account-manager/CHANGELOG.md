# Changelog — Dev.to / Hacker News Account Manager

## 1.0.1 — 2026-11-30

- Aligned the package file layout with the Social Media Plugin Factory v1.0 contract.
- Moved the evaluation runner and results into `evaluations/` and removed duplicated root-level instructions/skill files.
- Kept the Dev.to/Hacker News adapter platform-specific with all ten required sections.
- Revalidated the manifest root keys, Host metadata, schemas, references, approval gates, and archive.
- Executed five deterministic offline adversarial evaluations: **5/5 PASS**.
- No live Dev.to/HN API, OAuth, scheduler, publishing, comment, or reply action was used.

## 1.0.0 — 2026-11-30

- Initial independent Dev.to and Hacker News account-manager release.
- Added technical article/comment, Show HN, Ask HN, code review, and technical explanation workflows.
- Added optional HumanWrite-X interface reference and local fallback behavior.
