// Last Slice, One Line — u-adzinsyariif-last-slice-one-line-12be72c5
// Writes a single deterministic one-liner, in the voice of the last slice
// of pizza left in the box, to /output/entry.txt. Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Six of us went in, five got eaten, and I got promoted to leftovers — the box's only resident with no retirement plan.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
