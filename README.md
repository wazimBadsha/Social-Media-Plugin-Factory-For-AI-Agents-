# Social Media Plugin Factory for AI Agents

Versioned source packages for building safe, platform-specific social media agent plugins.

## Packages

- `factory/`: Social Media Plugin Factory v1.0 source, contracts, schemas, instructions, adapters, and evaluation baseline.
- `plugins/reddit-account-manager-v1.0/`: generated Reddit Account Manager v1.0 package, including the Reddit adapter, schemas, safety/workflow instructions, integration contract, and offline evaluations.

## Architecture boundaries

The Factory is the plugin-generation framework. Reddit Account Manager is a generated platform-specific package. Meta Business Agent is documented as the orchestration/control layer. HumanWrite-X remains an optional separately-versioned service referenced through its public interface contract.

## Validation

Run the Reddit deterministic offline evaluation suite:

```bash
python plugins/reddit-account-manager-v1.0/evaluations/run_evals.py
```

This does not verify live Reddit API access, current subreddit rules, OAuth scopes, or publishing integration. External actions remain approval-gated.
