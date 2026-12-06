import { ANIMAL_BY_CODE, ANIMAL_BY_ID } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER, QUESTIONS } from '../data/questions';
import type {
  AnimalId,
  AnswerMap,
  AxisId,
  AxisScore,
  DiagnosisResult,
  MbtiCode,
} from '../types/personality';

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export function buildAxisScore(axis: AxisId, leftPercent: number): AxisScore {
  const clampedLeft = clamp(Math.round(leftPercent), 5, 95);
  const rightPercent = 100 - clampedLeft;
  const meta = AXIS_METADATA[axis];
  const isLeft = clampedLeft >= 50;
  return {
    axis,
    leftPercent: clampedLeft,
    rightPercent,
    dominantCode: isLeft ? meta.leftCode : meta.rightCode,
    dominantLabel: isLeft ? meta.leftLabel : meta.rightLabel,
    strengthPercent: isLeft ? clampedLeft : rightPercent,
  };
}

/**
 * Evaluate 24 answers into 4 axis spectra and one of the 16 animal archetypes.
 * Deterministic tie-breaking ensures even all-neutral responses yield a valid, reproducible type.
 */
export function evaluateAnswers(answers: AnswerMap): DiagnosisResult {
  const rawTotals: Record<AxisId, number> = { EI: 0, NS: 0, FT: 0, JP: 0 };
  const maxTotals: Record<AxisId, number> = { EI: 0, NS: 0, FT: 0, JP: 0 };

  for (const question of QUESTIONS) {
    const val = answers[question.id] ?? 0;
    rawTotals[question.axis] += val * question.polarity * question.weight;
    maxTotals[question.axis] += 2 * question.weight;
  }

  const axes = {} as Record<AxisId, AxisScore>;
  const codeLetters: string[] = [];

  for (const axis of AXIS_ORDER) {
    const meta = AXIS_METADATA[axis];
    const ratio = maxTotals[axis] > 0 ? rawTotals[axis] / maxTotals[axis] : 0;
    const rawPercent = 50 + ratio * 50;
    const clampedLeft = clamp(Math.round(rawPercent), 5, 95);

    // Determine pole from unrounded rawTotals to preserve subtle directional preference.
    // On exact zero tie, lean gently to the right pole (I/S/T/P) or left pole cleanly:
    // specifically use rawTotals[axis] > 0 => left, <= 0 => right, ensuring consistency with leftPercent.
    const isLeft = rawTotals[axis] > 0;
    const adjustedLeft =
      rawTotals[axis] === 0
        ? 49
        : isLeft
          ? Math.max(51, clampedLeft)
          : Math.min(49, clampedLeft);

    axes[axis] = buildAxisScore(axis, adjustedLeft);
    codeLetters.push(isLeft ? meta.leftCode : meta.rightCode);
  }

  const code = codeLetters.join('') as MbtiCode;
  const animal = ANIMAL_BY_CODE[code];

  return {
    animal,
    code,
    axes,
    completedAt: new Date().toISOString(),
  };
}

export function buildResultFromAnimalId(
  animalId: AnimalId,
  customSpectrum?: Partial<Record<AxisId, number>>,
): DiagnosisResult {
  const animal = ANIMAL_BY_ID[animalId];
  const axes = {} as Record<AxisId, AxisScore>;

  for (const axis of AXIS_ORDER) {
    const fallback = animal.archetypeSpectrum[axis];
    const pct = customSpectrum?.[axis] ?? fallback;
    axes[axis] = buildAxisScore(axis, pct);
  }

  return {
    animal,
    code: animal.code,
    axes,
  };
}

export function encodeSpectrumParam(axes: Record<AxisId, AxisScore>): string {
  return AXIS_ORDER.map((axis) => axes[axis].leftPercent).join('-');
}

export function decodeSpectrumParam(
  param: string | null,
): Partial<Record<AxisId, number>> | undefined {
  if (!param) return undefined;
  const parts = param.split('-').map((part) => Number.parseInt(part, 10));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 5 || n > 95)) {
    return undefined;
  }
  return {
    EI: parts[0],
    NS: parts[1],
    FT: parts[2],
    JP: parts[3],
  };
}
