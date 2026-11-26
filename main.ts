// One-Sentence Absurd Invention Pitch (v3).
// Reads the single-sentence pitch stored beside this script and copies it
// byte-for-byte into the output directory the grader provides. No deps,
// no network, deterministic: identical input bytes in, identical bytes out.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");

const pitch = readFileSync(sourcePath, "utf8").trimEnd();

if (pitch.length === 0) {
  throw new Error("entry.txt is empty");
}
if (pitch.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
if (pitch.length > 220) {
  throw new Error(`entry is ${pitch.length} chars, over the 220-char cap`);
}
if ((pitch.match(/\./g) || []).length !== 1 || !pitch.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
