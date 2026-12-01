import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Release Notes From Real Life: one changelog line for a minor life bug.
const line =
  "v4.8.0 / Known issue #311: 11:47 p.m. fridge-light inspection of the third cheese slice remains unpatched; evidence already eaten.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} is outside 1-160 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("written entry does not match the intended line");
}
if (written.trim().length === 0 || written.length < 1 || written.length > 160) {
  throw new Error("written entry failed the 1-160 character gate");
}

console.log(`wrote /output/entry.txt (${written.length} chars)`);
console.log(written);
