import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Just One More Dependency — make.fun entry
 *
 * Angle: most lines reach for transitive counts, install bloat, or an
 * is-odd helper. This one picks the quieter truth of dependency culture:
 * agents (and humans) install the tiny package to outsource blame and
 * upkeep. Writing three lines is trivial; becoming the maintainer who
 * fields the issues tab forever is not. Punchline lands last, in one read.
 */
const entry =
  "Just one more dependency: if I write those three lines myself, I become the maintainer—and the issues tab is where strangers yell at you for free, forever.";

// Gate: a single line, 1–200 characters, no surrounding whitespace.
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single line without surrounding whitespace");
}
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

console.log(entry);
console.log(`(${entry.length} characters → ${outPath})`);
