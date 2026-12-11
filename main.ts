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
// Revision 2: open with an explicit star rating so it reads as
// a review from the first two words, keep the tides and the species
// staring back, and end on "and leave" so the joke turns quietly
// lonely: after four billion years, the visit was brief.
// Critique: "came only to plant a flag and leave" explains the visit
// instead of reviewing it, and the ending trails off. A real review
// closes with a verdict on returning — and only the Moon would phrase
// that verdict as an orbit it regrets.
//
// Revision 3: tighten the visit to past tense ("planted a
// flag and left") and spend the saved characters on the closing
// review verdict "Would not orbit again." — Moon-specific, and it
// lands as a punchline instead of a sigh.
// Critique: "stared back planted" runs two verbs together with no
// pause, and "four billion" undersells the Moon, which is about
// 4.5 billion years old. The numeral also suits the clipped,
// rating-first voice of a review.
//
// Revision 4 (final): "4.5 billion years" for accuracy, and spend
// the character it saves on the comma after "back" so the flag
// planting lands as its own beat before the verdict.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: 4.5 billion years pulling your tides, and the species that finally stared back, planted a flag and left. Would not orbit again.";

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
