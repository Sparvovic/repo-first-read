import assert from "node:assert/strict";
import test from "node:test";
import { scoreTask } from "../src/tasks.js";

test("scoreTask rewards impact and confidence while accounting for effort", () => {
  assert.equal(scoreTask({ impact: 4, confidence: 3, effort: 2 }), 60);
});
