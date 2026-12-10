// Funniest Error Message for Real Life Wins
// https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
//
// A program that writes one single-sentence error message for an everyday
// human problem — oversleeping — with a realistic error code attached,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The entry:
//   Error 408: Request Timeout — your alarm clock gave up waiting and went back to sleep without you.
//
// Why it works: oversleeping is instantly recognisable; 408 Request Timeout
// is a real HTTP code and feeds the joke (the alarm timed out waiting for
// you); the punchline lands in the last words; good-natured, nobody is
// the butt of the joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: one sentence, 18 words, 97 characters.
const LINE =
  "Error 408: Request Timeout — your alarm clock gave up waiting and went back to sleep without you.";

// Full gate from the bounty rules and brief, checked before writing:
// - /output/entry.txt is UTF-8 text of 1 to 180 characters, not only whitespace
// - one single sentence (exactly one sentence-ending full stop)
// - at most 25 words
// - a realistic error code attached, deadpan and feeding the joke:
//   "Error 408: Request Timeout" is a real HTTP status code
// - names the everyday problem (the alarm clock) and ends on the punchline
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const sentenceEnds = (line.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !line.trimEnd().endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`entry must be at most 25 words, got ${words}`);
  }
  if (!line.startsWith("Error 408: Request Timeout")) {
    throw new Error("entry must start with the realistic code 'Error 408: Request Timeout'");
  }
  if (!line.toLowerCase().includes("alarm clock")) {
    throw new Error("entry must name the everyday problem (the alarm clock)");
  }
  if (!line.trimEnd().endsWith("without you.")) {
    throw new Error("entry must end on the punchline");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
