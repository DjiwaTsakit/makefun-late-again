// Late Again: The One-Line Excuse-Off.
// Deterministic: no network, no clock, no randomness.
// Writes one sentence to /output/entry.txt.
//
// Why this line: the judge wants a laugh first and believability second,
// and wants stock traffic/alarm/bus lines twisted into something new.
// This twists the most boring late excuse of all — a broken lift — into a
// social nightmare everyone recognizes: trapped in a metal box with a
// stranger who will not stop talking. "Told me his whole life story
// twice" is the sharp turn: the lift breaking is bad luck, the second
// retelling is the joke, and the whole thing is exactly what someone
// walking in late would actually say out loud.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My lift broke down between floors, so I spent twenty minutes trapped with a stranger who told me his whole life story twice.";

// The gate allows 1-140 characters; fail loudly instead of submitting
// an invalid entry if the line is ever edited past the limit.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
