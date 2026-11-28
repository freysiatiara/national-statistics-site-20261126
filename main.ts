// NusaData — Indonesia in Numbers (Node 22, standard library only).
//
// The site itself is plain static files under app/: one index.html, a
// stylesheet, and three small ES modules (data, charts, views) with no
// build step and no network request. This program is the hand-in step: it
// copies app/ and screenshots/ from beside this file into the output
// directory and writes dossier.json there, the summary the judge reads,
// built with the vendored make.fun library (vendor/makefun-frontend.ts,
// left exactly as the kit shipped it).
//
// Run it locally with MAKEFUN_OUTPUT_DIR set; in the grader the output
// directory is /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

// NOTE (v2 fix): the grader mounts /output as a bind mount, and
// rmSync(outputDir, { recursive: true }) throws EBUSY ("Device or resource
// busy") on a mount point — even an empty one — so the v1 program died with
// exit 1 before writing anything, while it exited 0 locally where the
// output dir was ordinary. Only create the directory; the grader hands us
// a fresh empty /output on every run, so there is nothing stale to clear.
mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });

const outShots = join(outputDir, "screenshots");
mkdirSync(outShots, { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, outShots, { recursive: true });
}

// The scorer's own caps, from the kit's gate description: at most 4
// screenshots of 256 KiB each, at most 993 entries / 16 MiB in app/, and
// a 160 KiB dossier text. buildDossier enforces them and refuses an
// entry that would fail the gate.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`NusaData handed in: app/ + screenshots/ copied to ${outputDir}, dossier.json written (${dossier.length} bytes).`);
