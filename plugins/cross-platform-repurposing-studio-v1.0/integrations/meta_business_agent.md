# Meta Business Agent Integration Boundary

Cross-Platform Repurposing Studio is an intelligence/tool layer, not an account-control layer.

- Instagram: Meta Business Agent remains the brain/control layer.
- Reddit, LinkedIn, and X: human approval is the control plane.

Allowed outputs: research notes, claim extraction, fact/citation mapping, platform drafts, fit checks, previews, change logs, evidence reports, and approval requests.

Not included: OAuth, token storage, account binding, provider permissions, write API client, executor, publisher, scheduler, queue, uploader, idempotency, reconciliation, action receipts, or live-state verification.

Approval does not create API access. External action requires an authorized provider and approval bound to exact content hash, account, destination, action, and schedule.

HumanWrite-X is independently versioned and optional; use local fallback when disconnected and never report it was called.
