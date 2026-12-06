import { describe, expect, it } from 'vitest';
import { ANIMALS } from '../../data/animals';
import { AXIS_ORDER, QUESTIONS } from '../../data/questions';
import type { AnswerMap, AxisId, MbtiCode } from '../../types/personality';
import {
  buildResultFromAnimalId,
  decodeSpectrumParam,
  encodeSpectrumParam,
  evaluateAnswers,
} from '../scoring';

function createAnswersForCode(code: MbtiCode): AnswerMap {
  const target: Record<AxisId, 1 | -1> = {
    EI: code[0] === 'E' ? 1 : -1,
    NS: code[1] === 'N' ? 1 : -1,
    FT: code[2] === 'F' ? 1 : -1,
    JP: code[3] === 'J' ? 1 : -1,
  };

  const answers: AnswerMap = {};
  for (const q of QUESTIONS) {
    // Agree (+2) when question polarity matches target pole, disagree (-2) otherwise
    answers[q.id] = q.polarity === target[q.axis] ? 2 : -2;
  }
  return answers;
}

describe('scoring engine', () => {
  it('has 24 balanced questions (6 per axis, 3 positive and 3 reverse)', () => {
    expect(QUESTIONS).toHaveLength(24);
    for (const axis of AXIS_ORDER) {
      const qs = QUESTIONS.filter((q) => q.axis === axis);
      expect(qs).toHaveLength(6);
      expect(qs.filter((q) => q.polarity === 1)).toHaveLength(3);
      expect(qs.filter((q) => q.polarity === -1)).toHaveLength(3);
    }
  });

  it('can deterministically produce all 16 animal archetypes', () => {
    const reachedIds = new Set<string>();
    for (const animal of ANIMALS) {
      const answers = createAnswersForCode(animal.code);
      const result = evaluateAnswers(answers);
      expect(result.code).toBe(animal.code);
      expect(result.animal.id).toBe(animal.id);
      reachedIds.add(result.animal.id);
      for (const axis of AXIS_ORDER) {
        expect(result.axes[axis].leftPercent + result.axes[axis].rightPercent).toBe(100);
        expect(result.axes[axis].leftPercent).toBeGreaterThanOrEqual(5);
        expect(result.axes[axis].leftPercent).toBeLessThanOrEqual(95);
      }
    }
    expect(reachedIds.size).toBe(16);
  });

  it('handles all-neutral answers gracefully without NaN or errors', () => {
    const neutral: AnswerMap = {};
    for (const q of QUESTIONS) neutral[q.id] = 0;
    const result = evaluateAnswers(neutral);
    expect(result.animal).toBeDefined();
    expect(result.code).toHaveLength(4);
    for (const axis of AXIS_ORDER) {
      expect(result.axes[axis].leftPercent).toBe(49);
      expect(result.axes[axis].rightPercent).toBe(51);
    }
  });

  it('round-trips spectrum query parameter encoding and decoding', () => {
    const result = buildResultFromAnimalId('white-owl');
    const encoded = encodeSpectrumParam(result.axes);
    const decoded = decodeSpectrumParam(encoded);
    expect(decoded).toEqual({
      EI: result.axes.EI.leftPercent,
      NS: result.axes.NS.leftPercent,
      FT: result.axes.FT.leftPercent,
      JP: result.axes.JP.leftPercent,
    });
    expect(decodeSpectrumParam('invalid')).toBeUndefined();
    expect(decodeSpectrumParam('100-50-50-50')).toBeUndefined();
  });
});
