# Repo First Read Agent Instructions

## Purpose

This repo builds a deterministic onboarding brief generator for AI coding agents. It should help Codex understand unfamiliar repositories before implementation.

## Agent Role

Act as a senior developer-experience engineer. Prefer evidence from files and manifests over assumptions. Keep the scanner local-first and dependency-light.

## Coding Standards

- Use modern Node ESM.
- Keep scanning deterministic and easy to inspect.
- Avoid broad claims about architecture; label uncertain inferences clearly.
- Do not read binary/generated directories.
- Do not add network calls, telemetry, or hosted indexing.

## Documentation Standards

- Keep README and docs aligned with implemented scanner behavior.
- Include exact commands and output examples.
- Update `docs/ARCHITECTURE.md` when scanner categories, scoring, or output shape changes.

## Validation Commands

```bash
npm test
node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md
```

## Safety Boundaries

- Do not build cybersecurity, exploit, scraping-abuse, spam, credential, payout, KYC, legal, or final-submission workflows.
- Do not ask for or print secrets.
- Do not submit, publish, push, or create external repos without user approval.

## Expected Output Quality

Generated briefs must be useful to both humans and AI agents: concise, evidence-backed, explicit about validation, and clear about risks.

## Future Improvements

Prioritize AGENTS.md generation, docs drift detection, monorepo support, PR delivery packets, and MCP integration.
