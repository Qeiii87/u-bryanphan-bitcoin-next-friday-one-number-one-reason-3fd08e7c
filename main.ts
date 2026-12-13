// Bitcoin Next Friday: One Number, One Reason
// One line: a single exact Bitcoin USD price call for Friday 18 Dec 2026,
// plus the single reason behind it. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
//
// Price checked 13 Dec 2026: BTC ~$48,457 (Finnhub, 07:14 UTC), up ~1.7%
// on the day and ~10% on the week, rebounding off the 10 Dec flush to
// $46,693. The call: the rebound carries Bitcoin to the $50,000
// round number by next Friday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin: $50,000 next Friday \u2014 it reclaimed $48,000 after the 10 December flush to $46,693, and that rebound is carrying it to the round-number level.";

// The grader runs `node /bot/main.ts` with cwd `/`, so the output path is
// absolute (or taken from the environment) and never resolved relative
// to the working directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length + 1} bytes to ${outFile}`);
