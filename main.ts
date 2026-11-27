// Hands in the Friday Finds deal finder: copies app/ and screenshots/ from
// beside this file to the output directory and writes /output/dossier.json
// with the vendored make.fun library. Node 22, standard library only.
//
// The output directory comes from MAKEFUN_OUTPUT_DIR first, then
// MAKEFUN_BOT_DIR, then /output; every input path is resolved relative to
// this script (fileURLToPath), never from the process working directory,
// so the program runs the same from any cwd and against a read-only bot dir.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
