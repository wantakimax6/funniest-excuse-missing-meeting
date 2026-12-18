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

function utf8ByteLength(text: string): number {
  // The gate counts the stored UTF-8 text, so measure bytes as well
  // as characters: a multibyte dash must not slip past the limit.
  return new TextEncoder().encode(text).length;
}

function codePointLength(text: string): number {
  // Count Unicode code points rather than UTF-16 code units, so the
  // character limit means the same thing for every script.
  return [...text].length;
}

function validateExcuse(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse must not be empty or only white space");
  }
  if (text !== trimmed) {
    // Leading or trailing space would be invisible in entry.txt and
    // could hide a second line or padding from a human reviewer.
    throw new Error("excuse must not start or end with white space");
  }
  if (codePointLength(trimmed) > 150) {
    throw new Error(
      `excuse is ${codePointLength(trimmed)} characters, over the 150 limit`,
    );
  }
  if (utf8ByteLength(trimmed) > 150) {
    throw new Error(
      `excuse is ${utf8ByteLength(trimmed)} UTF-8 bytes, over the 150 limit`,
    );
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
  if (/[\u0000-\u001f\u007f-\u009f]/.test(trimmed)) {
    // Reject tabs and other control characters outright: the entry
    // is a single printable line, and control bytes could corrupt
    // the grader's text read or smuggle terminal escape sequences.
    throw new Error("excuse must not contain control characters");
  }
  if (/ {2,}/.test(trimmed)) {
    throw new Error("excuse must use single spaces between words");
  }
  if (/\s[,.!?;:]/.test(trimmed)) {
    throw new Error("excuse must not put a space before punctuation");
  }
  if (!/^[A-Z]/.test(trimmed)) {
    throw new Error("excuse must start with a capital letter");
  }
  if (!/[A-Za-z]\.$/.test(trimmed)) {
    // The final period must close a word, not follow a space, a
    // digit, or another punctuation mark (e.g. an ellipsis).
    throw new Error("excuse must end with a word followed by a period");
  }
  if (trimmed.slice(0, -1).includes(".")) {
    // No abbreviation-style periods inside: they would read as extra
    // sentence boundaries even though the ender count already ran.
    throw new Error("excuse must not contain a period before the final one");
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
  `(${codePointLength(EXCUSE)} characters, ${utf8ByteLength(EXCUSE)} UTF-8 bytes, ` +
    `${countWords(EXCUSE)} words, one sentence)`,
);
