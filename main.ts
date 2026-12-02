// main.ts — LINKWORD's hand-in (Node 22, standard library only).
//
// The game is the static files under game/ (game/index.html and its ES
// modules, no library, no network request). This program hands it in: it
// copies game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun dossier library (vendor/makefun-game.ts, copied unchanged from
// this bounty's kit starter).
//
// Serve the game locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The dossier library writes nothing itself: stage the game and the
// screenshots under the output directory first, then build the dossier
// from what is staged there.
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): the text cap shapes the
// dossier's bytes; the others refuse an entry the scorer would refuse
// (more than 4 screenshots or one over 256 KiB; more than 993 files in
// game/ or 48 MiB of game files in all, or a path under game/ over
// 1000 bytes). game/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; the grader keeps a run's
  // output from you, so a local run (above) is where you read this.
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}

// The platform collects the outputs as another user than the one this
// program runs as: leave every staged file readable by everyone (0644)
// and every staged directory traversable (0755) before exiting.
function makeWorldReadable(dir: string): void {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stats = statSync(path);
    if (stats.isDirectory()) {
      chmodSync(path, 0o755);
      makeWorldReadable(path);
    } else if (stats.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}
chmodSync(out, 0o755);
makeWorldReadable(out);
