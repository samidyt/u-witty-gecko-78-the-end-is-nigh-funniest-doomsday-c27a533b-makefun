import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "February 29, 2028: leap day comes to collect the extra day it lent us, plus interest, and repossesses the Earth.";

const outputPath = "/output/entry.txt";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outputPath}`);
