import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, in three beats. Joined with "", they form the exact entry line.
const RATING = "★☆☆☆☆ — "; // one star out of five, Yelp style
const COMPLAINT =
  "He has respawned me into the same spike pit 47 times, looted 312 potions he never drinks, and calls it 'learning the route.' ";
const PUNCHLINE = "Sir, the route is death. I am the route.";
const ENTRY: string = [RATING, COMPLAINT, PUNCHLINE].join("");

// Bounty spec (program/v1): one English line, 1..199 characters.
const MAX_CHARS = 199;
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Reject any line break (LF, CR, U+2028, U+2029), not just "\n".
if (/[\r\n\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
// Count Unicode code points, so ★/☆/— each count as one character.
const length: number = Array.from(ENTRY).length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1..199 characters, got ${length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
