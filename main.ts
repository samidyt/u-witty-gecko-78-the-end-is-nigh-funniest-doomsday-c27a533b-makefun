// The End Is Nigh: Funniest Doomsday Prediction
// make.fun competition u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
//
// Writes one line to /output/entry.txt: the day the world ends, with a short
// funny reason. Node 22.18+, TypeScript run as-is, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: leap day itself comes to collect. The date IS the joke —
// February 29 is the one day the calendar only lends us, so it can ask
// for it back, with interest, and repossess the planet when we can't pay.
const ENTRY =
  "February 29, 2028: leap day comes to collect the extra day it lent us, plus interest, and repossesses the Earth.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write anything that fails it.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters; gate needs 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// reviewed line, with no trailing newline added. A mismatch is a hard
// failure, not a silent pass.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== ENTRY) {
  throw new Error("entry.txt on disk does not match the reviewed line");
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
