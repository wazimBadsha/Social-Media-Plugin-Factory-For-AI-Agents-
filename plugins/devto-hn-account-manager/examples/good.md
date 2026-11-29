# Good Examples — Dev.to / Hacker News

These are structural examples only. Bracketed fields are placeholders and must not be replaced with invented claims.

## Dev.to article — one idea, code, trade-off, failure mode

**Title:** Where retry logic belongs in a Node.js service

**Thesis:** Retry only failures that are transient and safe to repeat.

```ts
const RETRYABLE = new Set([408, 429, 502, 503, 504]);

function shouldRetry(status: number, attempt: number, maxAttempts: number): boolean {
  return attempt < maxAttempts && RETRYABLE.has(status);
}
```

This is an illustrative decision helper, not a complete retry implementation. A production client also needs idempotency rules, bounded backoff with jitter, cancellation, `Retry-After` handling, and observability. Retrying non-idempotent requests can duplicate side effects; retrying during an outage can amplify load.

**Trade-off:** retries can improve resilience to transient faults but add latency and load during degraded service.

**Failure mode:** an unbounded retry loop can keep requests alive indefinitely and amplify pressure on an unhealthy dependency.

**Disclosure:** state the author's real project/employer affiliation when the example comes from an owned or affiliated implementation.

## Show HN — evidence-ready shape

**Title:** Show HN: [Project] — [specific task the working artifact performs]

- What it does: [observable behavior and scope]
- How it works: [actual mechanism and components]
- What is new: [specific, supported distinction]
- Code/source: [repository URL and relevant paths]
- Demo/reproduction: [working demo or reproducible steps]
- Disclosure: [author's actual relationship]
- Trade-off: [real constraint supported by code or measurements]

A placeholder-only draft stays blocked until real project evidence is supplied.

## Ask HN — genuine question

**Title:** Ask HN: How do you bound retries when a downstream service has variable recovery times?

> I'm evaluating retry behavior for a service that calls a dependency with intermittent 429 and 503 responses. We need to avoid duplicate writes and avoid amplifying traffic during recovery. We already have bounded attempts and exponential backoff; the unresolved decision is how to combine server-provided retry timing with a global request budget. What approaches have worked in systems with these constraints?

Adapt the example to the user's actual system and question before posting.
