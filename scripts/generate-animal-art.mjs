#!/usr/bin/env node
/**
 * Resumable AI Watercolor Batch Generator for ANIMA FLORA (99 Animal Specimens).
 *
 * Generates 1:1 botanical watercolor plates via the Gemini image model for every animal in
 * `scripts/art-manifest.json` that has no watercolor yet in `public/assets/animals/<id>.jpg`,
 * then updates `src/data/animals.ts` and the manifest. Safe to stop and re-run at any time.
 *
 * The API key is read from the environment or from `.env` / `.env.local` (both gitignored):
 *   GEMINI_API_KEY=your-key
 *
 * Usage:
 *   npm run generate:art                                   # all pending plates
 *   node scripts/generate-animal-art.mjs --dry-run         # list pending plates
 *   node scripts/generate-animal-art.mjs --limit=10        # only the next 10
 *   node scripts/generate-animal-art.mjs --only=raven,kiwi --force   # redo specific plates
 *   node scripts/generate-animal-art.mjs --style-ref=none  # no reference image
 *
 * By default an existing watercolor (otter.jpg) is sent as a style reference so that all
 * 99 plates share the same paper, palette, linework and wreath framing.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'art-manifest.json');
const ANIMALS_DIR = path.join(ROOT, 'public', 'assets', 'animals');
const ANIMALS_TS_PATH = path.join(ROOT, 'src', 'data', 'animals.ts');

// ---------- options ----------
const args = process.argv.slice(2);
const argValue = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const dryRun = args.includes('--dry-run');
const force = args.includes('--force');
const limit = argValue('limit') ? Number.parseInt(argValue('limit'), 10) : Infinity;
const onlyIds = argValue('only') ? new Set(argValue('only').split(',').map((s) => s.trim())) : null;
const styleRefId = argValue('style-ref') ?? 'otter';

// ---------- .env loading (no dependency) ----------
for (const file of ['.env.local', '.env']) {
  const p = path.join(ROOT, file);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, 'utf-8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || process.env[m[1]]) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
const jpgPathFor = (id) => path.join(ANIMALS_DIR, `${id}.jpg`);

const pending = manifest.items.filter((item) => {
  if (onlyIds && !onlyIds.has(item.id)) return false;
  return force || !fs.existsSync(jpgPathFor(item.id));
});

const ready = manifest.items.filter((item) => fs.existsSync(jpgPathFor(item.id))).length;
console.log(`ANIMA FLORA Art Pipeline: ${ready}/${manifest.totalCount} watercolors ready, ${pending.length} to generate.`);

if (dryRun) {
  console.log('Pending IDs:', pending.slice(0, limit).map((p) => p.id).join(', ') || '(none)');
  process.exit(0);
}
if (pending.length === 0) process.exit(0);

if (!apiKey) {
  console.error(
    'Error: GEMINI_API_KEY is not set.\n' +
      'Add a line `GEMINI_API_KEY=<your Google AI Studio key>` to .env (gitignored), or run:\n' +
      '  GEMINI_API_KEY="<key>" npm run generate:art',
  );
  process.exit(1);
}

// ---------- style reference ----------
let styleRef = null;
if (styleRefId !== 'none') {
  const refPath = jpgPathFor(styleRefId);
  if (fs.existsSync(refPath)) {
    styleRef = fs.readFileSync(refPath).toString('base64');
    console.log(`Style reference: ${path.relative(ROOT, refPath)}`);
  } else {
    console.warn(`Style reference ${refPath} not found; generating without it.`);
  }
}

const STYLE_REF_INSTRUCTION =
  'The attached image is a STYLE REFERENCE ONLY. Match its painting technique exactly: soft watercolor washes, ' +
  'delicate sepia ink outlines, warm ivory paper, muted pastel palette, round botanical wreath vignette, tiny gold sparkles, ' +
  'gentle friendly expression, same scale and centered composition. Do NOT copy its animal, its flowers or its pose.';

// ---------- image conversion ----------
function toJpeg(buf, mimeType, outPath) {
  const ext = mimeType?.includes('jpeg') ? 'jpg' : 'png';
  const tmp = path.join(os.tmpdir(), `anima-flora-${process.pid}-${Date.now()}.${ext}`);
  fs.writeFileSync(tmp, buf);
  try {
    // macOS: resize to 1024 and encode as JPEG (quality ~82) to keep each plate ~200 KB.
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', '1024', tmp, '--out', outPath], {
      stdio: 'ignore',
    });
  } catch {
    try {
      execFileSync('magick', [tmp, '-resize', '1024x1024', '-quality', '82', outPath], { stdio: 'ignore' });
    } catch {
      if (ext !== 'jpg') {
        throw new Error('Could not convert PNG to JPEG (needs macOS `sips` or ImageMagick `magick`).');
      }
      fs.copyFileSync(tmp, outPath);
    }
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

// ---------- API ----------
class RateLimitError extends Error {}

async function requestImage(item) {
  const prompt = `${manifest.sharedStylePrompt}\n\nSubject: ${item.subjectPrompt}.`;
  const parts = [];
  if (styleRef) {
    parts.push({ inlineData: { mimeType: 'image/jpeg', data: styleRef } });
    parts.push({ text: STYLE_REF_INSTRUCTION });
  }
  parts.push({ text: prompt });

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ role: 'user', parts }],
        generationConfig: {
          responseModalities: ['IMAGE'],
          imageConfig: { aspectRatio: '1:1' },
        },
      }),
    },
  );

  if (res.status === 429) throw new RateLimitError(`HTTP 429: ${(await res.text()).slice(0, 300)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);

  const json = await res.json();
  const imgPart = (json?.candidates?.[0]?.content?.parts || []).find((p) => p.inlineData?.data);
  if (!imgPart) {
    const reason = json?.candidates?.[0]?.finishReason || json?.promptFeedback?.blockReason || 'unknown';
    throw new Error(`No image in response (reason: ${reason}).`);
  }
  return { buf: Buffer.from(imgPart.inlineData.data, 'base64'), mimeType: imgPart.inlineData.mimeType };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function generateOne(item) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const { buf, mimeType } = await requestImage(item);
      const outPath = jpgPathFor(item.id);
      toJpeg(buf, mimeType, outPath);
      return outPath;
    } catch (err) {
      lastErr = err;
      if (err instanceof RateLimitError) {
        if (attempt === 3) throw err;
        console.log(`  … rate limited, waiting 60s (attempt ${attempt}/3)`);
        await sleep(60_000);
      } else {
        if (attempt === 3) throw err;
        console.log(`  … ${err.message} — retrying in ${attempt * 5}s`);
        await sleep(attempt * 5_000);
      }
    }
  }
  throw lastErr;
}

// ---------- sync data ----------
function syncAnimalData(id) {
  let ts = fs.readFileSync(ANIMALS_TS_PATH, 'utf-8');
  ts = ts.replace(
    new RegExp(`"imagePath": "\\./assets/animals/${id}\\.(svg|png|jpg)"`),
    `"imagePath": "./assets/animals/${id}.jpg"`,
  );
  ts = ts.replace(new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"artKind":\\s*)"[^"]+"`), '$1"ai-watercolor"');
  fs.writeFileSync(ANIMALS_TS_PATH, ts, 'utf-8');

  const entry = manifest.items.find((i) => i.id === id);
  if (entry) {
    entry.artKind = 'ai-watercolor';
    entry.targetFile = `public/assets/animals/${id}.jpg`;
  }
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf-8');

  // The placeholder SVG plate is no longer referenced once the watercolor exists.
  fs.rmSync(path.join(ANIMALS_DIR, `${id}.svg`), { force: true });
}

// ---------- run ----------
const batch = pending.slice(0, limit);
let done = 0;
const failed = [];

for (let i = 0; i < batch.length; i += 1) {
  const item = batch[i];
  console.log(`[${i + 1}/${batch.length}] ${item.plateNumber} ${item.name} (${item.id})`);
  try {
    const saved = await generateOne(item);
    syncAnimalData(item.id);
    done += 1;
    console.log(`  ✓ ${path.relative(ROOT, saved)} (${Math.round(fs.statSync(saved).size / 1024)} KB)`);
    if (i + 1 < batch.length) await sleep(1500);
  } catch (err) {
    console.error(`  ✗ ${item.id}: ${err.message}`);
    failed.push(item.id);
    if (err instanceof RateLimitError) {
      console.log('Rate limit persists. Progress is saved; re-run later to resume.');
      break;
    }
  }
}

console.log(`Done: ${done} generated, ${failed.length} failed${failed.length ? ` (${failed.join(', ')})` : ''}.`);
if (failed.length) process.exitCode = 1;
