// make.fun news-image-20261203 — gate the PNG, then copy it to the output dir.
// Runs on Node 22 with the standard library only: no packages are installed.
// The image is drawn by generator.py; this file only refuses bad bytes and copies.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const CAP_BYTES = 1048576;
const CAP_PX = 1024;

/** Refuse the run with one clear line, so a failed gate is never silent. */
function refuse(reason: string): never {
  console.error(`ENTRY_REFUSED: ${reason}`);
  process.exit(1);
}

let png: Buffer;
try {
  png = readFileSync(source);
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code ?? String(err);
  refuse(`entry.png is missing beside main.ts (${code}); run python3 generator.py first`);
}

// A PNG starts with 89 50 4E 47 0D 0A 1A 0A and its first chunk must be IHDR.
const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (png.length < 24 || !png.subarray(0, 8).equals(SIGNATURE)) {
  refuse('entry.png does not begin with the eight PNG signature bytes');
}
if (png.toString('ascii', 12, 16) !== 'IHDR') {
  refuse('entry.png has no IHDR chunk first: the file is truncated or not a PNG');
}
if (png.length > CAP_BYTES) {
  refuse(`entry.png is ${png.length} bytes; the gate caps the file at ${CAP_BYTES}`);
}

const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width === 0 || height === 0) {
  refuse(`entry.png declares ${width}x${height}; both sides must be positive`);
}
if (width > CAP_PX || height > CAP_PX) {
  refuse(`entry.png is ${width}x${height}; the gate caps each side at ${CAP_PX}`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// Re-read what landed on disk: a copy the scorer cannot open is a lost entry.
const landed = readFileSync(target);
// Named because both checks below ask the same question: is this the file we shipped?
const identicalCopy = landed.length === png.length && landed.equals(png);
if (!identicalCopy) {
  refuse(`the copy at ${target} is not byte-identical to entry.png`);
}
if (!identicalCopy || statSync(target).size !== png.length) {
  refuse(`the copy at ${target} reports ${statSync(target).size} bytes, expected ${png.length}`);
}

console.log(`entry.png ${width}x${height}, ${png.length} bytes -> ${target} (verified byte-identical)`);
