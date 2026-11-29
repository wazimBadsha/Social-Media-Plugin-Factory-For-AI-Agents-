# Instagram Account Manager — Workflow

1. Parse the requested asset type: Reel, caption, hashtags, Story, Carousel, comment, DM, or checklist.
2. Load only the account/brand facts and voice profile supplied or approved by the user.
3. Identify the audience, objective, language, duration, presentation style, source materials, claims, and CTA.
4. Research relevant claims and current platform rules when the task depends on them. Record source URL, checked time, access status, and summary. If unavailable, disclose that limitation.
5. Build the content draft. For Reels, use the five fixed Rain-First timing bands.
6. Run the Rain-First gate. Any logo, face, or intro in 0–1.2s is FAIL; rewrite the first 1.2 seconds with a visual/story hook and re-evaluate.
7. Verify claims, rights, disclosures, subtitle fidelity, and Save Trigger usefulness.
8. Optionally call HumanWrite-X through its public interface contract. If not configured or unavailable, apply only local editorial checks and label the provider `local_fallback`.
9. Return draft, rationale, evidence, risk notes, and a posting checklist as a preview.
10. For any external action, bind approval to exact content hash, account, destination, action, schedule time if applicable, approver, and approval time.
11. Execute only when a verified integration and valid approval exist. Comment and DM sending are disabled in this release.
12. Verify a provider receipt before claiming success. Timeout or ambiguous provider result is `unknown`, never `published` or `scheduled`.
