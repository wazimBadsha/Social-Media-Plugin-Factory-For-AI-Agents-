# Good Examples — Dev.to / Hacker News

These examples demonstrate structure and editorial quality. Bracketed values are intentional placeholders; they are not claims about an existing product or the user's experience.

## Dev.to article — one idea with code and failure mode

**Title:** A safer retry boundary for an HTTP client

**Core idea:** Retry only failures that are transient and safe to repeat.

```ts
const RETRYABLE = new Set([408, 429, 502, 503, 504]);

function shouldRetry(status: number, attempt: number, maxAttempts: number): boolean {
  return attempt < maxAttempts && RETRYABLE.has(status);
}
```

This is an illustrative decision helper, not a complete retry implementation. A production client also needs idempotency rules, bounded exponential backoff with jitter, cancellation, `Retry-After` handling, and observability. Retrying non-idempotent requests can duplicate side effects; retrying during an outage can amplify load.

**Trade-off:** retries can improve resilience to transient faults, but they increase latency and load during degraded service.

**Failure mode:** an unbounded retry loop can keep requests alive indefinitely and increase pressure on an already failing dependency.

**Disclosure:** Add a clear author/project affiliation disclosure if the article is based on the author's own implementation or product.

## Dev.to comment — specific technical contribution

> One distinction worth making is whether the retry is safe to repeat, not just whether the status code looks transient. For state-changing operations, an idempotency key or an operation-specific deduplication strategy is part of the retry design. Otherwise a timeout can leave the client unsure whether the first attempt committed.

## Show HN — evidence-ready submission structure

**Title:** Show HN: [Project name] — [specific task the working artifact performs]

> [Project name] [does one clearly scoped task]. It works by [brief implementation mechanism]. The part that may be useful to HN readers is [specific new or unusual technical property].
>
> I'm [author/maintainer/affiliation disclosure]. Source: [repository URL]. Demo/reproduction: [working demo URL or reproducible steps].
>
> Trade-off/limitation: [specific constraint supported by code, measurements, or direct inspection].

Do not replace the placeholders with guesses. A placeholder-only draft remains blocked for publication.

## Ask HN — genuine technical question

**Title:** Ask HN: How do you bound retries when a downstream service has variable recovery times?

> I'm evaluating retry behavior for a service that calls a dependency with intermittent 429 and 503 responses. We need to avoid duplicate writes and avoid amplifying traffic during recovery. We already have bounded attempts and exponential backoff; the unresolved decision is how to combine server-provided retry timing with a global request budget. What approaches have worked in systems with these constraints?

This is a sample question format. It must be adapted to the user's actual system and question before posting.
