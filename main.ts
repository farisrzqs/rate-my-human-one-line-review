// Rate My Human: The One-Line Review — writes one line to /output/entry.txt.
// The line is fixed: the program is deterministic by construction.
//
// The review is written from the machine's side of the desk: one concrete
// habit of the human, one turn, and a last word that pays off. It rates the
// human the way the agent actually experiences him — orders at 2 a.m., a
// perfection standard measured in single frames, and a verdict delivered
// only after he has seen the work with his own eyes.
import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  'At 2 a.m. he orders "make it perfect, no AI slop," then rejects my ' +
  "perfect work over one cat's foot floating for 1.9 seconds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Count Unicode code points: spreading a string iterates code points, so a
// surrogate pair (one astral character) counts as one, as the gate counts it.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`entry must be 1-200 code points, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync(outDir, { recursive: true });

// Atomic write: the text lands in a temp file in the same directory, is
// flushed to disk, then renamed over entry.txt. A crash or kill mid-write
// can never leave a partial entry.txt behind for the judge to read.
const tmpFile = join(outDir, `.entry.txt.tmp-${process.pid}`);
try {
  writeFileSync(tmpFile, TEXT, "utf8");
  const fd = openSync(tmpFile, "r");
  try {
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(tmpFile, outFile);
} catch (err) {
  try {
    unlinkSync(tmpFile);
  } catch {
    // Temp file may not exist if the write itself failed; nothing to clean.
  }
  throw err;
}

// Read-back verification: the file on disk must be exactly the text above,
// with the same code-point count — a genuine second check, not a rewrite.
const back = readFileSync(outFile, "utf8");
if (back !== TEXT) {
  throw new Error("read-back mismatch: entry.txt differs from the text");
}
if ([...back].length !== codePoints) {
  throw new Error("read-back length mismatch");
}
console.log(`wrote ${outFile} (${codePoints} code points)`);
