import { mkdirSync, writeFileSync } from "node:fs";

const line: string = "At 1%, your login code expires in 30 seconds. So do I. It's 482—";

// Count Unicode code points so multi-byte characters (e.g. the em dash) count once.
const charCount: number = [...line].length;

if (charCount < 1 || charCount > 200 || line.trim().length === 0) {
  throw new Error("entry must be 1-200 chars and not only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
