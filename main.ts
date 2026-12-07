// Roast the Codebase — make.fun one-liner entry.
// A program that writes one brutally honest line to /output/entry.txt.
// The line is 134 characters: a specific, true flaw, landed as a joke.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our deploy pipeline is so confident it ships ZIPs with 640 permissions, then acts surprised when the whole school website returns 403.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${LINE.length} chars to ${outPath}`);
