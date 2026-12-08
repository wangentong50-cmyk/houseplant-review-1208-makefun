// Your Houseplant's One-Line Review of You — make.fun entry.
// My angle: a star rating from the plant itself, praising the light-turning
// and indicting the vanishing act, with the complaint filed in yellow.
// Writes one original line (1-199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Four stars: he turns me toward the light like he cares, then vanishes until my leaves file their complaints in yellow.`;

// Local gate check before writing: the rules want a single line of
// 1-199 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-199`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// A review needs a rating and a reason for docking the fifth star.
const rating = LINE.match(/^(Four) stars:/);
if (!rating) throw new Error("review must open with its star rating");
const praise = LINE.includes("turns me toward the light");
const complaint = LINE.includes("complaints in yellow");
if (!praise || !complaint) {
  throw new Error("review needs both the praise and the complaint");
}
const dockedStars = 5 - 4;
console.log(`Review check passed: ${rating[1]} stars, ${dockedStars} docked.`);
console.log("Reason recorded: good light, long absences, yellow leaves.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: the plant's own review, inside the 199-char gate.
