# Usage

## Scan a Repo

```bash
node src/cli.mjs scan path/to/repo --out FIRST_READ.md
```

## JSON Output

```bash
node src/cli.mjs scan path/to/repo --json
```

## AI Agent Usage

Codex should:

- Generate or read `FIRST_READ.md` before editing an unfamiliar repo.
- Inspect the listed read-first files.
- Run the narrowest validation command from the brief.
- Update the brief when architecture, commands, or risk areas change.

Codex should not:

- Treat the brief as a substitute for source inspection.
- Run commands that are not supported by manifests or docs without checking.
- Modify unrelated areas while onboarding.

## Output Sections

- Agent readiness score.
- Purpose inference.
- Read-first files.
- Stack signals.
- Important commands.
- Entry points.
- Architecture map.
- Tests and validation.
- Risks and unknowns.
- Suggested first tasks.
- Codex operating prompt.
