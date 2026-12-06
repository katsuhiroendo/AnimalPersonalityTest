/**
 * Accuracy evaluation for the 99-species matcher (run: npx vite-node scripts/evaluate-accuracy.ts).
 *
 * Simulates respondents with a known "true" temperament and a realistic answering model
 * (item noise, acquiescence = tendency to agree with everything, extreme/mild answering style),
 * then checks how often the diagnosis returns the animal that truly fits them.
 *
 * Ground truth: each person has independent standard-normal trait scores z (Big Five are roughly
 * orthogonal). Their true place among the animals is mean + sd * z per axis in the animals' own
 * distribution (so a typical person maps to a typical animal), and the true animal is the
 * nearest one there in axis-standardised distance.
 */
import { ANIMALS } from '../src/data/animals';
import { AXIS_ORDER, QUESTIONS } from '../src/data/questions';
import { evaluateAnswers } from '../src/engine/scoring';
import type { AnswerMap, AnswerValue, AxisId, BigFiveVector } from '../src/types/personality';

// ---------- deterministic RNG ----------
let seed = Number(process.env.SEED ?? 20261206);
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

// ---------- animal space statistics ----------
const stats = Object.fromEntries(
  AXIS_ORDER.map((axis) => {
    const v = ANIMALS.map((a) => a.vector[axis]);
    const mean = v.reduce((s, x) => s + x, 0) / v.length;
    const sd = Math.sqrt(v.reduce((s, x) => s + (x - mean) ** 2, 0) / v.length);
    return [axis, { mean, sd }];
  }),
) as Record<AxisId, { mean: number; sd: number }>;

const stdDist = (a: BigFiveVector, b: BigFiveVector) =>
  Math.sqrt(AXIS_ORDER.reduce((s, k) => s + ((a[k] - b[k]) / stats[k].sd) ** 2, 0) / AXIS_ORDER.length);

const rankTrue = (pos: BigFiveVector) =>
  ANIMALS.map((a) => ({ id: a.id, d: stdDist(pos, a.vector) })).sort((x, y) => x.d - y.d);

// ---------- respondent model ----------
const ITEM_NOISE = Number(process.env.NOISE ?? 1.1); // per-item noise (6-item axis reliability ≈ .80)
const ACQ_SD = 0.35; // acquiescence: shifts every answer toward "agree"
const STYLE_SD = 0.3; // extreme vs. mild answering (log scale)

interface Person {
  z: Record<AxisId, number>;
  acq: number;
  style: number;
}

function newPerson(): Person {
  return {
    z: Object.fromEntries(AXIS_ORDER.map((k) => [k, gauss()])) as Record<AxisId, number>,
    acq: gauss() * ACQ_SD,
    style: Math.exp(gauss() * STYLE_SD),
  };
}

function answer(p: Person, axis: AxisId, polarity: 1 | -1): AnswerValue {
  const latent = p.style * (polarity * p.z[axis] + p.acq + gauss() * ITEM_NOISE);
  if (latent > 1.5) return 2;
  if (latent > 0.5) return 1;
  if (latent >= -0.5) return 0;
  if (latent >= -1.5) return -1;
  return -2;
}

export function simulateAnswers(p: Person, questions = QUESTIONS): AnswerMap {
  const out: AnswerMap = {};
  for (const q of questions) out[q.id] = answer(p, q.axis, q.polarity);
  return out;
}

export function truePosition(p: Person): BigFiveVector {
  return Object.fromEntries(AXIS_ORDER.map((k) => [k, stats[k].mean + stats[k].sd * p.z[k]])) as BigFiveVector;
}

// ---------- evaluation ----------
type Diagnose = (answers: AnswerMap, person: Person) => { primary: string; top3: string[] };

export function evaluate(name: string, diagnose: Diagnose, n = Number(process.env.N ?? 20000)) {
  let top1 = 0;
  let inTop3 = 0;
  let near = 0;
  let retest = 0;
  let distSum = 0;
  const counts = new Map<string, number>();
  for (let i = 0; i < n; i += 1) {
    const person = newPerson();
    const truth = rankTrue(truePosition(person));
    const first = diagnose(simulateAnswers(person), person);
    const second = diagnose(simulateAnswers(person), person);
    if (first.primary === truth[0].id) top1 += 1;
    if (first.top3.includes(truth[0].id)) inTop3 += 1;
    if (truth.slice(0, 5).some((t) => t.id === first.primary)) near += 1;
    if (first.primary === second.primary) retest += 1;
    distSum += truth.find((t) => t.id === first.primary)!.d;
    counts.set(first.primary, (counts.get(first.primary) ?? 0) + 1);
  }
  const shares = [...counts.values()].sort((a, b) => b - a);
  const pct = (x: number) => `${((100 * x) / n).toFixed(1)}%`;
  console.log(`\n■ ${name}  (n=${n})`);
  console.log(`  1位が正解の動物        ${pct(top1)}`);
  console.log(`  正解が上位3位以内      ${pct(inTop3)}`);
  console.log(`  1位が正解の近く(上位5) ${pct(near)}`);
  console.log(`  再受験で同じ動物       ${pct(retest)}`);
  console.log(`  正解位置との平均ずれ   ${(distSum / n).toFixed(3)} (標準化距離)`);
  console.log(`  出現した動物の数       ${counts.size} / 99、最多の動物の割合 ${pct(shares[0])}（均等なら 1.0%）`);
  return { top1: top1 / n, inTop3: inTop3 / n, retest: retest / n };
}

// ---------- run ----------
const pcts: number[] = [];
const certainty = new Map<string, { n: number; hit: number }>();
evaluate('現在の診断エンジン', (answers, person) => {
  const r = evaluateAnswers(answers);
  pcts.push(r.matchPercent);
  const truth = rankTrue(truePosition(person))[0].id;
  const c = certainty.get(r.certainty ?? '-') ?? { n: 0, hit: 0 };
  c.n += 1;
  if (truth === r.animal.id) c.hit += 1;
  certainty.set(r.certainty ?? '-', c);
  return { primary: r.animal.id, top3: [r.animal.id, ...r.closeMatches.map((m) => m.animal.id)] };
});

pcts.sort((a, b) => a - b);
const q = (f: number) => pcts[Math.floor(f * (pcts.length - 1))];
console.log(`  共鳴度の分布             10%=${q(0.1)} 中央値=${q(0.5)} 90%=${q(0.9)}`);
for (const [label, c] of certainty) {
  console.log(`  確かさ「${label}」 ${((100 * c.n) / pcts.length).toFixed(0)}% の人 → 1位正解率 ${((100 * c.hit) / c.n).toFixed(0)}%`);
}

// Calibration constant: population SD of a 6-item axis score (scoring.ts RESPONSE_SD)
let s1 = 0;
let s2 = 0;
const N_CAL = 20000;
for (let i = 0; i < N_CAL; i += 1) {
  const p = newPerson();
  const a = simulateAnswers(p);
  const qs = QUESTIONS.filter((x) => x.axis === 'O');
  const m = qs.reduce((s, x) => s + x.weight * x.polarity * (a[x.id] as number), 0) / qs.reduce((s, x) => s + x.weight, 0);
  s1 += m;
  s2 += m * m;
}
console.log(`  校正値 RESPONSE_SD ≈ ${Math.sqrt(s2 / N_CAL - (s1 / N_CAL) ** 2).toFixed(2)}`);
