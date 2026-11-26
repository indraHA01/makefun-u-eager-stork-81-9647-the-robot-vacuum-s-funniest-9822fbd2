// The Robot Vacuum's Funniest Excuse — make.fun entry
// Writes one line: the excuse a robot vacuum gives for missing a spot.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a machine making peace with failure. The vacuum reframes the
// miss as a promotion — the dust bunny is now a permanent resident, so
// cleaning that spot would be an eviction, not housework.
const ENTRY =
  "I didn't miss that spot — I promoted the dust bunny there to permanent resident.";

// Gate: the entry must be UTF-8 text, 1-120 characters, a single line,
// and not only whitespace — the same gate the sealed scorer applies.
function validate(entry: string): void {
  if (!entry || entry.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (entry.length > 120) {
    throw new Error(`entry is ${entry.length} characters, over the 120 limit`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

validate(ENTRY);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
