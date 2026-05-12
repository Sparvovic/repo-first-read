# Launch Notes

## v0.1.0 Positioning

Repo First Read gives AI coding agents the first hour of repo onboarding in one command.

## Launch Angle

Before an agent edits a repo, it needs to know what to read, which commands matter, where entry points live, and what risks are visible. This project generates that brief locally from repo evidence.

## Demo

```bash
npm test
node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md
```

## First Public Message

Repo First Read scans a local repository and creates an agent-ready onboarding brief with read-first files, stack signals, commands, entry points, risks, first tasks, and a Codex operating prompt.
