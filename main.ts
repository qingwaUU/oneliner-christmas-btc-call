import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Bitcoin trades at $46,668 on December 8, down 0.7% in 24 hours but holding well above Friday's $40,833 flush, when $4.4 billion of leveraged longs were liquidated. That washout reset overheated funding rates and put dip buyers in control above $44,000. Into Christmas, three drivers matter most: spot ETF flows, steady again after November's redemptions; thin holiday liquidity, which amplifies moves both ways; and the Fed's December meeting, setting the macro tone. Post-halving supply stays tight and exchange balances keep drifting lower. Call: $49,500 on Christmas Day, range $46,000-$52,000, confidence 55%. Wrong if ETF flows go net negative for a full week, or BTC loses $44,000, reopening $40,800.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${entry}\n`);
// Call made 2026-12-08 from live prices: BTC $46,668, -0.7% in 24h, after the $40,833 flush.
// Entry is a single tight analysis ending in one headline price, a range and a confidence.
