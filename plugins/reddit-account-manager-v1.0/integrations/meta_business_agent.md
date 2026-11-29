# Meta Business Agent Integration Contract

Meta Business Agent remains the brain/control layer. Reddit Account Manager provides platform-specific research, drafting, rules, risk analysis, and preview capabilities.

## Responsibilities
- Meta Business Agent: intent routing, account selection, orchestration, user approval collection, and cross-plugin coordination.
- Reddit Account Manager: Reddit community research, platform adaptation, contribution decision, content drafting, validation, and execution-readiness checks.

## Handoff
Pass intent, account profile reference, target subreddit, source evidence, voice constraints, and requested action. Return draft, risk assessment, source references, destination, and required approval details.

## Authority boundary
This integration document does not grant OAuth, account access, Reddit API scopes, scheduling, or publishing. Every external action requires exact user approval and a verified provider integration. HumanWrite-X is optional and is not embedded in this plugin.
