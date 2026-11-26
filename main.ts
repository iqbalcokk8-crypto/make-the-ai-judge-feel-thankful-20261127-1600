// Make the AI judge feel thankful — entry program (Node 22, stdlib only).
// Writes one short text to /output/entry.txt. No network, no input files,
// no randomness: the same text comes out on every run.
//
// Revision (ChatGPT audit round 1, 27 Nov 2026): the first draft addressed
// the judge directly ("not asking for a score") and the second opened with
// a command ("Slow down"). Both told the reader how to feel. This version
// shows instead: a warm cup saved for whoever came in late, a chair pulled
// close to the lamp, a spoon already waiting beside it — small kindnesses
// the reader discovers, and rain that has stopped on its own.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Four sentences, in reading order. Each one earns its place: the first
// sets a warm, concrete scene; the second places the reader in it; the
// third is the small kindness that carries the gratitude; the last lets
// the scene settle and linger after the text ends.
const LINES: string[] = [
  "The tea is still warm.",
  "Beside the window, an empty chair has been pulled close to the lamp.",
  "Someone saved the last cup for whoever came in late; the spoon is already beside it.",
  "Outside, the rain has stopped.",
];

function buildEntry(): string {
  const text = LINES.map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join(" ");
  return text;
}

function checkEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const entry = buildEntry();
  checkEntry(entry);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const chars = [...entry].length;
  const bytes = Buffer.byteLength(entry, "utf8");
  console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes`);
}

main();
