// The Daily Globe — a one-image summary of Sunday 6 December 2026's world news.
//
// Entry for the make.fun bounty "Sum up 6 December's world news in one image"
// (https://make.fun/bounty/news-image-20261206). Node 22, standard library only.
//
// The program copies the front page held in this repository (entry.png, drawn
// from frontpage.html with render.mjs — 33 stories verified against reporting
// of Sunday 6 December 2026, 13 drawn scenes, an hour-by-hour UTC timeline
// and a map) to /output/entry.png. The rules allow a program to copy an image
// the repository holds, and the image is the whole entry: the judge sees
// exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const IMAGE = new URL('./entry.png', import.meta.url);

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(IMAGE, join(OUT_DIR, 'entry.png'));

// The gate's limits: at most 1 MiB, at most 1024x1024 px. This program copies
// the picture either way; the gate refuses a picture past them. The check
// below names on stderr each limit entry.png is past, so a local run shows
// it before you submit.
const bytes = statSync(IMAGE).size;
const head = readFileSync(IMAGE).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47 &&
  head[12] === 0x49 && head[13] === 0x48 && head[14] === 0x44 && head[15] === 0x52;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
const problems: string[] = [];
if (!isPng) problems.push('entry.png is not a PNG');
if (bytes > 1048576) problems.push(`entry.png is ${bytes.toLocaleString('en-US')} bytes (max 1,048,576)`);
if (width > 1024 || height > 1024) problems.push(`entry.png is ${width}x${height} pixels (max 1024x1024)`);
if (problems.length > 0) {
  console.error(`main.ts: copied entry.png (${bytes.toLocaleString('en-US')} bytes, ${width}x${height} pixels), but the gate refuses it:`);
  for (const p of problems) console.error(`  ${p}`);
}
