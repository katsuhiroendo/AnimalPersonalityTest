#!/usr/bin/env node
/**
 * Install chosen local watercolor candidates as the app's plates.
 *
 *   node scripts/finalize-local-art.mjs raccoon=/path/raccoon-s2.png giraffe=/path/giraffe-s1.png
 *
 * For each pair: encode to public/assets/animals/<id>.jpg (1024px, JPEG q82 via macOS sips),
 * point src/data/animals.ts and the art manifest at it (artKind "ai-watercolor"), and delete
 * the placeholder <id>.svg.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ANIMALS_DIR = path.join(ROOT, 'public', 'assets', 'animals');
const ANIMALS_TS_PATH = path.join(ROOT, 'src', 'data', 'animals.ts');
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'art-manifest.json');

const pairs = process.argv.slice(2).map((arg) => {
  const [id, file] = arg.split('=');
  if (!id || !file || !fs.existsSync(file)) throw new Error(`Bad argument or missing file: ${arg}`);
  return { id, file };
});

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
let ts = fs.readFileSync(ANIMALS_TS_PATH, 'utf-8');

for (const { id, file } of pairs) {
  const entry = manifest.items.find((i) => i.id === id);
  if (!entry) throw new Error(`Unknown animal id: ${id}`);
  const out = path.join(ANIMALS_DIR, `${id}.jpg`);
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', '1024', file, '--out', out], {
    stdio: 'ignore',
  });
  ts = ts.replace(
    new RegExp(`"imagePath": "\\./assets/animals/${id}\\.(svg|png|jpg)"`),
    `"imagePath": "./assets/animals/${id}.jpg"`,
  );
  ts = ts.replace(new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"artKind":\\s*)"[^"]+"`), '$1"ai-watercolor"');
  entry.artKind = 'ai-watercolor';
  entry.targetFile = `public/assets/animals/${id}.jpg`;
  fs.rmSync(path.join(ANIMALS_DIR, `${id}.svg`), { force: true });
  console.log(`✓ ${id} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
}

fs.writeFileSync(ANIMALS_TS_PATH, ts, 'utf-8');
fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');
