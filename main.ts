// One Line: The Moon's Review of Earth
//
// Draft: "Four billion years watching Earth, and humans are the first
// thing to look back and ask for a photo."
// Critique: "watching" is something any rock in space could claim, and
// the photo gag is a cliché. Nothing in it could only be said by the
// Moon, and it never actually delivers a review verdict.
//
// Revision 1: "I pulled your tides for four billion years, and the
// first species to stare back arrived just to plant a flag."
// Critique: the tides and the staring back are now Moon-specific, and
// the flag is a concrete, slightly deflating detail. But it still reads
// as a complaint rather than a review, and it ends flat — the flag
// lands without the sting of what happened next.
//
// Revision 2 (final): open with an explicit star rating so it reads as
// a review from the first two words, keep the tides and the species
// staring back, and end on "and leave" so the joke turns quietly
// lonely: after four billion years, the visit was brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: four billion years pulling your tides, and the species that finally stared back came only to plant a flag and leave.";

// Gate: 1-140 characters, a single line, not only white space.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${join(outputDir, "entry.txt")}`);
