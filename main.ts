// Planet Earth v2.0 Patch Notes — make.fun entry.
// Writes one patch-note line (1-180 chars) to entry.txt in the output
// directory. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Chosen from six candidates ("Fixed:" ocean memory leak, "Known
// issue:" sunlight latency closed as working-as-intended,
// "Deprecated:" seasons, "Performance:" consequences render in real
// time, "Breaking change:" common sense opt-in, rollback of the
// four-seasons update). The winner commits hardest to the changelog
// fiction: a breaking change that recasts life's missing undo button
// as a removed auto-save, and lands its whole laugh on the dry
// instruction to back up your species manually.
const ENTRY =
  "Breaking change: Earth no longer auto-saves. " +
  "Please back up your species manually.";

// Gate guard: the sealed scorer accepts 1-180 UTF-8 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry length ${chars} outside gate 1-180`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
