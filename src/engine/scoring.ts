import { ANIMAL_BY_ID, ANIMALS } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER, QUESTIONS } from '../data/questions';
import type {
  AnimalId,
  AnimalProfile,
  AnswerMap,
  AxisId,
  AxisScore,
  BigFiveVector,
  DiagnosisResult,
  MatchedSpecimen,
} from '../types/personality';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export function buildAxisScore(axis: AxisId, value: number): AxisScore {
  const score = clamp(Math.round(value), 5, 95);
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
  return {
    O: buildAxisScore('O', vector.O),
    C: buildAxisScore('C', vector.C),
    E: buildAxisScore('E', vector.E),
    A: buildAxisScore('A', vector.A),
    N: buildAxisScore('N', vector.N),
  };
}

/**
 * Root-mean-square Euclidean distance in 5D Big Five space (0..100 per axis).
 */
export function vectorDistance(a: BigFiveVector, b: BigFiveVector): number {
  let sumSq = 0;
  for (const axis of AXIS_ORDER) {
    const diff = a[axis] - b[axis];
    sumSq += diff * diff;
  }
  return Math.sqrt(sumSq / AXIS_ORDER.length);
}

export function distanceToMatchPercent(distance: number): number {
  return clamp(Math.round(100 - distance * 0.85), 62, 99);
}

/**
 * Rank all 99 animal specimens by proximity to the given 5D Big Five vector.
 */
export function rankSpecimensByVector(
  vector: BigFiveVector,
  excludeId?: AnimalId,
): MatchedSpecimen[] {
  const ranked: MatchedSpecimen[] = [];
  for (const animal of ANIMALS) {
    if (excludeId && animal.id === excludeId) continue;
    const distance = vectorDistance(vector, animal.vector);
    ranked.push({
      animal,
      distance,
      matchPercent: distanceToMatchPercent(distance),
    });
  }
  ranked.sort((a, b) => a.distance - b.distance || a.animal.id.localeCompare(b.animal.id));
  return ranked;
}

/**
 * Evaluate 30 Big Five answers into a 5D vector and find the closest species among all 99 animals
 * plus Top 2 and Top 3 close kindred specimens.
 */
export function evaluateAnswers(answers: AnswerMap): DiagnosisResult {
  const rawTotals: BigFiveVector = { O: 0, C: 0, E: 0, A: 0, N: 0 };
  const maxTotals: BigFiveVector = { O: 0, C: 0, E: 0, A: 0, N: 0 };

  for (const question of QUESTIONS) {
    const val = answers[question.id] ?? 0;
    rawTotals[question.axis] += val * question.polarity * question.weight;
    maxTotals[question.axis] += 2 * question.weight;
  }

  const vector: BigFiveVector = { O: 50, C: 50, E: 50, A: 50, N: 50 };
  for (const axis of AXIS_ORDER) {
    const ratio = maxTotals[axis] > 0 ? rawTotals[axis] / maxTotals[axis] : 0;
    vector[axis] = clamp(Math.round(50 + ratio * 45), 5, 95);
  }

  const ranked = rankSpecimensByVector(vector);
  const primary = ranked[0];
  const closeMatches: [MatchedSpecimen, MatchedSpecimen] = [ranked[1], ranked[2]];

  return {
    animal: primary.animal,
    matchPercent: primary.matchPercent,
    closeMatches,
    vector,
    axes: buildAxesRecord(vector),
    completedAt: new Date().toISOString(),
  };
}

export function buildResultFromAnimalId(
  animalId: AnimalId,
  customVector?: BigFiveVector,
): DiagnosisResult {
  const animal: AnimalProfile = ANIMAL_BY_ID[animalId];
  const vector: BigFiveVector = customVector ?? { ...animal.vector };
  const dist = vectorDistance(vector, animal.vector);
  const neighbors = rankSpecimensByVector(vector, animal.id);

  return {
    animal,
    matchPercent: customVector ? distanceToMatchPercent(dist) : 99,
    closeMatches: [neighbors[0], neighbors[1]],
    vector,
    axes: buildAxesRecord(vector),
  };
}

export function encodeVectorParam(vector: BigFiveVector): string {
  return AXIS_ORDER.map((axis) => clamp(Math.round(vector[axis]), 5, 95)).join('-');
}

export function decodeVectorParam(param: string | null): BigFiveVector | undefined {
  if (!param) return undefined;
  const parts = param.split('-').map((part) => Number.parseInt(part, 10));
  if (parts.length !== 5 || parts.some((n) => Number.isNaN(n) || n < 5 || n > 95)) {
    return undefined;
  }
  return {
    O: parts[0],
    C: parts[1],
    E: parts[2],
    A: parts[3],
    N: parts[4],
  };
}
