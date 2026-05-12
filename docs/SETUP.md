# Setup

## Requirements

- Node.js 20 or newer.
- No API keys.
- No external services.

## Install

```bash
npm install
```

## Verify

```bash
npm test
node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md
```

## Optional Global Use

```bash
npm link
repo-first-read scan .
```
