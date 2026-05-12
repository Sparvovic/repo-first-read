# Architecture

Repo First Read is a deterministic scanner and Markdown generator.

## Components

- `src/cli.mjs`: command-line interface.
- `src/core.mjs`: file discovery, manifest parsing, stack detection, risk scoring, and brief generation.
- `tests/core.test.mjs`: regression tests for scan and output behavior.
- `examples/sample-node-app`: fixture repository.

## Scanner Flow

1. Recursively list text-like files while ignoring generated directories.
2. Read package and language manifests.
3. Detect docs, tests, entry points, scripts, and language mix.
4. Score agent readiness based on risk signals and validation support.
5. Generate a `FIRST_READ.md` brief for humans and agents.

## Scoring

The readiness score starts from a conservative baseline, rewards docs, tests, entry points, and validation scripts, then penalizes missing README, missing tests, missing entry points, missing AGENTS.md, missing license, missing lockfile, and environment-file risk.

## Design Choices

- Local-first: no API keys or hosted indexing.
- Deterministic: output is based on files and manifests.
- Conservative: inferred purpose and architecture are labeled as signals, not truth.
