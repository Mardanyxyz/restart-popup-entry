import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// The entry line: a brutally honest "Restart Required to Install Updates"
// popup that lands one click before a job application is submitted.
const LINE =
  "Update ready. Restart now — your 40 unsaved tabs and the job application you were one click from submitting will not survive. You have 10 seconds to grieve.";

const out = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(out, LINE, "utf8");
const back = readFileSync(out, "utf8");
if (back !== LINE) throw new Error("round-trip mismatch");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) throw new Error("entry is only whitespace");
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`length ${LINE.length} outside the 1-199 gate`);
}
console.log(`wrote ${LINE.length} chars to ${out}`);
