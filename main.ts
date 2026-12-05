import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Fixed: déjà vu. Fixed: déjà vu. (See previous fix.)";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
