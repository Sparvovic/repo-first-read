# Repo First Read

[![Node](https://img.shields.io/badge/node-%3E%3D20-1f5b79)](https://nodejs.org/) [![License: MIT](https://img.shields.io/badge/license-MIT-20242a.svg)](LICENSE) [![Local First](https://img.shields.io/badge/local--first-no%20API%20key-60491e)](#quick-start)

**A deterministic codebase briefing tool that gives AI coding agents the first hour of repo onboarding in one command.**

Repo First Read is for developers, maintainers, AI builders, and Codex users who need to orient inside an unfamiliar repo before making changes.

![Repo First Read report mockup](screenshots/first-read-report.svg)

## Problem

AI coding agents waste context rediscovering the same facts: what the project is, where entry points live, which commands validate changes, what docs exist, what risks are obvious, and which files to read first. Humans have the same problem when entering a new codebase.

Repo First Read creates a local, evidence-backed `FIRST_READ.md` that can be handed to Codex before implementation.

## Features

- Scans local repositories without API keys or network calls.
- Detects package scripts, manifests, docs, tests, entry points, and language mix.
- Generates an agent-readiness score.
- Produces architecture map, setup commands, risk list, first tasks, and Codex operating prompt.
- Includes sample repo and expected output workflow.
- No runtime dependencies.

## Quick Start

```bash
npm install
npm test
node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md
```

Scan the current repo:

```bash
node src/cli.mjs scan . --out FIRST_READ.md
```

## Example Workflow

1. Run Repo First Read against a repo before asking Codex to modify it.
2. Read the generated `FIRST_READ.md`.
3. Ask Codex to confirm the relevant files and run the narrowest validation command.
4. Update the brief if implementation reveals new commands, architecture, or risks.

## Use With Codex

Tell Codex:

```text
Read FIRST_READ.md before editing. Use the Read First section to gather context, run the listed validation command, and update the brief if you learn something material.
```

Files Codex should read first in this repo:

- `AGENTS.md`
- `docs/USAGE.md`
- `src/core.mjs`
- `examples/sample-node-app/README.md`

Commands Codex should run:

```bash
npm test
node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md
```

Expected outputs:

- `FIRST_READ.md`-style onboarding brief.
- Read-first file list.
- Command hints.
- Risk and first-task list.

Codex should not:

- Treat generated briefs as more authoritative than source files.
- Run destructive commands.
- Submit external work or claims without user approval.

## Example Prompts

```text
Use Repo First Read to inspect this repo and generate an onboarding brief before making changes.
```

```text
Scan the project, identify the safest validation command, and propose three first tasks for a new contributor.
```

```text
Update FIRST_READ.md after this refactor if entry points, scripts, or risk areas changed.
```

## Folder Structure

```text
repo-first-read/
  src/                  CLI and scanning engine
  tests/                Node test suite
  docs/                 Setup, usage, architecture, roadmap
  examples/             Sample repository fixture
  validation/           Generated first-read briefs
  screenshots/          Mock report screenshot
```

## Configuration

The MVP is convention-driven and does not require a config file. It ignores common generated directories such as `node_modules`, `dist`, `build`, `.next`, and coverage folders.

Future versions may support `repo-first-read.config.json` for ignored paths, custom risk rules, and organization-specific read-first priorities.

## Output Example

```text
agent-ready: 91/100 (7 files, 1 risks)
```

Markdown briefs include:

- Agent readiness.
- Repo purpose inference.
- Read-first files.
- Stack signals.
- Commands.
- Architecture map.
- Tests and validation.
- Risks and first tasks.
- Codex operating prompt.

## Roadmap

- AGENTS.md draft generation.
- Docs drift checks.
- PR delivery packet mode.
- Monorepo workspace detection.
- Git history and churn summaries.
- Optional MCP server wrapper.

## License

MIT. See [LICENSE](LICENSE).
