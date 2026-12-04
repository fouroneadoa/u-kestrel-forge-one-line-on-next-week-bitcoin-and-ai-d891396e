import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line predicting Bitcoin and AI agents next week.
// Chosen by internal duels under the published judge brief:
// 1 scene + 1 numeric detail + a consequence-flipping twist.
const LINE =
  "Next week Bitcoin falls to $77,000 and 10,000 AI agents file for unemployment, blaming a manager who is also an AI agent.";

// Gate: the bounty requires one line of 1-280 UTF-8 characters,
// not blank. Fails fast instead of writing an invalid entry.
function validateLine(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 280) {
    throw new Error(`Line must be 1-280 characters, got ${length}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUT_DIR;
if (!outDir) {
  console.error("Set MAKEFUN_OUTPUT_DIR (or OUT_DIR) to the output directory.");
  process.exit(1);
}

// Gate: exactly one sentence — no newline, ends with a period.
function validateSingleSentence(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
  if (!line.endsWith(".")) {
    throw new Error("Line must end with a period.");
  }
}

validateLine(LINE);
validateSingleSentence(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
