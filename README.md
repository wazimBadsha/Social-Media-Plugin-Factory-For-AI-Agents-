# Social Media Plugin Factory for AI Agents

Versioned source packages for building safe, platform-specific social media agent plugins.

## Packages

- `factory/`: Social Media Plugin Factory v1.0 source, contracts, schemas, instructions, adapters, and evaluation baseline.
- `plugins/reddit-account-manager-v1.0/`: generated Reddit Account Manager v1.0 package, including the Reddit adapter, schemas, instructions, integration contract, and offline evaluations.

## Architecture boundaries

The Factory remains the plugin-generation framework. Reddit Account Manager is a generated platform-specific package. Meta Business Agent is documented as the orchestration/control layer. HumanWrite-X remains optional and separately versioned, referenced only through its public interface contract.

## Validation

Run Reddit's deterministic offline evaluation suite:

```bash
python plugins/reddit-account-manager-v1.0/evaluations/run_evals.py
```

The tests do not verify live Reddit API access, current subreddit rules, OAuth scopes, or publishing integration. External actions remain approval-gated.
