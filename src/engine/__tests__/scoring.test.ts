import { describe, expect, it } from 'vitest';
import { ANIMALS } from '../../data/animals';
import { AXIS_ORDER, QUESTIONS } from '../../data/questions';
import type { AnswerMap, BigFiveVector } from '../../types/personality';
import {
  animalPercentileVector,
  buildResultFromAnimalId,
  normalCdf,
  normalInv,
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
      const ranked = rankSpecimensByVector(animalPercentileVector(animal));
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
    expect(resHigh.vector).toEqual({ O: 99, C: 99, E: 99, A: 99, N: 99 });
    expect(resHigh.closeMatches).toHaveLength(2);
    expect(resHigh.matchPercent).toBeGreaterThanOrEqual(55);
    expect(resHigh.matchPercent).toBeLessThanOrEqual(99);

    const resNeutral = evaluateAnswers(allNeutral);
    expect(resNeutral.vector).toEqual({ O: 50, C: 50, E: 50, A: 50, N: 50 });
    expect(resNeutral.animal).toBeDefined();
  });

  it('removes acquiescence: agreeing with every statement is not mistaken for a high score', () => {
    const yesToAll: AnswerMap = {};
    for (const q of QUESTIONS) yesToAll[q.id] = 2;
    expect(evaluateAnswers(yesToAll).vector).toEqual({ O: 50, C: 50, E: 50, A: 50, N: 50 });

    // A real trait pattern survives a uniform +1 shift in every answer
    const pattern: AnswerMap = {};
    const shifted: AnswerMap = {};
    for (const q of QUESTIONS) {
      const keyed = q.axis === 'E' ? 1 : q.axis === 'A' ? -1 : 0;
      pattern[q.id] = (keyed * q.polarity) as AnswerMap[number];
      shifted[q.id] = (keyed * q.polarity + 1) as AnswerMap[number];
    }
    expect(evaluateAnswers(shifted).vector).toEqual(evaluateAnswers(pattern).vector);
  });

  it('reports how clearly the primary animal stands out', () => {
    for (const animal of ANIMALS.slice(0, 20)) {
      const res = buildResultFromAnimalId(animal.id, animalPercentileVector(animal));
      expect(['clear', 'leaning', 'close']).toContain(res.certainty);
    }
    const neutral: AnswerMap = {};
    for (const q of QUESTIONS) neutral[q.id] = 0;
    expect(evaluateAnswers(neutral).certainty).toBeDefined();
  });

  it('has accurate normal CDF / inverse helpers', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 6);
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 3);
    for (const p of [0.01, 0.1, 0.5, 0.8, 0.99]) expect(normalCdf(normalInv(p))).toBeCloseTo(p, 4);
  });

  it('round-trips 5D vector query parameters cleanly', () => {
    const sample: BigFiveVector = { O: 84, C: 72, E: 28, A: 66, N: 54 };
    const encoded = encodeVectorParam(sample);
    expect(encoded).toBe('84-72-28-66-54');
    expect(decodeVectorParam(encoded)).toEqual(sample);
    expect(decodeVectorParam('invalid')).toBeUndefined();
    expect(decodeVectorParam('84-72-28-66')).toBeUndefined();
    // legacy v2 links (raw 5..95 scale) map to calibrated percentiles; 50 stays the middle
    expect(decodeVectorParam('50-50-50-50-50', true)).toEqual({ O: 50, C: 50, E: 50, A: 50, N: 50 });
    expect(decodeVectorParam('95-5-50-50-50', true)!.O).toBeGreaterThan(95);

    const restored = buildResultFromAnimalId('white-owl', sample);
    expect(restored.animal.id).toBe('white-owl');
    expect(restored.closeMatches).toHaveLength(2);
  });
});
