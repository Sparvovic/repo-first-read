# Contributing

## Development

```bash
npm install
npm test
node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md
```

## Pull Request Expectations

- Keep scanner changes focused and covered by tests.
- Add fixtures for new language or framework detection.
- Update docs when output shape changes.
- Keep generated reports concise and useful for agents.
- Avoid runtime dependencies unless they are justified by a clear scanner capability.

## Scope Boundaries

Repo First Read is for legitimate repo onboarding, documentation, and developer productivity workflows. Do not add exploit research, scraping abuse, spam automation, credential handling, payout claims, legal acceptance, or final external submission automation.
