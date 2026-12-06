#!/usr/bin/env node
/**
 * Resumable AI Watercolor Batch Generator for ANIMA FLORA (99 Animal Specimens).
 *
 * Generates museum-grade 1:1 botanical watercolor illustrations via the Gemini API
 * (`gemini-2.5-flash-image` or `imagen-3.0-generate-002`) for any animal in
 * `scripts/art-manifest.json` that does not yet have a `.jpg` watercolor plate in
 * `public/assets/animals/<id>.jpg`, and updates `src/data/animals.ts` automatically.
 *
 * Usage:
 *   GEMINI_API_KEY="your-key" npm run generate:art
 *   GEMINI_API_KEY="your-key" node scripts/generate-animal-art.mjs --limit=10
 *   GEMINI_API_KEY="your-key" node scripts/generate-animal-art.mjs --only=golden-eagle,raven
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'art-manifest.json');
const ANIMALS_DIR = path.join(ROOT, 'public', 'assets', 'animals');
const ANIMALS_TS_PATH = path.join(ROOT, 'src', 'data', 'animals.ts');

const args = process.argv.slice(2);
const limitArg = args.find((a) => a.startsWith('--limit='));
const onlyArg = args.find((a) => a.startsWith('--only='));
const dryRun = args.includes('--dry-run');
const limit = limitArg ? Number.parseInt(limitArg.split('=')[1], 10) : Infinity;
const onlyIds = onlyArg ? new Set(onlyArg.split('=')[1].split(',').map((s) => s.trim())) : null;

const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
const model = process.env.GEMINI_IMAGE_MODEL || 'gemini-2.5-flash-image';

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf-8'));
const pending = manifest.items.filter((item) => {
  if (onlyIds && !onlyIds.has(item.id)) return false;
  const jpgPath = path.join(ANIMALS_DIR, `${item.id}.jpg`);
  return !fs.existsSync(jpgPath);
});

console.log(`ANIMA FLORA Art Pipeline: ${manifest.totalCount - pending.length}/${manifest.totalCount} AI watercolors ready, ${pending.length} pending.`);

if (dryRun) {
  console.log('Dry-run pending IDs:', pending.slice(0, limit).map((p) => p.id).join(', '));
  process.exit(0);
}

if (!apiKey) {
  console.error(
    'Error: GEMINI_API_KEY is not set.\n' +
      'Run with: GEMINI_API_KEY="<your-google-ai-studio-key>" npm run generate:art',
  );
  process.exit(1);
}

async function generateOne(item) {
  const prompt = `${manifest.sharedStylePrompt}\n\nSubject: ${item.subjectPrompt}.`;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['IMAGE'],
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errText.slice(0, 300)}`);
  }

  const json = await res.json();
  const parts = json?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data);
  if (!imgPart) {
    throw new Error('No image data returned in Gemini API response.');
  }

  const buf = Buffer.from(imgPart.inlineData.data, 'base64');
  const outPath = path.join(ANIMALS_DIR, `${item.id}.jpg`);
  fs.writeFileSync(outPath, buf);
  return outPath;
}

function syncAnimalsTsAndManifest(completedIds) {
  if (completedIds.size === 0) return;

  let tsSource = fs.readFileSync(ANIMALS_TS_PATH, 'utf-8');
  for (const id of completedIds) {
    tsSource = tsSource.replace(
      `"imagePath": "./assets/animals/${id}.svg"`,
      `"imagePath": "./assets/animals/${id}.jpg"`,
    );
    const blockRegex = new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"artKind":\\s*)"[^"]+"`);
    tsSource = tsSource.replace(blockRegex, '$1"ai-watercolor"');
  }
  fs.writeFileSync(ANIMALS_TS_PATH, tsSource, 'utf-8');

  for (const item of manifest.items) {
    if (completedIds.has(item.id)) item.artKind = 'ai-watercolor';
  }
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2), 'utf-8');
}

const batch = pending.slice(0, limit);
const completed = new Set();

for (let i = 0; i < batch.length; i += 1) {
  const item = batch[i];
  console.log(`[${i + 1}/${batch.length}] Generating ${item.plateNumber} ${item.name} (${item.id})...`);
  try {
    const saved = await generateOne(item);
    completed.add(item.id);
    syncAnimalsTsAndManifest(new Set([item.id]));
    console.log(`  ✓ Saved ${path.relative(ROOT, saved)}`);
    // Polite pacing between API calls
    if (i + 1 < batch.length) {
      await new Promise((r) => setTimeout(r, 1500));
    }
  } catch (err) {
    console.error(`  ✗ Failed ${item.id}: ${err.message}`);
    if (String(err.message).includes('429')) {
      console.log('Rate limit reached. Progress has been saved; re-run later to resume.');
      break;
    }
  }
}

console.log(`Done! Generated ${completed.size} new AI watercolor plates.`);
