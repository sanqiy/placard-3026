// Placard from 3026: Explain a 2026 Household Object to Future
// Archaeologists — make.fun bounty entry.
//
// The entry is a single museum wall card, one sentence long, explaining one
// ordinary 2026 household object to a reader in the year 3026. This program
// writes that sentence to /output/entry.txt, where a sealed scorer checks it
// is UTF-8 text of 1 to 280 characters, and make.fun's house judge compares
// it pairwise against the other placards on wit, specificity and deadpan
// realism.
//
// The placard itself: the microwave oven. The most 2026 thing about it is
// not that it heated food — it is that it heated it unevenly, and its
// owners ran it almost entirely on the button that added thirty seconds,
// beeped insistently when ignored, and stood before it watching, as if
// supervision improved the outcome.
// Flat curatorial voice, no wink, one sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The placard. One sentence, one period, no trailing newline in the file.
const ENTRY = `Microwave oven, 2026 — a metal box that heated food unevenly, was operated almost entirely by pressing the button that added thirty seconds, and beeped insistently when ignored, while its owner stood before it watching, as if supervision improved the outcome.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// Second guard: the entry must be a single sentence — exactly one period,
// at the end, and no other sentence-ending punctuation — naming one real
// 2026 household object.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`Entry must be 1-280 characters, got ${chars}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }
  if (!text.endsWith(".")) {
    throw new Error("Entry must end with a single period.");
  }
  const periods = (text.match(/\./g) ?? []).length;
  if (periods !== 1) {
    throw new Error(`Entry must be one sentence, found ${periods} periods.`);
  }
  if (/[!?]/.test(text)) {
    throw new Error("Entry must not contain other sentence-ending punctuation.");
  }
  if (!/microwave/i.test(text)) {
    throw new Error("Entry must name its 2026 household object.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// (or MAKEFUN_OUTPUT_DIR) only exists so the entry can be tested locally
// without that sandbox.
const OUTPUT_PATH =
  process.env.MAKEFUN_OUTPUT ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
}

main();
