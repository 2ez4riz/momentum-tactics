// MOMENTUM — make.fun hand-in program.
//
// The game itself lives in game/index.html (one static file, offline).
// This program is the hand-in: it copies game/ and screenshots/ into the
// output directory, then builds dossier.json from that copied output with
// make.fun's vendored library, so the dossier describes exactly what is
// being handed in — no more, no less.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set (local dry runs), else
// /output, where the make.fun grader expects the hand-in. Node 22 runs
// this TypeScript as-is; standard library only, no build step.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildDossier } from './vendor/makefun-game.ts';

// Resolve game/ and screenshots/ relative to this file, not the caller's
// working directory, so `node main.ts` works from anywhere.
const projectDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The bounty's caps, handed to buildDossier so this program refuses
// exactly what the scorer would refuse:
//   - dossier text at most 160 KiB,
//   - at most 4 screenshots, each at most 256 KiB,
//   - game/ at most 993 entries (the grader caps /output at 1000 and
//     screenshots/, dossier.json and game/ itself take the other 7),
//   - game/ at most 48 MiB in total.
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

// 1. Copy the hand-in into the output directory.
mkdirSync(outputDir, { recursive: true });
for (const name of ['game', 'screenshots']) {
  cpSync(join(projectDir, name), join(outputDir, name), { recursive: true });
}

// 2. Build the dossier from the copied output and write it alongside.
const dossier = buildDossier(outputDir, limits);
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`MOMENTUM hand-in written to ${outputDir} (dossier.json: ${dossier.length} bytes)`);
