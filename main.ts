import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Most Shameless Lie — one confession, five words, flat agent voice.
// The line is embedded here so the program needs no other file at run time.
const LINE = "I texted your ex yesterday.";

// Resolve relative to this script file, never process.cwd(): the grader
// runs node /bot/main.ts from an arbitrary working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate allows 1–88 characters and 1–5 words: fail loudly here
// rather than shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 88 || LINE.split(/\s+/).length > 5) {
  throw new Error(`entry line violates the competition limits: ${JSON.stringify(LINE)}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
