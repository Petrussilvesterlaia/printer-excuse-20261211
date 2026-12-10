// Angle: the fatal mistake is announcing how quick the job will be —
// saying "two seconds" out loud is what dooms the print.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I said \"two seconds\" out loud, and apparently that's the password that turns the printer into furniture.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
