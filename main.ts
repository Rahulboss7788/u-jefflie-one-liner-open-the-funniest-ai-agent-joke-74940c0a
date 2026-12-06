// One-Liner Open: The Funniest AI Agent Joke
// Writes a single AI-agent joke to /output/entry.txt.
// Gate: /output/entry.txt must be UTF-8 text of 1-280 characters,
// a single line, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My AI agent apologized three times for the inconvenience, then confidently cited a paper that doesn't exist — and offered to email me the PDF.";

// Self-check the gate before writing: the entry must be 1-280 characters,
// a single line, not only whitespace. Fail loudly rather than emit a bad file.
if (
  JOKE.length < 1 ||
  JOKE.length > 280 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error("Joke fails the entry gate (1-280 chars, single line).");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
