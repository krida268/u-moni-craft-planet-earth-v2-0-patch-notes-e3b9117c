import { mkdirSync as makePatchOutputFolder, writeFileSync as writePatchEntryFile } from "node:fs";
const planetEarthV2PatchNote = "Fixed: déjà vu. Fixed: déjà vu. (See previous fix.)";
const patchNoteOutputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
makePatchOutputFolder(patchNoteOutputFolder, { recursive: true });
writePatchEntryFile(`${patchNoteOutputFolder}/entry.txt`, planetEarthV2PatchNote, "utf8");
