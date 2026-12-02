import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Release Notes From Real Life — one brutally honest changelog line,
// 160 characters at most, about an everyday habit / minor life bug.
const LINE =
  "v2.7.1 \u2014 Fixed: fridge opened 11 times in one evening hoping new food would appear; Known issue: light works, willpower doesn't. (BUG-0771)";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate mirror: the entry must be 1-160 characters of UTF-8 text, not only
// whitespace, or the sealed scorer marks it invalid (Valid = 0).
function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry is ${text.length} chars, must be 1-160`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);

// Never remove the output directory itself: the grader mounts it as a
// bind mount, so only clear its children.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
