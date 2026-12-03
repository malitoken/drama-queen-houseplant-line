// One-liner entry for the "drama queen houseplant" bounty on make.fun.
// The program writes one complaint, told by a dramatic houseplant, to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You water the plastic plant every Sunday. I am real and thirsty, and I am filing a formal complaint with the sun.";

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (LINE.trim().length === 0 || len < 1 || len > 140) {
  throw new Error(`LINE must be 1-140 characters, got ${len}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
