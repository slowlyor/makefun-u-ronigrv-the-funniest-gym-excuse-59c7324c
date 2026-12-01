// The Funniest Gym Excuse — make.fun bounty
// u-ronigrv-the-funniest-gym-excuse-59c7324c
//
// Writes a single line — the funniest excuse for skipping the gym today —
// to /output/entry.txt. Deterministic, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Can't make the gym today — my Fitbit just congratulated me for climbing the stairs, so I've decided to retire undefeated.";

const outPath = "/output/entry.txt";

// Gate (RULES.txt): UTF-8 text, 1–200 characters, not only whitespace.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters; gate allows 1–200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars.length} characters to ${outPath}`);
