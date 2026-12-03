import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Apakah semua air sama? — one-line answer in Indonesian.
const entry =
  "Tidak \u2014 air hujan gratis dan romantis, air mineral mahal dan sombong, air mata asin dan jujur.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
