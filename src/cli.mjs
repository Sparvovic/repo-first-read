#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { generateFirstRead, scanRepo } from "./core.mjs";

const args = process.argv.slice(2);
const command = args[0];

if (!command || ["-h", "--help"].includes(command)) {
  printHelp();
  process.exit(command ? 0 : 1);
}

try {
  if (command === "scan") {
    const repoDir = args[1];
    if (!repoDir) throw new Error("Missing repository directory.");
    const result = scanRepo(repoDir);
    const out = readFlag("--out");
    const json = args.includes("--json");

    if (out) writeFile(out, json ? `${JSON.stringify(result, null, 2)}\n` : generateFirstRead(result));

    process.stdout.write(json ? `${JSON.stringify(result, null, 2)}\n` : `${result.grade}: ${result.score}/100 (${result.files.length} files, ${result.risks.length} risks)\n`);
    process.exit(result.score >= 50 || args.includes("--no-fail") ? 0 : 2);
  }

  throw new Error(`Unknown command: ${command}`);
} catch (error) {
  process.stderr.write(`repo-first-read: ${error.message}\n`);
  process.exit(1);
}

function readFlag(name) {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  return args[index + 1];
}

function writeFile(filePath, content) {
  const absolutePath = path.resolve(filePath);
  fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
  fs.writeFileSync(absolutePath, content.endsWith("\n") ? content : `${content}\n`);
}

function printHelp() {
  process.stdout.write(`repo-first-read\n\nUsage:\n  repo-first-read scan <repo-dir> [--out FIRST_READ.md] [--json] [--no-fail]\n\nExamples:\n  node src/cli.mjs scan examples/sample-node-app --out validation/sample-first-read.md\n  node src/cli.mjs scan . --json\n`);
}
