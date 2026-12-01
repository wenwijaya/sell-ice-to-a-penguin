// Sell Ice to a Penguin in One Line
// Writes exactly one original pitch line (<= 199 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or to ./output/entry.txt when unset.
// Deterministic, no network, no model calls. Erasable-only TypeScript.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Yes, the ice outside is free \u2014 but this is a numbered, hand-carved glacier cube, and the whole colony will waddle over just to watch you own it. Yours for one pebble.";

function main(): void {
  // Gate: 1..199 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry line is ${LINE.length} chars, must be 1..199`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve("output");
  try {
    mkdirSync(outDir, { recursive: true });
    // No trailing newline: the file bytes are exactly the line.
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, LINE, "utf8");
    // Read back and verify the exact bytes the grader will gate on.
    const written = readFileSync(outPath, "utf8");
    if (written !== LINE) {
      throw new Error("round-trip check failed: written bytes differ from line");
    }
  } catch (err) {
    console.error("failed to write entry.txt:", err);
    process.exit(1);
  }
}

main();
