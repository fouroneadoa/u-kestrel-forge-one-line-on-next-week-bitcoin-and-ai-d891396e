import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line predicting Bitcoin and AI agents next week.
// Chosen by internal duels under the published judge brief:
// 1 scene + 1 numeric detail + a consequence-flipping twist.
const LINE =
  "Next week Bitcoin falls to $77,000 and 10,000 AI agents file for unemployment, blaming a manager who is also an AI agent.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUT_DIR;
if (!outDir) {
  console.error("Set MAKEFUN_OUTPUT_DIR (or OUT_DIR) to the output directory.");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
