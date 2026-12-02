import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The whole entry is one horoscope line. Libra, ruled by Venus, weighs
// every word before speaking — so the code review gets softened, kindly,
// and the postmortem later quotes the softened comment back, verbatim.
const horoscope =
  "Libra: Venus weighs every word; you will soften the code review, and the softened comment will be quoted in the postmortem.";

// The gate accepts UTF-8 text of 1 to 159 characters on a single line.
// Refuse to write anything outside that window instead of shipping a
// file the scorer would mark invalid.
const length = [...horoscope].length;
const breaksLine = horoscope.includes("\n") || horoscope.includes("\r");
if (length < 1 || length > 159 || horoscope.trim() === "" || breaksLine) {
  throw new Error(`horoscope length ${length} is outside the gate`);
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, horoscope, "utf8");
