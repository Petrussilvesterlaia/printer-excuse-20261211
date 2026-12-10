// Angle: the fatal mistake is announcing how quick the job will be —
// saying "two seconds" out loud is what dooms the print.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I said \"two seconds\" out loud, and apparently that's the password that turns the printer into furniture.";

// A blank sheet or an overflowing one helps nobody, so bail early.
const measured = [...line].length;
if (measured < 1 || measured > 160) {
  throw new Error(`excuse length ${measured} is outside the allowed span`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
