// Kitchen Perfumery v2: beginner Black-Opium-inspired recipe.
// Writes the recipe text to entry.txt (program/v1 file channel).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Black Opium-inspired kitchen perfume, beginner 30 ml batch. Need: glass spray bottle, pipette, kitchen scale (1 g steps OK).",
  "Weigh in, or count drops: perfumer's alcohol 21 g (5 tsp); vanilla absolute 1.5 g (30 drops); coffee absolute 1 g (20 drops); jasmine absolute 0.5 g (12 drops); orange blossom absolute 0.5 g (10 drops); cedarwood oil 0.4 g (8 drops); patchouli oil 0.3 g (6 drops); pear accord 0.3 g (6 drops); pink pepper oil 0.15 g (3 drops).",
  "Steps: 1) Add patchouli, cedar, vanilla, coffee. 2) Add jasmine, orange blossom, pear, pink pepper. 3) Alcohol last; cap, shake 30s till clear. 4) Label with date.",
  "Rest sealed in dark 14 days: shake 5s daily week 1, every 3 days week 2. Cure 7 more days untouched. Too harsh: rest 7 more days. Too weak: +5 drops vanilla next batch.",
  "Safety: patch-test 1 drop, inner elbow, wait 24 h; stop if red/itchy. Keep from eyes, flames, children; never drink; avoid broken skin. Start with 1 spray.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
