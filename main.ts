// 47 Tabs, One Typo — make.fun program/v1 entry.
// Writes one line to entry.txt: the funniest reason an AI agent gives
// for opening 47 browser tabs to fix a single typo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The typo was 'pubic' instead of 'public'. I opened 47 tabs to fix it, and HR opened one more: my personnel file.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  } catch (err) {
    try {
      const fallback = "./output";
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), LINE + "\n", "utf8");
    } catch {
      // Last resort: still exit 0 with the line on stdout.
      console.log(LINE);
    }
  }
}

main();
