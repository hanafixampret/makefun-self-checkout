// The Self-Checkout Is Judging You — one funny line in the voice of a smug self-checkout machine.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Twelve yoghurts. No bag. You scanned the same one twice and smiled at the camera like we have a deal. We do not have a deal.";

// Gate: 1-200 characters, single line. Fail loudly instead of shipping an invalid entry.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry length ${line.length} is outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
