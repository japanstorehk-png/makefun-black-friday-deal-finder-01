/* This is the LastLook Deals hand-in, not a generic starter */

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

try {
  mkdirSync(out, { recursive: true });

  if (existsSync(join(here, "app"))) {
    cpSync(join(here, "app"), join(out, "app"), { recursive: true });
  }

  if (existsSync(join(here, "screenshots"))) {
    cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
  }

  const caps: DossierCaps = {
    text_max_bytes: 163840,
    screenshots: {
      max: 4,
      max_bytes: 262144
    },
    app_max_files: 993,
    app_max_bytes: 16777216
  };

  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
} catch (error) {
  if (error instanceof DossierError) {
    console.error(error.message);
    process.exitCode = 1;
  } else {
    throw error;
  }
}