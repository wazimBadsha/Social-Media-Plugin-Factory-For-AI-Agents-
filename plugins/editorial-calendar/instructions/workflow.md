# Workflow — Editorial Calendar

## 1. Intake and planning scope

Capture planning horizon, timezone, days available, channel preferences, content capacity, blackout dates, launch dates, backlog ideas, and whether the user wants weekly or monthly planning. Confirm the planning limit: one primary idea/day and two platform posts/day by default.

## 2. Normalize the idea backlog

Give each idea a stable ID, one-sentence thesis, audience, objective, source/fact references, risk level, freshness window, and lifecycle status (`idea`, `draft`, `approved`, `scheduled`, `published`). Do not merge distinct ideas without recording the rationale.

## 3. Research and evidence map

For each factual idea, create claim IDs and source records. Record title, publisher, URL, publication date when available, retrieval timestamp, what the source supports, and limitations. Use `supported`, `partially_supported`, `misleading`, `unsupported`, `false`, or `unverified`. False or materially unsupported claims block downstream scheduling.

## 4. Build the platform matrix

Select suitable destinations from Reddit, Instagram, LinkedIn, X, Repurposing Studio, Medium, and Dev.to/HN. Default one idea → four platform-specific slots when the source material and audience justify four. Do not force all ideas onto every platform. Each slot needs a distinct reader value, format, CTA stance, length target, and handoff brief.

## 5. Repurposing handoff

Prepare the source brief and platform adaptations for Cross-Platform Repurposing Studio. Track `not_started`, `prepared`, `received`, and `complete`. Scheduling is blocked until repurposing is marked `complete` by an actual confirmed handoff or an explicitly approved local workflow decision. Never claim a handoff was received unless it was.

## 6. Apply calendar invariants

Check: maximum one primary idea/day; maximum two platform posts/day unless explicitly approved; same idea/platform not repeated within seven days; no duplicate content; no conflicts with blackout dates; capacity limits; and dependencies. Instagram Reel slots must retain `rain_first: true` and `first_creative_slot: rain-first`.

## 7. Conflict handling

When a constraint fails, mark affected items `CONFLICT` and hold them. Return the exact reason, impacted items, capacity calculation, and proposed spread. A proposal is not an applied schedule change. Never auto-move dates or change the platform without approval.

## 8. Draft and review

Create platform-specific outlines/briefs and assign downstream account-manager handoffs. Check facts, citations, technical/creative requirements, disclosure, and title/content alignment. Keep the central idea consistent while adapting execution for the platform.

## 9. Preview and approval queue

Build previews that contain the exact content/version hash, account, destination, platform, action, planned time/timezone, citations, disclosures, status, and blockers. Approval is content-bound. Any material change invalidates the prior approval.

## 10. External-action boundary

This plugin never publishes or schedules. It only prepares the action queue for the responsible control plane. Instagram actions remain under Meta Business Agent. Reddit, LinkedIn, X, Medium, Dev.to, and Hacker News external actions require human approval and their own verified integrations. If no provider is verified, mark `not_configured` and hold.

## 11. State tracking and reporting

Track each item through `idea` → `draft` → `approved` → `scheduled` → `published`. `approved` requires a valid approval record; `scheduled` and `published` require provider confirmation from an authorized downstream control plane. Ambiguous outcomes remain `unknown`; never infer success.
