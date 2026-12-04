// one-liner-wallet-emoji: exactly one emoji showing what a crypto wallet
// looks like today. Writes the emoji to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: exactly one emoji, nothing else, no trailing newline.
const LINE = "\u{1FAE0}";

// The gate wants exactly one emoji: refuse to write anything else.
if (Array.from(LINE).length !== 1) {
  throw new Error(`Entry must be exactly one emoji, got ${Array.from(LINE).length} code points`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
