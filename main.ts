// Last Words at 1 Percent — entrypoint.
// Writes the one-line entry to /output/entry.txt as UTF-8.
// Spec: 1-200 characters, plain text.
// The line syncs two 30-second countdowns — a login code expiring
// and a phone dying at 1% — and cuts off mid-code as the phone dies.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "At 1%, your login code expires in 30 seconds. So do I. It's 482—";

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry length ${length} is outside 1-200 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
