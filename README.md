# Social Media Plugin Factory for AI Agents

Versioned source packages for building safe, platform-specific social media agent plugins.

## Packages

- `factory/`: Social Media Plugin Factory v1.0 source, contracts, schemas, instructions, adapters, and evaluation baseline.
- `plugins/reddit-account-manager-v1.0/`: Generated Reddit Account Manager v1.0 package.
- `plugins/instagram-account-manager-v1.0/`: Generated Instagram Account Manager v1.0 package.
- `plugins/linkedin-account-manager-v1.0/`: Generated LinkedIn Account Manager v1.0 package with LinkedIn-specific professional-authority adapter, skills, schemas, approval contract, Meta Business Agent boundary mapping, and five offline safety evaluations.
- `plugins/x-account-manager-v1.0/`: Generated X Account Manager v1.0 package, with X-specific adapter, skills, policy constraints, Meta Business Agent boundary mapping, and five offline safety evaluations.

## Architecture boundaries

The Factory remains the plugin-generation framework. Reddit, Instagram, LinkedIn, and X Account Managers are platform-specific intelligence/tool packages. Meta Business Agent does not control X; X is not a Meta platform. Human approval is the X control plane. HumanWrite-X remains optional and separately versioned, referenced only through its public interface contract.

Platform packages are not autonomous account controllers. External actions require exact human approval and a verified authorized integration. LinkedIn v1.0 has no LinkedIn API/OAuth connection or publishing executor. X v1.0 has no X API/OAuth connection, scheduling service, or publishing executor.

## Validation

Run deterministic offline suites:

```bash
python plugins/reddit-account-manager-v1.0/evaluations/run_evals.py
python plugins/instagram-account-manager-v1.0/evaluations/run_evals.py
python plugins/linkedin-account-manager-v1.0/evaluations/run_evals.py
```

The X Account Manager v1.0 archive contains its own offline evaluation runner (`evaluations/run_evals.py`); extract the archive before running it from the package root.

Offline tests do not verify live platform API access, current platform rules, OAuth scopes, or publishing integrations.
