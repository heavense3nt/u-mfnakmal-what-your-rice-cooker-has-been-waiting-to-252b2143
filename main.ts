// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
//
// One line, in the rice cooker's own voice: a patient machine that has
// watched its person lift the lid to check the rice, night after night,
// for six years — and finally says the thing it has held in.
//
// Node 22, standard library only. Writes the line to entry.txt inside
// MAKEFUN_OUTPUT_DIR (the grader mounts it at /output), with no trailing
// newline, so the file is exactly the line the judge reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. 105 characters, one line, no trailing newline.
// Specific detail a counter-top machine really would notice (the lid
// lifted to peek, every night), turn saved for the last few words.
const LINE =
  "Every night you lift my lid to check the rice, as if after six years it might have learned to lie to you.";

// The grader sets MAKEFUN_OUTPUT_DIR to /output; fall back to /output
// when it is unset. Used exactly as given when absolute.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: 1-140 characters, not only whitespace,
// exactly one line. Fail loudly instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, gate needs 1-140`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
