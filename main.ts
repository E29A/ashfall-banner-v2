// Ashfall Banner hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ into the output folder and writes
// dossier.json with the kit's vendored buildDossier helper.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const wanted = process.env.MAKEFUN_OUTPUT_DIR;
const out = wanted ? (isAbsolute(wanted) ? wanted : join(root, wanted)) : "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  mkdirSync(join(out, "screenshots"), { recursive: true });
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}
try {
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log("ashfall-banner: dossier " + dossier.length + " bytes -> " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("ashfall-banner: dossier refused: " + err.message);
    process.exitCode = 1;
  } else throw err;
}
