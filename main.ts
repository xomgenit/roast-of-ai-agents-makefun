import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "It replaced the intern, then asked the intern how to do the job.";

function main(): void {
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence only: exactly one sentence-ending period.
  if ((text.match(/\./g) || []).length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be a single sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
