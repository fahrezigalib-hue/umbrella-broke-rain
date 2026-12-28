// Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE: string =
  "I inverted at the first gust because you bought me at a petrol station, held me like a sword, and expected loyalty from a three-dollar employee in a hurricane.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_LINE + "\n");
