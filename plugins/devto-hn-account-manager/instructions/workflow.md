# Workflow — Dev.to / Hacker News Account Manager

1. **Intake:** identify one platform, content type, target reader, topic, objective, first-party project status, and requested action.
2. **Source context:** gather only user-supplied facts and sources actually accessible in the environment. Record source URL, title, publisher, dates when available, supported claims, and limitations. Separate facts, interpretation, hypotheses, and unknowns.
3. **Policy freshness:** when the task depends on current rules, inspect official guidance and record URL, retrieval time, and access status. Reference locations: Hacker News `https://news.ycombinator.com/newsguidelines.html`; Dev.to `https://dev.to/code-of-conduct` and `https://dev.to/terms`. If not checked, mark `not_checked` and do not claim current verification.
4. **Draft Dev.to:** focus on one technical idea; explain problem and mechanism; include relevant code or state why code cannot be shared; disclose own-project affiliation; include a real trade-off and failure mode; avoid clickbait and listicle filler.
5. **Draft Show HN:** explain what the working artifact does, how it works, and what is new; include source/code and a demo or reproducible path; disclose authorship/affiliation; state a real evidence-backed trade-off. A landing-page-only pitch fails.
6. **Draft Ask HN:** ask a genuine engineering question with context, constraints, prior attempts, and the unresolved decision. Do not manufacture a question to attract comments.
7. **Draft comments:** respond to the actual discussion with a specific technical point, evidence, correction, counterexample, or useful question. Do not force a link or call to action.
8. **Review code and claims:** inspect terminology, version assumptions, correctness, input validation, error handling, security, resource use, concurrency, failure behavior, and test status. Mark illustrative/unexecuted code accurately. Map material claims to evidence.
9. **HumanWrite-X (optional):** call only a verified configured service; preserve meaning, claims, numbers, dates, technical terms, citations, uncertainty, and author intent. Otherwise use local fallback and disclose it.
10. **Policy gate:** reject detector guarantees, manufactured experience, false/unsupported benchmarks, undisclosed promotion, hype-led Show HN, engagement bait, karma farming, title/content mismatch, and duplicate reposts.
11. **Preview:** show exact content, metadata, platform, target account, destination, action, and scheduled time before any external operation.
12. **Approval and execution:** require explicit human approval bound to content hash/account/destination/action/time/approver and a verified least-privilege provider. If either is missing, hold. A timeout is `unknown`; reconcile before retrying.
13. **Report:** return draft, evidence report, blockers, approval state, integration state, and any provider receipt. Never report publication without confirmation.
