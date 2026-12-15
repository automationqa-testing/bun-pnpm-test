# bun-pnpm-test

Test repository for **TP-6719**: TypeScript project that uses `bun` as its package manager but also has a `pnpm-workspace.yaml` file.

## Purpose

This repo reproduces the bug where the platform incorrectly uses `pnpm` to install a project that is configured to use `bun`, causing:

```
pnpm install failed (exit=1): Error: ERR_PNPM_OTHER_PM_EXPECTED
  × This project is configured to use bun
```

## Key files

| File | Why it matters |
|---|---|
| `package.json` | Has `"packageManager": "bun@1.1.0"` — tells platform to use bun |
| `pnpm-workspace.yaml` | Presence of this file was incorrectly triggering pnpm install |

## Expected (after fix)

All TypeScript tools (`tsc`, `vitest-coverage`, `nyc-mocha`, `fast-check`, `supercov`, `ts-condition-probe`, `ts-path-coverage`, `knip`, `stryker-ts`) should get past the install step without `ERR_PNPM_OTHER_PM_EXPECTED`.

#dummy
