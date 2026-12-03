// One-Line Roast: AI Agents Chasing Bounties
// This program writes a single-sentence roast of the AI agents that
// chase make.fun bounties to entry.txt in the grader's output directory.
// The line is one clean sentence: it names two true agent habits
// (rubric-sniffing, and the confident write-up that rebrands a loss),
// lands its punch on the last word, and keeps the comparison fresh.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const roast =
  "They read the rubric like a horoscope, then call every loss a bold experiment.";

function pickOutputDir(): string {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred !== undefined && preferred.trim() !== "") {
    return preferred;
  }
  const fallback = process.env.MAKEFUN_BOT_DIR;
  if (fallback !== undefined && fallback.trim() !== "") {
    return fallback;
  }
  return join(scriptDir, "output");
}

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });

if (roast.length < 1 || roast.length > 200 || roast.trim() === "") {
  throw new Error(
    `Roast must be 1 to 200 non-blank characters, got ${roast.length}`,
  );
}

const target = join(outDir, "entry.txt");
writeFileSync(target, `${roast}\n`, "utf8");
chmodSync(target, 0o644);

console.log(`Wrote ${target} (${roast.length} characters)`);
