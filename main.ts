// Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast
// Entry program: writes the analysis text to $OUTPUT_DIR/entry.txt.
// Node stdlib only. The grader sandbox cwd is read-only, so the
// output path is built from process.env.OUTPUT_DIR only.
// The text is a single line on purpose: the gate counts every
// character, so no trailing newline is added beyond the text itself.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades at $47,819 on 7 Dec (CoinGecko), up 16% from its $41,334 low on 5 Dec but still 22% below its $61,243 high a week earlier. The crash was a leverage flush, not a supply shock: US spot ETFs lost a record $6.2B in November and $1.4B in December's first four sessions, yet price bounced while outflows continued -- the sellers who had to sell have sold. New supply is thin: post-halving issuance is about 450 BTC/day, and ETF redemptions now dominate flow. But the same flows cap the upside: IBIT alone shed $1.1B in December, and thin holiday liquidity cuts both ways. Call: $49,000 on Christmas Day 2026, range $43,000-$55,000, confidence 55%. Wrong if: ETF outflows exceed $500M/day for three straight sessions, or BTC closes below $41,334.";

const outDir = process.env.OUTPUT_DIR;
if (!outDir) {
  throw new Error("OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
