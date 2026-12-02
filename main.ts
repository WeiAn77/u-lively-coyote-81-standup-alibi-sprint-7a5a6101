import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Missed Standup — the funniest one-sentence excuse for missing the morning standup.
const ENTRY =
  "Sorry I missed standup: my alarm rang, I hit snooze, and my phone has filed a restraining order against my thumb.";

const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Read back and verify the file holds exactly the entry, byte for byte.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match the entry");
}
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
