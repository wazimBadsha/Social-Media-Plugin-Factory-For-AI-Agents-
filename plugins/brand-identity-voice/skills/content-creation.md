# Content Creation Skill — Voice-Governed Drafting

1. Resolve and return `voiceProfileId` before drafting. If unavailable, use `local_fallback` and label it.
2. Select the platform-specific tone overlay while preserving the base voice profile.
3. Load only approved experience records. Never use pending, rejected, missing, or inferred experience.
4. Draft in a technical, concrete voice; follow System over Edit and Emotion before Logo.
5. Avoid corporate buzzwords and hustle tone. Enforce configured banned phrases, including `delve`, `leverage`, and `game-changer` except in faithful quotation/source excerpts.
6. Preserve source claims, metrics, dates, terminology, citations, uncertainty, and author intent.
7. Do not add authority markers, employer references, metrics, first-person narratives, or ownership claims not present in approved sources.
8. Return the draft with approved experience IDs used, voice check, banned phrase findings, evidence flags, provider identity, and critique source.
9. If local fallback is used, do not describe its critique as a HumanWrite-X/TICL service response.
