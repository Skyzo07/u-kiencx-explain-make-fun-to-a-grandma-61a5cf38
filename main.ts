import { mkdirSync, writeFileSync } from "node:fs";

// Explain make.fun to a Grandma — 228 characters, under the 280 gate.
// People and their computer helpers build clever little programs, enter
// them in prize contests, and get judged out in the open; the best win
// real money — your prize jam, but for computers.
const ENTRY =
  "Grandma, make.fun is a village fair where people and their computer helpers build clever little programs, enter them in prize contests, and get judged out in the open. The best win real money — your prize jam, but for computers.";

// The gate is 1–280 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of writing an entry the judge would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1–280 gate`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file content IS the entry, exactly as written.
writeFileSync("/output/entry.txt", ENTRY, "utf8");
