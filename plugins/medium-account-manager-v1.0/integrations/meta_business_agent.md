# Medium Integration and Control-Plane Mapping

## Control plane

Medium is not Meta. Meta Business Agent does **not** control Medium. For Medium, the control plane is explicit human approval. This plugin is the intelligence/tool layer only; it does not become an autonomous Medium account controller.

## Tool actions

- Research and evidence mapping for article topics.
- Headline, subtitle, introduction, outline, article, and evidence-supported section drafting.
- Comment and response drafting.
- Editorial analysis, claim checks against supplied/accessed evidence, and publication checklist preparation.
- Local scheduling recommendations and schedule-preview preparation.
- Scheduling via an approved scheduler only when separately connected, authorized, and explicitly approved by a human.
- Exact content-bound approval request preparation.

## Missing capabilities — not connected yet

- No Medium OAuth flow, token storage, account binding, or authenticated user context.
- No Medium API client, read/write scope, publication executor, comment/reply executor, or account settings access.
- No scheduler connection, queue, retry/idempotency service, or schedule reconciliation.
- No live Medium policy/rule verification service.
- No verified publication/comment/reply receipt or state reconciliation provider.
- No HumanWrite-X endpoint or authentication configured; the dependency remains optional.

Human approval does not create API access. A connected and verified provider plus explicit content-bound approval is required before external actions. No external action is attempted in this package build.
