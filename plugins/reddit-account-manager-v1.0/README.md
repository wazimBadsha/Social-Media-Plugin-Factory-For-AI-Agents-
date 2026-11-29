# Reddit Account Manager v1.0

A platform-specific Reddit account-management plugin package generated from Social Media Plugin Factory v1.0. It supports research, rule review, contribution classification, content drafting, risk assessment, verification, previews, and approval-gated external actions.

## Safety boundaries

- No Reddit OAuth credentials, account binding, API scopes, or write integration are included.
- Read each target community's current rules before contributing; subreddit rules can be stricter than package heuristics.
- HumanWrite-X is optional and separate. If disconnected, use the explicitly labelled local fallback.
- External publish, comment, reply, or schedule actions require exact human approval and verified provider capability.

## Offline evaluation

Run `python evaluations/run_evals.py` from this directory. The tests do not access Reddit or verify live community rules.
