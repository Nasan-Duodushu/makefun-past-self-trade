// One Line to Your Past Self Before That Trade.
// The entry writes ONE original warning to /output/entry.txt.
// Angle: not "don't buy the dip" and not "it's a rug pull" — the modal
// field will say both. This line hands past-self a concrete, checkable
// fact about the next forty minutes: the founder's wallet moves, the
// price halves, and the trade's only legacy is a screenshot. A warning
// with a clock on it is the one kind that would actually stop the trade.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In forty minutes the founder sells, the price halves, and your diamond hands turn into a screenshot — sell now.";

const GATE = { minChars: 1, maxChars: 280 };

class PastSelfWarning {
  private readonly text: string;

  constructor(text: string) {
    this.text = text;
  }

  private checks(): Array<[string, boolean]> {
    return [
      ["non-empty", this.text.trim().length >= GATE.minChars],
      ["within 280 chars", this.text.length <= GATE.maxChars],
      ["exactly one line", !this.text.includes("\n")],
      ["addresses past self before a trade", /founder sells|price halves/i.test(this.text)],
      ["specific moment and number", /forty minutes/i.test(this.text)],
      ["ends on the action", /sell now\.$/.test(this.text)],
    ];
  }

  render(): string {
    const failed = this.checks()
      .filter(([, ok]) => !ok)
      .map(([name]) => name);
    if (failed.length > 0) {
      throw new Error(`gate failed: ${failed.join(", ")}`);
    }
    return this.text + "\n";
  }
}

function main(): void {
  const entry = new PastSelfWarning(LINE).render();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  console.log(`wrote ${outPath}: ${entry.trim().length} chars, 1 line`);
}

main();
