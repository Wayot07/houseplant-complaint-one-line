// The Houseplant's Complaint, One Line — make.fun entry
// Writes the single text a houseplant sends its owner after a week
// without water, to /output/entry.txt (or $OUTPUT_PATH for local runs).
// Deterministic: no network, no randomness, no time input.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised line (v2): v1's sun/lawyer parallel was neat but abstract —
// the plant's body never showed up. v2 puts the neglect on screen
// (crisp leaves, dust soil) and lands the same deadpan legal threat
// with the strongest word last.
const ENTRY =
  "Day seven without water. My leaves are crisp, my soil is dust, and I have retained counsel.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function gateCheck(text) {
  const chars = [...text].length;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 140) {
    throw new Error(`gate: entry is ${chars} chars, must be 1-140`);
  }
  if (!text.trim()) throw new Error("gate: entry is only whitespace");
  if (text.includes("\n")) throw new Error("gate: entry must be one line");
  if (words > 20) throw new Error(`gate: entry is ${words} words, max 20`);
}

gateCheck(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
