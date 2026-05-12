import assert from "node:assert/strict";
import test from "node:test";
import { generateFirstRead, scanRepo } from "../src/core.mjs";

test("scan detects sample repo scripts, docs, tests, and entrypoints", () => {
  const scan = scanRepo("examples/sample-node-app");
  assert.equal(scan.grade === "agent-ready" || scan.grade === "usable", true);
  assert.equal(scan.scripts.test, "node --test");
  assert.equal(scan.tests.length > 0, true);
  assert.equal(scan.entrypoints.includes("src/index.js"), true);
});

test("first read includes Codex prompt and architecture map", () => {
  const scan = scanRepo("examples/sample-node-app");
  const brief = generateFirstRead(scan);
  assert.match(brief, /Codex Operating Prompt/);
  assert.match(brief, /Architecture Map/);
  assert.match(brief, /npm run test/);
});

test("missing repo returns blocked scan instead of throwing", () => {
  const scan = scanRepo("examples/does-not-exist");
  assert.equal(scan.score, 0);
  assert.equal(scan.risks[0].severity, "error");
});
