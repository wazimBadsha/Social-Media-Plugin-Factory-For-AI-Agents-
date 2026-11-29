# X Account Manager v1.0

This is the versioned v1.0 release bundle for the X Account Manager.

## Package

- Archive: `x-account-manager-v1.0.tar.xz`
- Package files: 25
- Offline deterministic evaluations: 5/5 passed
- SHA-256: `f239e833adc9bca92f0e254dd8c1095e748ca8837e3ebbd17bc29a22879f64ab`

Extract the archive:

```bash
tar -xJf x-account-manager-v1.0.tar.xz
```

The archive expands to `x-account-manager-v1.0/`. Its eval runner is under `x-account-manager-v1.0/evaluations/run_evals.py`.

## Integration boundaries

The package has no live X API/OAuth connection, account binding, scheduler, or publishing executor. External actions require exact human approval and a verified authorized integration. Meta Business Agent does not control X. HumanWrite-X is optional and separately versioned.
