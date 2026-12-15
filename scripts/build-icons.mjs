#!/usr/bin/env node
// Builds every icon and splash image from the one source, assets/mark.svg.
// Run: node scripts/build-icons.mjs   (needs Google Chrome; it is the SVG renderer)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const images = join(root, 'assets/images');
const mark = readFileSync(join(root, 'assets/mark.svg'), 'utf8').replace(/<!--[\s\S]*?-->/, '');
const GROUND = '#F7F3ED';
const INK = '#111111';

// file, size in pixels, colour of the mark, background (null: transparent), share of the canvas the mark takes
const TARGETS = [
  ['icon.png', 1024, INK, GROUND, 0.66],
  // Android crops the adaptive layers to the middle 66%.
  ['android-icon-foreground.png', 512, INK, null, 0.42],
  ['android-icon-monochrome.png', 432, INK, null, 0.42],
  ['splash-icon.png', 1024, INK, null, 0.8],
  ['splash-icon-dark.png', 1024, GROUND, null, 0.8],
  ['favicon.png', 48, INK, GROUND, 0.8],
];

const work = mkdtempSync(join(tmpdir(), 'icons-'));
for (const [file, size, color, background, share] of TARGETS) {
  const inset = ((1 - share) / 2) * 100;
  const page = join(work, `${file}.html`);
  writeFileSync(
    page,
    `<body style="margin:0;background:${background ?? 'transparent'};color:${color}"><div style="padding:${inset}vw;width:${share * 100}vw">${mark}</div></body>`,
  );
  execFileSync(CHROME, ['--headless', `--screenshot=${join(images, file)}`, `--window-size=${size},${size}`, '--default-background-color=00000000', '--hide-scrollbars', '--force-device-scale-factor=1', `file://${page}`], { stdio: 'ignore' });
  console.log(`${file} ${size}px`);
}
