import { ANIMAL_BY_ID, ANIMALS } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER, QUESTIONS } from '../data/questions';
import type {
  AnimalId,
  AnimalProfile,
  AnswerMap,
  AxisId,
  AxisScore,
  BigFiveVector,
  Certainty,
  DiagnosisResult,
  MatchedSpecimen,
} from '../types/personality';

/*
 * Scoring model (v3, calibrated):
 *
 * 1. Acquiescence correction — the respondent's mean raw answer over all items (a general
 *    tendency to agree or disagree regardless of content) is subtracted from every answer.
 * 2. Axis score — weighted, polarity-keyed mean of the corrected answers (−2..+2).
 * 3. Calibration — the axis score is turned into a standard score z using the population SD of
 *    axis scores (RESPONSE_SD), estimated by scripts/evaluate-accuracy.ts under a respondent model
 *    with realistic item noise, acquiescence and extreme/mild answering styles.
 * 4. Matching — every animal's ideal vector is standardised within the 99-animal distribution
 *    (per-axis mean and SD), so a typical person is compared with typical animals and every axis
 *    counts equally. The nearest animal in this standardised space is the primary specimen.
 *
 * The public vector (radar, URL `v`) is the person's percentile on each axis (1..99).
 *
 * In simulation (20,000 respondents) this raises the top-1 hit rate from 22.9% to 34.8% and
 * top-3 from 48.3% to 63.1%, and the most frequent animal drops from 6.0% to 3.0% of results.
 */

/** Population SD of an axis score (−2..+2 scale) — see scripts/evaluate-accuracy.ts */
export const RESPONSE_SD = 0.91;
/** Correlation between an axis score and the true trait (6 items) — used for certainty */
export const AXIS_RELIABILITY = 0.88;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

// ---------- normal distribution helpers ----------
/** Standard normal CDF (Abramowitz & Stegun 7.1.26, |error| < 1.5e-7) */
export function normalCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}

/** Inverse standard normal CDF (Acklam's rational approximation) */
export function normalInv(p: number): number {
  const q = clamp(p, 1e-6, 1 - 1e-6);
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const lo = 0.02425;
  if (q < lo) {
    const r = Math.sqrt(-2 * Math.log(q));
    return (((((c[0] * r + c[1]) * r + c[2]) * r + c[3]) * r + c[4]) * r + c[5]) / ((((d[0] * r + d[1]) * r + d[2]) * r + d[3]) * r + 1);
  }
  if (q > 1 - lo) return -normalInv(1 - q);
  const r = q - 0.5;
  const s = r * r;
  return ((((((a[0] * s + a[1]) * s + a[2]) * s + a[3]) * s + a[4]) * s + a[5]) * r) /
    (((((b[0] * s + b[1]) * s + b[2]) * s + b[3]) * s + b[4]) * s + 1);
}

// ---------- animal space ----------
export const ANIMAL_AXIS_STATS: Record<AxisId, { mean: number; sd: number }> = Object.fromEntries(
  AXIS_ORDER.map((axis) => {
    const values = ANIMALS.map((a) => a.vector[axis]);
    const mean = values.reduce((s, v) => s + v, 0) / values.length;
    const sd = Math.sqrt(values.reduce((s, v) => s + (v - mean) ** 2, 0) / values.length);
    return [axis, { mean, sd }];
  }),
) as Record<AxisId, { mean: number; sd: number }>;

type ZVector = Record<AxisId, number>;

const animalZ = (animal: AnimalProfile): ZVector =>
  Object.fromEntries(
    AXIS_ORDER.map((k) => [k, (animal.vector[k] - ANIMAL_AXIS_STATS[k].mean) / ANIMAL_AXIS_STATS[k].sd]),
  ) as ZVector;

const ANIMAL_Z: Record<AnimalId, ZVector> = Object.fromEntries(ANIMALS.map((a) => [a.id, animalZ(a)]));

const toPercentile = (z: number): number => clamp(Math.round(normalCdf(z) * 100), 1, 99);
const fromPercentile = (p: number): number => normalInv(clamp(p, 1, 99) / 100);

/** The animal's own temperament as percentiles within the 99 animals (comparable with a person's). */
export function animalPercentileVector(animal: AnimalProfile): BigFiveVector {
  const z = ANIMAL_Z[animal.id];
  return Object.fromEntries(AXIS_ORDER.map((k) => [k, toPercentile(z[k])])) as BigFiveVector;
}

// ---------- axis scores ----------
export function buildAxisScore(axis: AxisId, value: number): AxisScore {
  const score = clamp(Math.round(value), 1, 99);
  const meta = AXIS_METADATA[axis];
  const isHigh = score >= 50;
  return {
    axis,
    score,
    dominantLabel: isHigh ? meta.highLabel : meta.lowLabel,
    dominantPoetic: isHigh ? meta.highPoetic : meta.lowPoetic,
    isHigh,
  };
}

export function buildAxesRecord(vector: BigFiveVector): Record<AxisId, AxisScore> {
  return Object.fromEntries(AXIS_ORDER.map((k) => [k, buildAxisScore(k, vector[k])])) as Record<AxisId, AxisScore>;
}

// ---------- matching ----------
/** RMS distance in the standardised 5D space (percentile vector vs. animal). */
export function vectorDistance(percentiles: BigFiveVector, animal: AnimalProfile): number {
  const za = ANIMAL_Z[animal.id];
  let sum = 0;
  for (const k of AXIS_ORDER) sum += (fromPercentile(percentiles[k]) - za[k]) ** 2;
  return Math.sqrt(sum / AXIS_ORDER.length);
}

