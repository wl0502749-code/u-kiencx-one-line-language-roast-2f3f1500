// One-Line Language Roast — entry for make.fun
// Writes a single-line roast of a programming language to /output/entry.txt.
// The roast must be 1-160 UTF-8 characters, one line, naming its language.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Go's error handling is `if err != nil` copy-pasted until your function reads like a terms-of-service agreement.";

// The gate requires 1-160 UTF-8 characters, not only whitespace: refuse to
// write anything that would fail it instead of shipping a bad entry.
const length = [...ROAST].length;
if (length < 1 || length > 160 || ROAST.trim() === "") {
  throw new Error(`roast is ${length} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(ROAST);
console.log(`(${[...ROAST].length} characters)`);
