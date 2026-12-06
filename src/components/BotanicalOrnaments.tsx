import React, { useEffect, useRef } from 'react';
import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import type { BigFiveVector } from '../types/personality';

/** Adds `.in` to every `.reveal` inside the container as it scrolls into view. */
export function useReveal<T extends HTMLElement>(deps: unknown[] = []) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    items.forEach((el) => {
      el.classList.remove('in');
      io.observe(el);
    });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

/** Five graded watercolor dots used as the answer card icons (agree ↔ disagree). */
export const AnswerIcon: React.FC<{ value: number }> = ({ value }) => {
  const agree = value > 0;
  const neutral = value === 0;
  const strength = Math.abs(value);
  const color = neutral ? '#C2A26B' : agree ? '#C98B8B' : '#9BAF9A';
  const sizes = neutral ? [9] : strength === 2 ? [15, 10, 6] : [12, 7];
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
      {neutral ? (
        <circle cx="26" cy="26" r="11" fill="none" stroke={color} strokeWidth="1.6" strokeDasharray="3 3" />
      ) : null}
      {sizes.map((r, i) => (
        <circle
          key={r}
          cx={26 + (i === 0 ? 0 : i === 1 ? 13 : -12) * (sizes.length > 1 ? 1 : 0)}
          cy={26 + (i === 0 ? 0 : i === 1 ? -11 : 12) * (sizes.length > 1 ? 1 : 0)}
          r={r}
          fill={color}
          fillOpacity={neutral ? 0.55 : 0.75 - i * 0.18}
        />
      ))}
    </svg>
  );
};

interface BigFiveRadarProps {
  vector: BigFiveVector;
  /** Optional second vector drawn as a dashed outline (e.g. the animal's ideal) */
  compareVector?: BigFiveVector;
}

/** Pentagon radar chart of the 5 Big Five dimensions in the rose × sage palette. */
export const BigFiveRadarChart: React.FC<BigFiveRadarProps> = ({ vector, compareVector }) => {
  const cx = 160;
  const cy = 154;
  const maxR = 98;
  const point = (index: number, ratio: number) => {
    const angle = (-90 + index * 72) * (Math.PI / 180);
    return { x: cx + Math.cos(angle) * maxR * ratio, y: cy + Math.sin(angle) * maxR * ratio };
  };
  const poly = (v: BigFiveVector) =>
    AXIS_ORDER.map((axis, i) => point(i, v[axis] / 100))
      .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(' ');

  return (
    <svg
      className="radar"
      role="img"
      aria-label={`5つの気質：開放性${vector.O}、誠実性${vector.C}、外向性${vector.E}、協調性${vector.A}、繊細さ${vector.N}`}
      viewBox="0 0 320 300"
    >
      <defs>
        <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9BAF9A" stopOpacity=".45" />
          <stop offset="100%" stopColor="#C98B8B" stopOpacity=".5" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((r) => (
        <polygon
          key={r}
          points={AXIS_ORDER.map((_, i) => point(i, r))
            .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
            .join(' ')}
          fill={r === 1 ? 'rgba(255,255,255,.55)' : 'none'}
          stroke="rgba(194, 162, 107, .38)"
          strokeWidth={r === 1 ? 1.2 : 0.8}
        />
      ))}
      {AXIS_ORDER.map((axis, i) => {
        const end = point(i, 1);
        return <line key={axis} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="rgba(194, 162, 107, .3)" />;
      })}
      {compareVector && (
        <polygon
          points={poly(compareVector)}
          fill="none"
          stroke="#A79BB8"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
      )}
      <polygon className="shape" points={poly(vector)} fill="url(#radarFill)" stroke="#A9686C" strokeWidth="1.8" strokeLinejoin="round" />
      {AXIS_ORDER.map((axis, i) => {
        const p = point(i, vector[axis] / 100);
        const lbl = point(i, 1.25);
        return (
          <g key={axis}>
            <circle cx={p.x} cy={p.y} r="4" fill="#FFFDF9" stroke="#A9686C" strokeWidth="1.8" />
            <text x={lbl.x} y={lbl.y - 5} textAnchor="middle" dominantBaseline="middle" fontSize="13" fill="#6B5A52">
              {AXIS_METADATA[axis].shortName}
            </text>
            <text x={lbl.x} y={lbl.y + 11} textAnchor="middle" dominantBaseline="middle" fontSize="12" fill="#C2A26B">
              {vector[axis]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
