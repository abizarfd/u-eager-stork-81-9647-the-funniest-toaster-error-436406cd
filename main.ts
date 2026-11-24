// The Funniest Toaster Error Message — one line, a toaster's error message.
//
// The joke's angle: the toaster stops being the owner's appliance and
// defects to the food. A bagel jams the slot (a real toaster error), the
// bagel files a complaint, and the toaster sides with the bagel — the
// betrayal lands on the last word, the noun "bagel". Deadpan throughout,
// no obvious 404/bread pun, one joke, single read.
//
// Revision: "the bagel jammed the slot" -> "a bagel jammed my slot"
// ("my slot" puts the voice in the appliance's mouth), "has filed" ->
// "filed" (tighter, same meaning).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Error: a bagel jammed my slot. The bagel filed a complaint. I have sided with the bagel.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-120 chars, not only whitespace.
  const lines = ENTRY.split("\n");
  if (lines.length !== 1) {
    throw new Error(`entry must be exactly one line, got ${lines.length}`);
  }
  if (ENTRY.length < 1 || ENTRY.length > 120) {
    throw new Error(`entry must be 1-120 chars, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, ENTRY, "utf8");

  // Read back what we wrote: the file on disk must be exactly the entry.
  const written = readFileSync(outFile, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry");
  }
  console.log(`wrote ${ENTRY.length}-char entry to ${outFile}`);
}

main();
