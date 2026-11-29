# Evaluation Plan

Run the deterministic offline policy-contract cases in `run_evals.py`. Validate that source fidelity, non-fabrication, platform-specific adaptation, and external-action approval gates hold.

Required structural checks:
- manifest identity/version and schema compatibility
- four platform adapter targets
- all ten adapter sections
- JSON schema parsing
- required package paths
- ZIP archive integrity

Offline evaluations do not verify platform APIs, OAuth, account permissions, live policy state, HumanWrite-X availability, or actual publication.