/** Resonance %: 99 at an exact match, about 90 for a typical top match, floor 55. */
export function distanceToMatchPercent(distance: number): number {
  return clamp(Math.round(100 - distance * 22), 55, 99);
}

/** Rank all 99 animals by closeness to a percentile vector. */
export function rankSpecimensByVector(vector: BigFiveVector, excludeId?: AnimalId): MatchedSpecimen[] {
  const ranked: MatchedSpecimen[] = [];
  for (const animal of ANIMALS) {
    if (excludeId && animal.id === excludeId) continue;
    const distance = vectorDistance(vector, animal);
    ranked.push({ animal, distance, matchPercent: distanceToMatchPercent(distance) });
  }
  ranked.sort((a, b) => a.distance - b.distance || a.animal.id.localeCompare(b.animal.id));
  return ranked;
}

/**
 * How clearly the primary animal stands out: the posterior probability of the primary animal
 * among all 99, given the measurement error of a 6-item axis score. Thresholds split simulated
 * respondents into thirds; in simulation the primary is the true animal for 47% / 34% / 23% of
 * them (top-3 contains it for 74% / 64% / 53%).
 */
export function assessCertainty(vector: BigFiveVector, ranked: MatchedSpecimen[]): Certainty {
  const r = AXIS_RELIABILITY;
  const errVar = 1 - r * r;
  const zHat = Object.fromEntries(AXIS_ORDER.map((k) => [k, fromPercentile(vector[k])])) as ZVector;
  const logLik = ranked.map((m) => {
    const za = ANIMAL_Z[m.animal.id];
    return -AXIS_ORDER.reduce((s, k) => s + (zHat[k] - r * za[k]) ** 2, 0) / (2 * errVar);
  });
  const max = Math.max(...logLik);
  const weights = logLik.map((l) => Math.exp(l - max));
  const total = weights.reduce((s, w) => s + w, 0);
  const top = Math.max(...weights) / total;
  if (top >= 0.58) return 'clear';
  if (top >= 0.39) return 'leaning';
  return 'close';
}

/** Calibrated axis standard scores from raw answers (acquiescence removed). */
export function scoreAnswers(answers: AnswerMap): ZVector {
  const answered = QUESTIONS.filter((q) => answers[q.id] !== undefined);
  const acquiescence = answered.length
    ? answered.reduce((s, q) => s + (answers[q.id] as number), 0) / answered.length
    : 0;

  const z = {} as ZVector;
  for (const axis of AXIS_ORDER) {
    let num = 0;
    let den = 0;
    for (const q of answered) {
      if (q.axis !== axis) continue;
      num += q.weight * q.polarity * ((answers[q.id] as number) - acquiescence);
      den += q.weight;
    }
    z[axis] = den > 0 ? num / den / RESPONSE_SD : 0;
  }
  return z;
}

/**
 * Evaluate the 30 answers: calibrated 5D temperament → nearest of the 99 animals,
 * plus the next two kindred specimens and how clearly the match stands out.
 */
export function evaluateAnswers(answers: AnswerMap): DiagnosisResult {
  const z = scoreAnswers(answers);
  const vector = Object.fromEntries(AXIS_ORDER.map((k) => [k, toPercentile(z[k])])) as BigFiveVector;
  const ranked = rankSpecimensByVector(vector);

  return {
    animal: ranked[0].animal,
    matchPercent: ranked[0].matchPercent,
    closeMatches: [ranked[1], ranked[2]],
    vector,
    axes: buildAxesRecord(vector),
    certainty: assessCertainty(vector, ranked),
    completedAt: new Date().toISOString(),
  };
}

export function buildResultFromAnimalId(animalId: AnimalId, customVector?: BigFiveVector): DiagnosisResult {
  const animal: AnimalProfile = ANIMAL_BY_ID[animalId];
  const vector = customVector ?? animalPercentileVector(animal);
  const neighbors = rankSpecimensByVector(vector, animal.id);

  return {
    animal,
    matchPercent: customVector ? distanceToMatchPercent(vectorDistance(vector, animal)) : 99,
    closeMatches: [neighbors[0], neighbors[1]],
    vector,
    axes: buildAxesRecord(vector),
    certainty: customVector ? assessCertainty(vector, rankSpecimensByVector(vector)) : undefined,
  };
}

export function encodeVectorParam(vector: BigFiveVector): string {
  return AXIS_ORDER.map((axis) => clamp(Math.round(vector[axis]), 1, 99)).join('-');
}

/**
 * Decode a `v` URL parameter. `legacy` vectors (v2 links without `s=3`) were raw scores on a
 * 5..95 scale (50 + 45 × keyed mean / 2); they are converted to calibrated percentiles.
 */
export function decodeVectorParam(param: string | null, legacy = false): BigFiveVector | undefined {
  if (!param) return undefined;
  const parts = param.split('-').map((part) => Number.parseInt(part, 10));
  const [lo, hi] = legacy ? [5, 95] : [1, 99];
  if (parts.length !== 5 || parts.some((n) => Number.isNaN(n) || n < lo || n > hi)) return undefined;
  const conv = (n: number) => (legacy ? toPercentile(((n - 50) / 22.5) / RESPONSE_SD) : n);
  return { O: conv(parts[0]), C: conv(parts[1]), E: conv(parts[2]), A: conv(parts[3]), N: conv(parts[4]) };
}

/** Version of the `v` scale written into result URLs as `s` */
export const VECTOR_SCALE_VERSION = '3';
