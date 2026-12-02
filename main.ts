// The Dinner Table Argument Line — make.fun entry
// Writes one sharp, original, unpopular food opinion to /output/entry.txt.
// The line: salting before tasting is a vote of no confidence in the cook —
// a stance everyone at the table has a stake in, and one the salter will
// defend out loud. Single sentence, well under the 180-character cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Anyone who salts their food before tasting it has already voted against the cook.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: one line, 1–180 characters, not only
// whitespace. Fail loudly instead of emitting an entry the scorer rejects.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} characters (limit 180)`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
