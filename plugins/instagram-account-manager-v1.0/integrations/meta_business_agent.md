# Meta Business Agent Integration — Instagram Account Manager v1.0

## Architecture mapping

Instagram is a Meta platform. **Meta Business Agent remains the brain/control layer.** Instagram Account Manager is the intelligence/tool layer: it researches, adapts, drafts, validates, and returns previews. It is not a second local autonomous agent.

## Responsibility split

- Meta Business Agent: intent routing, account selection, orchestration, approval collection, cross-tool coordination, and permitted execution.
- Instagram Account Manager: Rain-First creative system, Instagram-specific research and adaptation, Reel/caption/hashtag/Story/Carousel drafting, comment/DM draft creation, hook and Save Trigger review, evidence checks, and posting checklist.

## Native Meta actions

- Meta Business Agent may expose native Meta actions such as DM and Comment only if those actions are enabled in the connected Business Agent environment, account eligibility is satisfied, and required permissions are granted.
- This plugin does not invoke or assume those native actions.
- This plugin's own comment and DM capability is draft-only; sending is disabled.

## Tool actions

- Drafting, research, analysis, and preview are local plugin capabilities.
- Scheduling may be handed to an approved scheduler only when that integration is explicitly configured, verified, and separately approved for the exact content/account/time.
- Publishing requires a verified integration and explicit content-bound human approval.
- No Instagram Graph API endpoint, OAuth scope, scheduler, or live account connection is configured in this package.

## Missing capabilities — what Meta Business Agent cannot do through this plugin yet

1. It cannot read private Instagram account insights or account data through this plugin.
2. It cannot verify account eligibility, Business/Creator status, linked Facebook Page, or granted API scopes without a connected Meta provider.
3. It cannot publish or schedule through this plugin because no verified write integration is configured.
4. It cannot send comments, replies, or DMs through this plugin; those remain drafts.
5. It cannot guarantee reach, retention, virality, or engagement outcomes.
6. It cannot bypass Instagram rules, review systems, account restrictions, or policy enforcement.

## Handoff contract

Input: user intent, approved brand/account profile reference, target audience, format, source evidence, language, creative constraints, and requested action.

Output: content draft, Rain-First gate result, claim/evidence report, risk notes, posting checklist, destination proposal, and (if requested) an approval payload bound to content hash, account, destination, action, and time.

## Approval and receipts

Every external action requires explicit human approval. A provider receipt is required before Meta Business Agent may report an action as completed. Timeout or ambiguous outcome must be recorded as `unknown`.
