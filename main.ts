// Funniest Error Message for Real Life Wins
// Entry for make.fun bounty u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
// Writes one single-sentence error message to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The joke, in brief: everyone has overslept because the alarm somehow
// did not wake them. Here the alarm is the system, and it is the one
// that gave up waiting — Error 408 Request Timeout, the real HTTP code
// for a client that took too long to respond. The code feeds the joke:
// the alarm clock timed out waiting for you, then went back to sleep
// without you. The punchline lands late, in the last words.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Error 408: Request Timeout — your alarm clock gave up waiting and went back to sleep without you.";

// The gate: /output/entry.txt must be UTF-8 text of 1-180 characters,
// not only whitespace. The brief adds: one sentence, at most 25 words,
// with a realistic error code attached. The code must be a real one —
// 408 Request Timeout — and must feed the joke instead of interrupting
// it, so the gate also checks the line carries the code and the everyday
// problem it names (the alarm clock that gave up waiting). Collect every
// violation and fail loudly with all of them at once instead of writing
// an invalid entry.
function validateLine(line) {
  const problems = [];

  if (line.length < 1 || line.length > 180) {
    problems.push(`length must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("must be a single block with no newline characters");
  }
  if (!line.trim()) {
    problems.push("must not be only whitespace");
  }
  // One sentence: no period followed by a space inside the line, and the
  // line must end with its single terminal full stop.
  if (line.slice(0, -1).includes(". ")) {
    problems.push("must be a single sentence, not several");
  }
  if (!line.endsWith(".")) {
    problems.push("must end with a full stop");
  }
  // At most 25 words, split on whitespace.
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    problems.push(`at most 25 words, got ${words.length}`);
  }
  // A realistic error code must lead the message: "Error 408: Request
  // Timeout" — a real HTTP status, deadpan, and the reason the alarm
  // gave up waiting.
  if (!/^Error 408: Request Timeout — /.test(line)) {
    problems.push("must open with the realistic error code 'Error 408: Request Timeout'");
  }
  // The everyday problem must be in the line: the alarm clock.
  if (!line.includes("alarm clock")) {
    problems.push("must name the everyday problem (the alarm clock)");
  }
  // The punchline must land late: the last words carry it.
  if (!line.endsWith("went back to sleep without you.")) {
    problems.push("must end on the punchline, late in the sentence");
  }

  if (problems.length > 0) {
    throw new Error(`invalid entry line: ${problems.join("; ")}`);
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outDir}/entry.txt`);
