# Social Media Plugin Factory for AI Agents

Versioned source packages for building safe, platform-specific social media agent plugins.

## Packages

- `factory/`: Social Media Plugin Factory v1.0 source, contracts, schemas, instructions, adapters, and evaluation baseline.
- `plugins/reddit-account-manager-v1.0/`: generated Reddit Account Manager v1.0 package, including the Reddit adapter, schemas, instructions, integration contract, and offline evaluations.
- `plugins/instagram-account-manager-v1.0/`: generated Instagram Account Manager v1.0 package, including the Instagram Rain-First adapter, schemas, skills, Meta Business Agent integration contract, and five offline safety evaluations.

## Architecture boundaries

The Factory remains the plugin-generation framework. Reddit Account Manager and Instagram Account Manager are generated platform-specific packages. Meta Business Agent is documented as the orchestration/control layer. HumanWrite-X remains optional and separately versioned, referenced only through its public interface contract. Platform packages are intelligence/tool layers; they are not separate account-control agents.

## Validation

Run Reddit's deterministic offline evaluation suite:

```bash
python plugins/reddit-account-manager-v1.0/evaluations/run_evals.py
```

Run Instagram's deterministic offline evaluation suite:

```bash
python plugins/instagram-account-manager-v1.0/evaluations/run_evals.py
```

These offline tests do not verify live platform API access, current platform rules, OAuth scopes, or publishing integrations. External actions remain approval-gated.
