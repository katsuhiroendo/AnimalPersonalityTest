import { describe, expect, it } from 'vitest';
import { ANIMAL_BY_ID, ANIMALS } from '../../data/animals';
import { calculateCompatibility, getTopCompatibleAnimals } from '../compatibility';

describe('compatibility engine (99 x 99 = 9,801 pairs)', () => {
  it('computes valid, symmetric compatibility across all 9,801 pairs', () => {
    let pairCount = 0;
    for (let i = 0; i < ANIMALS.length; i += 1) {
      for (let j = i; j < ANIMALS.length; j += 1) {
        const a = ANIMALS[i];
        const b = ANIMALS[j];
        const ab = calculateCompatibility(a, b);
        const ba = calculateCompatibility(b, a);

        expect(ab.score).toBeGreaterThanOrEqual(64);
        expect(ab.score).toBeLessThanOrEqual(98);
        expect(ab.score).toBe(ba.score);
        expect(ab.rank).toBe(ba.rank);
        expect(ab.axisSynergies).toHaveLength(5);
        expect(ab.chemistryPoints).toHaveLength(3);
        expect(ab.summary.length).toBeGreaterThan(20);
        pairCount += i === j ? 1 : 2;
      }
    }
    expect(pairCount).toBe(9801);
  });

  it('finds top compatible companions cleanly for any animal', () => {
    const owl = ANIMAL_BY_ID['white-owl'];
    const top3 = getTopCompatibleAnimals(owl, 3);
    expect(top3).toHaveLength(3);
    expect(top3[0].score).toBeGreaterThanOrEqual(top3[1].score);
    expect(top3.every((item) => item.animal.id !== owl.id)).toBe(true);
  });

  it('produces a warm mirror report for identical animal pairs', () => {
    const panda = ANIMAL_BY_ID['giant-panda'];
    const report = calculateCompatibility(panda, panda);
    expect(report.score).toBeGreaterThanOrEqual(88);
    expect(report.pairTitle).toContain('ジャイアントパンダ');
  });
});
