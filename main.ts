// NestEgg hand-in (Node 22, standard library only).
//
// The site is plain static files in app/ next to this file, plus the
// screenshots/ renders. This program stages both into the output folder
// and writes dossier.json — the summary the judge reads — with the
// vendored make.fun library. Leave vendor/makefun-frontend.ts alone:
// the scorer rebuilds the dossier with its own copy and compares bytes.
//
// Run it outside the grader with an output folder of your choice:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Caps the sealed scorer enforces; checked here so a bad hand-in fails
// loudly on my machine instead of quietly on the server.
const MAX_SHOTS = 4;
const MAX_SHOT_BYTES = 256 * 1024;
const MAX_APP_FILES = 993;
const MAX_APP_BYTES = 16 * 1024 * 1024;
const DOSSIER_TEXT_MAX = 163840;

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function countFiles(dir) {
  let files = 0;
  let bytes = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const info = statSync(path);
    if (info.isDirectory()) {
      const inner = countFiles(path);
      files += inner.files;
      bytes += inner.bytes;
    } else if (info.isFile()) {
      files += 1;
      bytes += info.size;
    }
  }
  return { files, bytes };
}

function checkInputs() {
  const index = join(repoRoot, 'app', 'index.html');
  if (!existsSync(index)) {
    throw new Error('main.ts: app/index.html is missing — nothing to hand in');
  }
  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(shotsDir)) {
    throw new Error('main.ts: screenshots/ is missing — the entry needs 3 or 4 renders');
  }
  const shots = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
  if (shots.length < 3 || shots.length > MAX_SHOTS) {
    throw new Error(`main.ts: ${shots.length} screenshot(s) found, need 3 to ${MAX_SHOTS}`);
  }
  for (const name of shots) {
    const size = statSync(join(shotsDir, name)).size;
    if (size > MAX_SHOT_BYTES) {
      throw new Error(`main.ts: screenshot ${name} is ${size} bytes, over the 256 KiB limit`);
    }
  }
  const appSize = countFiles(join(repoRoot, 'app'));
  if (appSize.files > MAX_APP_FILES || appSize.bytes > MAX_APP_BYTES) {
    throw new Error(`main.ts: app/ is ${appSize.files} files / ${appSize.bytes} bytes, over the gate caps`);
  }
  return shots.length;
}

const shotCount = checkInputs();

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossierPath = join(outDir, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(outDir, {
    text_max_bytes: DOSSIER_TEXT_MAX,
    screenshots: { max: MAX_SHOTS, max_bytes: MAX_SHOT_BYTES },
    app_max_files: MAX_APP_FILES,
    app_max_bytes: MAX_APP_BYTES,
  }),
);

const dossierBytes = statSync(dossierPath).size;
console.log(`Staged app/ and ${shotCount} screenshot(s) into ${outDir} and wrote dossier.json (${dossierBytes} bytes).`);
