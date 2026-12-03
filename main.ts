import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "This excuse cost me my last percent, so if you don't laugh, I died for noth";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be exactly one line with no leading/trailing whitespace");
}
if (Buffer.byteLength(entry, "utf8") > 200) {
  throw new Error(`entry must be at most 200 bytes, got ${Buffer.byteLength(entry, "utf8")}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
