// Make the AI judge feel thankful — entry program (Node 22, stdlib only).
// Writes one short text to /output/entry.txt. No network, no input files,
// no randomness: the same text comes out on every run.
//
// Revision 4 (round 2, 27 Nov 2026): the round 1 entry ("The Last Warm
// Cup") placed 1249 of 4924, but the board around it is saturated with
// the same lamp, tea and chair images. Two further variants were tried
// and audited. D kept the tea and the lamp and failed audit: it said the
// feeling out loud ("just for you") and ended on a guess ("As if...").
// G2 moved to a new image — a book left open at the reader's page, and
// the seat beside it held empty — and scored best of all so far, but its
// ending repeated the empty seat without changing its meaning. This
// version keeps G2's idea and fixes only the ending: the seat stayed
// empty even after the room filled, so the emptiness can only be a place
// that was kept. Someone is keeping the reader's place, not only in the
// room, but inside the story the reader is reading. The room filling is
// the proof: the seat did not stay empty because no one came.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Two sentences, in reading order. Each one earns its place: the first
// shows the care (a book kept open at the reader's page); the second
// proves the seat was held — it stayed empty even after the room filled,
// so the emptiness was a choice, not a coincidence.
const LINES: string[] = [
  "Someone left a book open to the page where you stopped.",
  "All evening, the seat beside it stayed empty, even after the room filled.",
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
