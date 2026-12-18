// The Funniest Excuse for Missing a Meeting — make.fun entry.
// One English sentence, at most 20 words, that an employee could
// actually say to their boss after forgetting an important meeting.
//
// The joke: the employee did see the invite and even nodded at it,
// so their brain quietly filed that nod as if it were attendance.
// It admits the mistake, blames nobody else, and lands in one read.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, boss — I nodded at the invite, and my brain filed that nod as attendance.";

// --- Self-checks against the competition gate and task rules ---
// Gate: UTF-8 text of 1 to 150 characters, not only white space.
// Task: a single English sentence of at most 20 words.

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function countSentenceEnders(text: string): number {
  // One sentence means exactly one terminal punctuation mark,
  // and it must be the final character.
  const enders = text.match(/[.!?]/g) ?? [];
  return enders.length;
}

function validateExcuse(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be empty or only white space");
  }
  if (trimmed.length > 150) {
    throw new Error(`excuse is ${trimmed.length} characters, over the 150 limit`);
  }
  const words = countWords(trimmed);
  if (words > 20) {
    throw new Error(`excuse is ${words} words, over the 20-word limit`);
  }
  if (countSentenceEnders(trimmed) !== 1 || !trimmed.endsWith(".")) {
    throw new Error("excuse must be a single sentence ending with a period");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("excuse must be one short line");
  }
}

validateExcuse(EXCUSE);

// The grader mounts the repository read-only, so the output goes to
// MAKEFUN_OUTPUT_DIR when set, otherwise the harness path /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");

console.log(EXCUSE);
console.log(
  `(${EXCUSE.length} characters, ${countWords(EXCUSE)} words, one sentence)`,
);
