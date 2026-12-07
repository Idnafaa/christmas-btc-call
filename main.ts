// Christmas Day Bitcoin call — best-reasoned BTC forecast.
// This program emits the graded forecast as a single file. It uses
// only the Node standard library and never writes to a relative
// path, because the grading sandbox runs with a read-only cwd.
// The output folder comes from the environment: the kit CLI hands
// the sandbox MAKEFUN_OUTPUT_DIR, older setups used OUTPUT_DIR, and
// plain "/output" is the last resort when neither is present.
// The forecast itself is kept on one line on purpose — the gate
// counts characters exactly, so nothing extra (not even a trailing
// newline) is appended after the text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pick the output directory, preferring the kit variable. An empty
// string counts as unset, so a blank MAKEFUN_OUTPUT_DIR still falls
// through to the legacy variable instead of breaking the run.
function resolveOutputDir(): string {
  const kitDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (kitDir !== undefined && kitDir !== "") {
    return kitDir;
  }
  const legacyDir = process.env.OUTPUT_DIR;
  if (legacyDir !== undefined && legacyDir !== "") {
    return legacyDir;
  }
  return "/output";
}

const FORECAST_TEXT =
  "Bitcoin trades at $47,819 on 7 Dec (CoinGecko), up 16% from its $41,334 low on 5 Dec but still 22% below its $61,243 high a week earlier. The crash was a leverage flush, not a supply shock: US spot ETFs lost a record $6.2B in November and $1.4B in December's first four sessions, yet price bounced while outflows continued -- the sellers who had to sell have sold. New supply is thin: post-halving issuance is about 450 BTC/day, and ETF redemptions now dominate flow. But the same flows cap the upside: IBIT alone shed $1.1B in December, and thin holiday liquidity cuts both ways. Call: $49,000 on Christmas Day 2026, range $43,000-$55,000, confidence 55%. Wrong if: ETF outflows exceed $500M/day for three straight sessions, or BTC closes below $41,334.";

// Everything below runs top to bottom: resolve the folder first,
// make sure it exists, then drop the forecast in as entry.txt.
const destinationDir = resolveOutputDir();
mkdirSync(destinationDir, { recursive: true });
const targetPath = join(destinationDir, "entry.txt");
writeFileSync(targetPath, FORECAST_TEXT, "utf8");
