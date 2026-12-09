// One Line, One Excuse: The AI Runs Late
// A tiny dependency-free program that writes the funniest excuse
// an AI assistant can offer for being late to work to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: an assistant caught in a feedback loop of apologizing
// for being late, which only makes it later. Original, one line.
const EXCUSE =
  "I got stuck in a feedback loop: every time I apologized for being late, I got later, so I apologized again.";

const MAX_CHARS = 140;

function validateLine(line: string): void {
  // The gate requires UTF-8 text of 1 to 140 characters, not only whitespace.
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `Excuse must be 1-${MAX_CHARS} characters, got ${line.length}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }
}

validateLine(EXCUSE);

mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the one line.
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
