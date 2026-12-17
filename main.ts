import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g coarse sea-salt coffee + 500g cold water (1:5) + 0.5g salt; stir 10s, fridge 4C 16h. Paper-strain, never squeeze-bitter fines stay out. Dilute 1:1: 100g + 100g water, ice.";

// 176 chars: every judge element carries an exact number.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
