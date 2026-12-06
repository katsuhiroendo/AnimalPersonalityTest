import { describe, expect, it } from 'vitest';
import { ANIMAL_BY_ID, ANIMALS } from '../../data/animals';
import { calculateCompatibility } from '../compatibility';

describe('compatibility engine', () => {
  it('computes valid, symmetric compatibility across all 16x16 = 256 pairs', () => {
    for (const a of ANIMALS) {
      for (const b of ANIMALS) {
        const ab = calculateCompatibility(a, b);
        const ba = calculateCompatibility(b, a);

        expect(ab.score).toBeGreaterThanOrEqual(64);
        expect(ab.score).toBeLessThanOrEqual(98);
        expect(ab.score).toBe(ba.score);
        expect(ab.rank).toBe(ba.rank);
        expect(ab.pairTitle.length).toBeGreaterThan(0);
        expect(ab.summary.length).toBeGreaterThan(20);
        expect(ab.chemistryPoints).toHaveLength(3);
        expect(ab.harmonyTip.length).toBeGreaterThan(15);
        expect(ab.axisSynergies).toHaveLength(4);
      }
    }
  });

  it('awards highest rank to declared golden best matches', () => {
    const owl = ANIMAL_BY_ID['white-owl'];
    const otter = ANIMAL_BY_ID['otter'];
    const report = calculateCompatibility(owl, otter);
    expect(report.score).toBeGreaterThanOrEqual(94);
    expect(report.rank).toBe('運命の双星');
  });

  it('produces a warm mirror report for identical animal pairs', () => {
    const rabbit = ANIMAL_BY_ID['snow-rabbit'];
    const report = calculateCompatibility(rabbit, rabbit);
    expect(report.score).toBeGreaterThanOrEqual(88);
    expect(report.pairTitle).toContain('ユキウサギ');
  });
});
