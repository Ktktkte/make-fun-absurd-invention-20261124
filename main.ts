import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-Sentence Absurd Invention Pitch (v2): copy entry.txt next to this
// script byte-for-byte into $MAKEFUN_OUTPUT_DIR/entry.txt. No deps, no
// network, deterministic. Gate: 1-220 chars, single line, non-blank.
const MAX_CHARS = 220;

// Validate the pitch against the kit gate: 1-220 characters, one single
// line, and not only whitespace. Throws with a specific reason on failure.
function validateEntry(text: string): void {
  if (text.length === 0 || text.trim().length === 0) {
    throw new Error("entry.txt is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry.txt is ${text.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(scriptDir, "entry.txt"), "utf8");
validateEntry(text);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
