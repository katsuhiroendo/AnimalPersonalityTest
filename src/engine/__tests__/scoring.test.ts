import { describe, expect, it } from 'vitest';
import { ANIMALS } from '../../data/animals';
import { AXIS_ORDER, QUESTIONS } from '../../data/questions';
import type { AnswerMap, BigFiveVector } from '../../types/personality';
import {
  buildResultFromAnimalId,
  decodeVectorParam,
  encodeVectorParam,
  evaluateAnswers,
  rankSpecimensByVector,
} from '../scoring';

describe('5D Big Five scoring engine (99 species)', () => {
  it('contains exactly 99 unique animal archetypes', () => {
    expect(ANIMALS).toHaveLength(99);
    const uniqueIds = new Set(ANIMALS.map((a) => a.id));
    const uniqueNames = new Set(ANIMALS.map((a) => a.name));
    expect(uniqueIds.size).toBe(99);
    expect(uniqueNames.size).toBe(99);
  });

  it('has 30 balanced questions (6 per Big Five axis, 3 positive and 3 reverse)', () => {
    expect(QUESTIONS).toHaveLength(30);
    for (const axis of AXIS_ORDER) {
      const qs = QUESTIONS.filter((q) => q.axis === axis);
      expect(qs).toHaveLength(6);
      expect(qs.filter((q) => q.polarity === 1)).toHaveLength(3);
      expect(qs.filter((q) => q.polarity === -1)).toHaveLength(3);
    }
  });

  it('makes all 99 species individually reachable as the #1 nearest-neighbor specimen', () => {
    for (const animal of ANIMALS) {
      const ranked = rankSpecimensByVector(animal.vector);
      expect(ranked[0].animal.id).toBe(animal.id);
      expect(ranked[0].matchPercent).toBe(99);
      expect(ranked[1].animal.id).not.toBe(animal.id);
    }
  });

  it('evaluates full 30-question answer maps into primary + 2 close matches cleanly', () => {
    const allAgree: AnswerMap = {};
    const allNeutral: AnswerMap = {};
    for (const q of QUESTIONS) {
      allAgree[q.id] = q.polarity === 1 ? 2 : -2;
      allNeutral[q.id] = 0;
    }

    const resHigh = evaluateAnswers(allAgree);
    expect(resHigh.vector).toEqual({ O: 95, C: 95, E: 95, A: 95, N: 95 });
    expect(resHigh.closeMatches).toHaveLength(2);
    expect(resHigh.matchPercent).toBeGreaterThanOrEqual(62);
    expect(resHigh.matchPercent).toBeLessThanOrEqual(99);

    const resNeutral = evaluateAnswers(allNeutral);
    expect(resNeutral.vector).toEqual({ O: 50, C: 50, E: 50, A: 50, N: 50 });
    expect(resNeutral.animal).toBeDefined();
  });

  it('round-trips 5D vector query parameters cleanly', () => {
    const sample: BigFiveVector = { O: 84, C: 72, E: 28, A: 66, N: 54 };
    const encoded = encodeVectorParam(sample);
    expect(encoded).toBe('84-72-28-66-54');
    expect(decodeVectorParam(encoded)).toEqual(sample);
    expect(decodeVectorParam('invalid')).toBeUndefined();
    expect(decodeVectorParam('84-72-28-66')).toBeUndefined();

    const restored = buildResultFromAnimalId('white-owl', sample);
    expect(restored.animal.id).toBe('white-owl');
    expect(restored.closeMatches).toHaveLength(2);
  });
});
