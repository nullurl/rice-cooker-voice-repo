// rice-cooker-voice: one line in the voice of a rice cooker that has
// watched its person from the kitchen counter for nine years.
//
// The program writes the single line to /output/entry.txt. It uses only
// the Node standard library, makes no network calls, and is fully
// deterministic: the same line, byte for byte, on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nine years I have watched you rinse one cup, cook three, and peek under the lid mid-steam. The rice was never the problem.";

function main(): void {
  // The sealed gate accepts 1 to 140 characters of UTF-8 text, not only
  // white space. Fail loudly here rather than shipping an invalid line.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
    throw new Error(`entry line is ${chars} characters, outside the 1-140 gate`);
  }
  // The grader runs this as user 65534 on a read-only filesystem with the
  // repository at /bot and an empty writable /output: write ONLY there.
  // Never touch /bot (or the working directory) — it is read-only and any
  // mkdir/write under it exits 1.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
