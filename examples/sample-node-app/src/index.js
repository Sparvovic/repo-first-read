import { scoreTask } from "./tasks.js";

if (process.argv.includes("--check")) {
  process.stdout.write("sample-node-app build check passed\n");
} else {
  const score = scoreTask({ impact: 4, confidence: 3, effort: 2 });
  process.stdout.write(`Next task score: ${score}\n`);
}
