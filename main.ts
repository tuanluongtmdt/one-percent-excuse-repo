// One Percent Excuse — a make.fun one-liner entry.
// The laptop speaks its dying excuse at 1% battery and writes
// exactly one line to /output/entry.txt.
const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "I held one percent for forty minutes just to watch you panic, and honestly, it was worth it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });

// Gate: one line, UTF-8, 1-200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate (${LINE.length} chars)`);
}
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
