import { mkdirSync, writeFileSync } from "node:fs";

// Fresh angle vs saturated emotional-support/is-odd/transitive-count titles: maintainer-burnout avoidance, real dependency-culture texture (abandoned packages, issues tab), punchline last, one read.
const entry = "Just one more dependency: if I write those three lines myself, I become the maintainer—and I've seen what the issues tab does to maintainers.";

if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error("entry must be 1-200 characters and not only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
