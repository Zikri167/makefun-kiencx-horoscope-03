import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One deterministic line: Libra weighs every word and softens the code
// review — then meets the softened comment again, quoted in the
// postmortem, where kind words keep their receipts.
const entry =
  "Libra: Venus weighs every word; you will soften the code review, and the softened comment will be quoted in the postmortem.";

// Fail loudly rather than write an entry the gate refuses: the scorer
// wants UTF-8 text of 1–159 characters, not only whitespace, one line.
const charCount = [...entry].length;
if (
  charCount < 1 ||
  charCount > 159 ||
  entry.trim() === "" ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error(`entry out of gate: ${charCount} characters`);
}

const OUTPUT_PATH = "/output/entry.txt";
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
