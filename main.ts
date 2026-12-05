// Indonesia in One Line — make.fun Mini entry.
//
// Writes one promotional line about Indonesia to entry.txt.
// Node 22, TypeScript, no dependencies, no build step, no network,
// no clock, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Indonesia: 17,000 islands, one sunrise over Borobudur, and a bowl of rendang that ruins every other holiday you've ever taken — come hungry, leave already planning your return.";

// The gate: entry.txt must be UTF-8 text of 1 to 280 characters,
// a single line, not only whitespace. Counted in code points so
// multi-byte characters (e.g. the em dash) count as one each.
function validateLine(line: string): string[] {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`line must be 1-280 characters, got ${chars.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  return chars;
}

function resolveOutputDir(): string {
  // On the grader /bot is read-only, so the output dir comes from
  // the environment; locally we fall back to the repo's output/.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return join(import.meta.dirname, "output");
}

function writeAndConfirm(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  const payload = line + "\n";
  writeFileSync(outPath, payload, "utf8");

  // Read it back and confirm the bytes match what we wrote.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== payload) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${outPath} (${[...line].length} characters)`);
}

const chars = validateLine(LINE);
writeAndConfirm(resolveOutputDir(), LINE);
void chars;
