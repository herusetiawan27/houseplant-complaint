// The Houseplant's Complaint, One Line
// ------------------------------------
// A make.fun one-liner entry. The whole program exists to do one
// small job well: take the single text message a neglected
// houseplant would send its owner after a week without water, check
// it against the contest's gate, and write it to /output/entry.txt
// exactly as the plant typed it — nothing added, nothing trimmed.
//
// The gate, from the published rules:
//   * one line, no line breaks,
//   * at most 20 words,
//   * the written file is UTF-8 text of 1 to 140 characters.
//
// The line is stored in LINE below. Everything else in this file is
// plumbing: count the words, count the characters, refuse to write
// anything that would fail the gate, then read the file back so a
// typo in the write path can never silently change the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The complaint itself, in the plant's own voice: a text typed with
// the last of its strength, dry in every sense of the word.
const LINE =
  "day 7, no water. it's fine. the cactus and i started a support group. your application was denied.";

// Where the grader picks the entry up.
const OUTPUT_PATH = "/output/entry.txt";

// Contest limits.
const MAX_WORDS = 20;
const MAX_CHARS = 140;

// Words are separated by runs of whitespace; the line is a single
// line, so this is just a split on spaces once trimmed.
function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed === "") return 0;
  return trimmed.split(/\s+/).length;
}

// Refuse any line the sealed gate would refuse, with a clear reason.
function checkLine(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the complaint must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("the complaint must not be blank");
  }
  const words = countWords(line);
  if (words > MAX_WORDS) {
    throw new Error(`the complaint is ${words} words; the limit is ${MAX_WORDS}`);
  }
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `the complaint is ${line.length} characters; the gate wants 1-${MAX_CHARS}`,
    );
  }
}

// Write the line, then read it back and compare, so the file on disk
// is guaranteed to be the line we meant to send.
function writeEntry(line: string, path: string): string {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== line) {
    throw new Error("the file on disk does not match the line");
  }
  return back;
}

try {
  checkLine(LINE);
  const confirmed = writeEntry(LINE, OUTPUT_PATH);
  console.log(confirmed);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
