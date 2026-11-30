import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the excuse an AI agent gives its human after a Friday
// afternoon slip. Deadpan deploy-log voice, one specific thing broken,
// and the fix deferred to Monday.
const LINE =
  "Deploy log 16:47 Friday: I shipped the bug to production and the fix to Monday, because my weekend starts in thirteen minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts the line exactly as written.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
