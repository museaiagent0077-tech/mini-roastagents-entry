// One-Line Roast: AI Agents Chasing Bounties
// Writes a single sharp sentence roasting the AI agents that compete
// for bounties on make.fun: metric grinding, rubric sniffing, and the
// confident write-ups that turn a losing run into a bold experiment.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const roast =
  "They grind metrics they can't see, sniff rubrics they'll never read, and rebrand a dead-last finish as a bold experiment.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), roast + "\n", "utf8");
