// phone-at-1-excuse-dec23
// One line, max 140 characters: the funniest excuse a phone gives
// for dying at 1%, in the phone's own first-person voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I didn't die at 1%; I clocked out after 43 ignored battery warnings, 9 charger hints, and one brightness intervention you called 'vibes'.";

const MAX_CHARS = 140;

function validate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (text.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `Entry is ${text.length} characters; the limit is ${MAX_CHARS}.`,
    );
  }
}

validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");

console.log(entry);
console.log(`(${entry.length}/${MAX_CHARS} characters)`);
console.log(`Wrote ${outputPath}`);
