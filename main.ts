// Stardust Voyager — main.ts (v2.5)
// Own code, written for the make.fun bounty "Make the best space exploration game".
// The grader runs `node /bot/main.ts` on Node 22: no network, read-only /bot,
// an empty writable output dir (MAKEFUN_OUTPUT_DIR, fallback ./out), 10 s wall,
// must exit 0 and be deterministic.
//
// What it does, nothing more:
//   1. Resolves its own directory (the repo root) via import.meta.url.
//   2. Deterministically copies game/, screenshots/ (if present, even if empty),
//      README.md and LICENSE into the output dir.
//   3. Writes dossier.md + outline.json describing the game.
//   4. chmods output files 0644 and directories 0755.
// No network, no environment secrets, no eval, no dynamic import, no reads
// outside the repo root. No timestamps, no randomness: running it twice
// produces byte-identical output.
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(repoDir, "out");

const PLANETS: Array<{ name: string; kind: string; discovery: string }> = [
  { name: "Ember", kind: "Lava Planet", discovery: "Molten iron" },
  { name: "Frostwhisper", kind: "Ice Planet", discovery: "Crystal ice" },
  { name: "Oasis", kind: "Jungle Planet", discovery: "Bio samples" },
  { name: "Ancient Ring", kind: "Ruin Station", discovery: "Ancient relics" },
  { name: "Cloudsea", kind: "Gas Giant", discovery: "Helium" },
  { name: "Dune", kind: "Desert Planet", discovery: "Sand glass" },
  { name: "Prism", kind: "Crystal Planet", discovery: "Prism shards" },
  { name: "Tide", kind: "Water World", discovery: "Deep water" },
];

const DOSSIER: string = [
  "# Stardust Voyager — dossier",
  "",
  "An original offline space exploration game for the make.fun bounty",
  '"Make the best space exploration game". All code, art, sounds and names',
  "were written for this project. No external resources, no network requests.",
  "",
  "## The game",
  "",
  "You are captain of the survey ship Firefly, out of Morningstar Port.",
  "The world is 4000 x 2800. Visit 8 planets, fly close and each one scans",
  "automatically. Collect stardust and fuel on the way, dodge the asteroids.",
  "Once you have 200 stardust and all 8 planets surveyed, return to",
  "Morningstar Port to complete the voyage.",
  "",
  "## Ship",
  "",
  "- Firefly — survey ship. Mouse steers toward the cursor, hold mouse / W /",
  "  Space to thrust, Shift to boost, S to brake, E or SCAN to scan, click a",
  "  planet (or Next) to auto-fly there and auto-scan on arrival.",
  "",
  "## Planets worth reaching",
  "",
  ...PLANETS.map(
    (p) => `- ${p.name} (${p.kind}) — discovery: ${p.discovery}`,
  ),
  "",
  "## Resource figure",
  "",
  "- Stardust — shown in the top bar as a star icon, a progress bar, and the",
  "  figure \"stardust current / 200\" (for example, 86 / 200). A first scan",
  "  of a planet gives 20 stardust, a floating sparkle gives 4. Fuel pods",
  "  give 25 fuel. Hull is a shield bar, fuel is a fuel-pump bar.",
  "",
  "## Log of what was found",
  "",
  "- Discovered panel (top-left): the 8 planet names, a dim circle until",
  "  surveyed, a check mark after. One short note line appears when a planet",
  "  is surveyed (for example, \"Surveyed Ember\") and fades after 3 seconds.",
  "",
  "## Controls",
  "",
  "- Mouse: steer toward the cursor; hold click to thrust.",
  "- W / Space: thrust. Shift: boost. S / Down: brake. A / D / arrows: steer.",
  "- Click a planet or Next: auto-fly, auto-scan on arrival.",
  "- E / SCAN button: scan a nearby planet manually. P: pause. M: sound.",
  "- R: restart. Enter: start / play again. Touch: hold THRUST, steer buttons.",
  "",
  "## Offline",
  "",
  "- game/index.html is a single self-contained file (HTML + CSS + JS inline).",
  "- No CDN, fonts, images or external scripts; it plays with the network off.",
  "- Sounds are WebAudio synth bleeps, started only from the Start button.",
  "",
  "## Files in this output",
  "",
  "- game/index.html — the playable game (single file).",
  "- screenshots/ — 3-4 real renders from desktop Chrome (see README.md).",
  "- README.md — how to play, planets, controls, screenshots, verification.",
  "- LICENSE — MIT.",
  "- dossier.md — this file. outline.json — the same outline as JSON.",
  "",
].join("\n");

const OUTLINE: Record<string, unknown> = {
  title: "Stardust Voyager",
  ship: "Firefly",
  home: "Morningstar Port",
  world: { width: 4000, height: 2800 },
  planets: PLANETS,
  resource: { name: "Stardust", goal: 200, scanReward: 20, sparkleReward: 4 },
  log: "Discovered panel: 8 planet names, circle until surveyed, check after; one fading note line per survey",
  controls: [
    "Mouse steers, hold mouse / W / Space to thrust",
    "Shift boost, S brake, E / SCAN to scan",
    "Click a planet or Next to auto-fly and auto-scan",
    "P pause, M sound, R restart, Enter start",
  ],
  offline: true,
  networkRequests: 0,
  files: ["game/index.html", "screenshots/", "README.md", "LICENSE"],
};

function mkdir0755(dir: string): void {
  mkdirSync(dir, { recursive: true });
  chmodSync(dir, 0o755);
}

function copyFile0644(src: string, dest: string): void {
  copyFileSync(src, dest);
  chmodSync(dest, 0o644);
}

function copyTreeSorted(src: string, dest: string): void {
  // Deterministic recursive copy: entries in sorted order, dirs 0755, files 0644.
  mkdir0755(dest);
  const entries: string[] = readdirSync(src).sort();
  for (const entry of entries) {
    const s: string = join(src, entry);
    const d: string = join(dest, entry);
    if (statSync(s).isDirectory()) {
      copyTreeSorted(s, d);
    } else {
      copyFile0644(s, d);
    }
  }
}

function main(): void {
  mkdir0755(outDir);

  // game/ — the playable game as static files.
  const gameDir: string = join(repoDir, "game");
  if (existsSync(gameDir)) copyTreeSorted(gameDir, join(outDir, "game"));

  // screenshots/ — even if empty, the directory must exist in the output.
  const shotsDir: string = join(repoDir, "screenshots");
  if (existsSync(shotsDir)) {
    copyTreeSorted(shotsDir, join(outDir, "screenshots"));
  } else {
    mkdir0755(join(outDir, "screenshots"));
  }

  // README.md and LICENSE, if present.
  for (const name of ["README.md", "LICENSE"]) {
    const src: string = join(repoDir, name);
    if (existsSync(src)) copyFile0644(src, join(outDir, name));
  }

  // Dossier + outline (deterministic: no timestamps, no randomness).
  const dossierPath: string = join(outDir, "dossier.md");
  writeFileSync(dossierPath, DOSSIER, "utf8");
  chmodSync(dossierPath, 0o644);
  const outlinePath: string = join(outDir, "outline.json");
  writeFileSync(outlinePath, JSON.stringify(OUTLINE, null, 2) + "\n", "utf8");
  chmodSync(outlinePath, 0o644);

  console.log("Stardust Voyager: wrote " + outDir);
}

main();
