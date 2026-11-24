// absurd-invention-20261124 — writes the one-sentence pitch to /output/entry.txt
// The pitch lives in entry.txt next to this script; this file only copies it out.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pitch = readFileSync(join(here, "entry.txt"), "utf8");
if (pitch.length < 1 || pitch.length > 220 || pitch.trim().length === 0) {
  throw new Error("entry.txt must be 1-220 non-whitespace characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, pitch, "utf8");
// Read back what we wrote so a silent truncation or encoding slip fails loudly.
const written = readFileSync(outPath, "utf8");
if (written !== pitch) {
  throw new Error("read-back mismatch after writing entry.txt");
}
