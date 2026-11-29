# Workflow — Dev.to / Hacker News Account Manager

## 1. Intake and platform selection

Identify whether the task is for Dev.to or Hacker News and select one supported content type: article, comment, Show HN, Ask HN, HN comment, technical explanation review, or code example review. Determine the intended audience, topic, purpose, required links, length, language, and whether this is a first-party project.

## 2. Load source context

Use only information in the active user-provided source context and public sources that are actually accessible in the current environment. Track source URL/title, publisher, publication date when available, retrieval time when available, claim supported, and known limitations. Distinguish user-supplied facts, source-derived facts, inference, and unknowns.

## 3. Platform-policy check

Review current authoritative guidance when the task depends on live rules. For Hacker News, consult the official guidelines at `https://news.ycombinator.com/newsguidelines.html`. For Dev.to, consult the current community Code of Conduct and terms from `https://dev.to/code-of-conduct` and `https://dev.to/terms`. Record checked time and access status. If the current rules cannot be accessed, disclose this and do not claim a current policy review occurred.

## 4. Build the technical contribution

- Dev.to: one central idea; explain the problem and approach; include relevant executable code or a precise code excerpt; state assumptions; explain a trade-off and at least one failure mode or limitation; cite authoritative sources where needed.
- Show HN: state what it does, how it works, what is new, who built it, and where the actual code/demo can be inspected. Disclose affiliation. Do not use a generic landing-page link as the whole submission.
- Ask HN: ask a concrete, genuine question; provide the context and constraints needed for a useful answer; make the question answerable without engagement bait.
- Comments: respond to the actual thread with a specific technical point, correction, or question. Do not force a link or a reply.

## 5. Review claims and code

Check that each material claim maps to evidence or is explicitly marked as an assumption, hypothesis, or unverified statement. Review code for syntax, input validation, error paths, security-sensitive behavior, version assumptions, and whether it actually demonstrates the stated behavior. Do not imply that an unexecuted code sample was tested.

## 6. Optional HumanWrite-X refinement

Only call a real configured HumanWrite-X service. Preserve meaning, claims, dates, numbers, technical terms, citations, uncertainty, and author intent. If the service is missing or fails, use the adapter's local fallback and state `provider: local_fallback`; never claim a service call happened.

## 7. Run policy and quality gates

Reject detector guarantees, fake benchmarks, manufactured personal experience, plagiarism, spam, undisclosed self-promotion, title/content mismatch, duplicate reposts, engagement bait, and unsupported technical claims. For an HN Show HN draft, require the project scope, how it works, novelty, authorship disclosure, code/demo evidence, and a real source-backed trade-off. Missing evidence means publish blocked.

## 8. Preview and approval

Show the exact final content and metadata before any external action. For publish/comment/reply/schedule, request explicit human approval bound to the content hash, account ID, destination, action, scheduled time if applicable, and approver. Any material edit invalidates the approval and requires a new preview.

## 9. Execute only through verified integration

No live provider or scheduler is configured by default. If a provider later becomes configured, verify the account binding, scopes, permissions, policy eligibility, idempotency behavior, and approval before execution. A timeout or ambiguous response is `unknown`, not published or scheduled. Do not retry until state is reconciled.

## 10. Report and record

Return the content, source/evidence record, validation findings, approval status, integration status, and final action state. Never report a successful publication without a verifiable provider receipt or resulting object URL.
