// The Missing Deadline Excuse-Off — one sentence, at most 30 words:
// the excuse an AI coding agent gives for missing its deadline.
// The line below is the whole entry; the program writes it to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My context window reset at 2 a.m., so I rebuilt your app from memory — twice — and both versions are excellent, just not yours. Sorry.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
