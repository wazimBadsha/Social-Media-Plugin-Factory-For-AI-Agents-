# Workflow — Brand Identity & Voice Manager

## 1. Resolve profile

Load the requested `voiceProfileId`. If absent or not found, use `local_fallback`, label the provider `local_fallback`, and disclose that no saved profile was resolved. Return a profile identifier with every draft and review.

## 2. Load voice rules

Load the base Badhusha / Tech Chat Media voice and the selected platform overlay. Keep brand identity separate from platform format. The core supplied voice is technical, concrete, System over Edit, Emotion before Logo, no corporate buzzwords, no hustle tone, and the configured banned-phrase policy.

## 3. Load approved experiences

Read only records with `status: approved`, explicit approver, approval timestamp, and at least one inspectable evidence reference. Pending, rejected, incomplete, or unsupported experience records are not usable. The initial ledger is empty.

## 4. Evaluate new experience requests

For a proposed experience, check that evidence is provided and accessible, the statement is specific and supportable, and the user has explicitly approved the exact record. Without evidence or explicit approval, reject insertion and return the evidence required. Do not place the claim in a draft while waiting.

## 5. Build permitted drafting context

Pass only the selected voice rules, approved experience IDs and exact statements, supplied evidence, and requested output constraints. Do not pass pending or rejected experiences to a writer/refiner. Track every personal claim back to a ledger record.

## 6. Review draft

Run identity checks, approved-experience checks, factual-evidence checks, banned-phrase checks, platform voice checks, and preservation checks. Flag and remove or ask to confirm any unapproved first-person experience. A fact that contradicts supplied evidence is `false` relative to that evidence and blocks publishing.

## 7. Return critique

Return voice check plus structured critique fields (`issue`, `location`, `evidence`, `severity`, `recommendation`). If a configured HumanWrite-X service provides the critique, identify it as provider output. Otherwise identify it as local fallback/editorial critique; do not label local analysis as an executed TICL service run.

## 8. Approval workflow

A proposed addition to `approvedExperiences` is a distinct `add-approved-experience` operation. Publication and other external actions are distinct operations. Prepare previews and content/record-bound approval requests. No external action is executed by this plugin. Any edit to content or experience statement invalidates its approval binding.

## 9. Record provenance

Store evidence source IDs, source type, URL or document reference, retrieval time where available, claim supported, limitations, reviewer, approver, and decision. Never mark a claim verified solely because it sounds plausible or because it has appeared in an earlier draft.

## 10. Report limitations

State which sources were inspected, what remains unverified, whether HumanWrite-X was actually available, and whether the result is a draft, preview, approval request, or blocked action.
