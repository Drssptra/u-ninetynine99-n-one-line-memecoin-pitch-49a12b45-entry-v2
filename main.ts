import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$RECEIPT: the coin for people who screenshot everything — every holder gets airdropped proof they were early, because being early is the only thing memecoin buyers ever actually wanted.";

if ((entry.match(/[.!?]/g) ?? []).length !== 1) throw new Error("entry must be one sentence");
if (!entry.startsWith("$")) throw new Error("entry must start with the coin name");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
