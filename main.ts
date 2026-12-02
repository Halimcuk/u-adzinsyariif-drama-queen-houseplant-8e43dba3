// Drama Queen Houseplant — make.fun one-liner entry.
// The entry is a single fixed string: a wilting diva houseplant performing
// its death scene after being skipped at watering time. The line is 108
// characters — one breath, under the 140-character one-liner ceiling.
// Deterministic by design — no randomness, no timestamps, no input — so
// every run writes byte-identical output to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You watered every plant except me, so now I am performing my death scene in front of the empty watering can.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${outPath} (${ENTRY.length} chars)`);
