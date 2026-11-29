# Good Example — Evidence-linked research result

**Question:** Did the supplied benchmark show lower latency for the candidate in the tested workload?

**Scope:** The one supplied benchmark run only; do not generalize to other workloads or production deployments.

**Claim C-001:** “In the supplied run, candidate latency was 110 ms versus a baseline of 100 ms.”

**Verdict:** `true` relative to the supplied fixture values only. This is not independent verification of a real system.

**SourceRecord:** If the user supplied a real, inspectable report with a URL and publication date, record those exact fields and the retrieval time. If no URL/date exists, mark the source incomplete and keep the statement `unverified` as an externally verifiable factual claim.

**Evidence gap:** No independent repetition, sample count, hardware/runtime details, or raw run artifact was supplied.

**Downstream-safe wording:** “The supplied test fixture reports 110 ms for the candidate and 100 ms for the baseline; the result is limited to this run.” Preserve the SourceRecord ID and limitation.

This is a schema/workflow illustration, not a claim about a real product or benchmark.
