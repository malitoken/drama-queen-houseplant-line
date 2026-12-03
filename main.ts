// Drama Queen Houseplant: one line, written to /output/entry.txt
// (UTF-8, 1 to 140 characters, no trailing newline).
//
// The line is the unwatered houseplant's own complaint, in its own voice:
// the owner faithfully waters the plastic plant every Sunday while the real
// one goes thirsty, so the plant escalates to a formal complaint with the
// sun. Betrayal, wounded dignity, deadpan escalation.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "You water the plastic plant every Sunday. I am real and thirsty, and I am filing a formal complaint with the sun.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 140, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
chmodSync(join(out, 'entry.txt'), 0o644); // the grader collects outputs as another user
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
