import React from 'react';
import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import type { BigFiveVector } from '../types/personality';

export const BotanicalDivider: React.FC<{ className?: string }> = ({ className }) => (
  <div
    className={className}
    aria-hidden="true"
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      margin: '20px auto',
      color: 'var(--accent-gold)',
    }}
  >
    <span
      style={{
        height: 1,
        flex: '0 1 110px',
        background: 'linear-gradient(90deg, transparent, rgba(176,136,67,0.55))',
      }}
    />
    <svg width="26" height="16" viewBox="0 0 26 16" fill="none" aria-hidden="true">
      <path
        d="M13 2C11.4 5.5 7.5 7.8 2 8C7.5 8.2 11.4 10.5 13 14C14.6 10.5 18.5 8.2 24 8C18.5 7.8 14.6 5.5 13 2Z"
        fill="currentColor"
        opacity="0.82"
      />
    </svg>
    <span
      style={{
        height: 1,
        flex: '0 1 110px',
        background: 'linear-gradient(270deg, transparent, rgba(176,136,67,0.55))',
      }}
    />
  </div>
);

export const CornerFiligree: React.FC = () => (
  <>
    {[
      { top: 14, left: 14, deg: 0 },
      { top: 14, right: 14, deg: 90 },
      { bottom: 14, right: 14, deg: 180 },
      { bottom: 14, left: 14, deg: 270 },
    ].map(({ deg, ...pos }, idx) => (
      <svg
        key={idx}
        aria-hidden="true"
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        style={{
          position: 'absolute',
          ...pos,
          transform: `rotate(${deg}deg)`,
          pointerEvents: 'none',
          color: 'var(--accent-gold)',
          opacity: 0.72,
        }}
      >
        <path d="M2 22V2H22" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="2" fill="currentColor" />
      </svg>
    ))}
  </>
);

interface BigFiveRadarProps {
  vector: BigFiveVector;
  accentColor: string;
}

/**
 * Botanical Pentagon Radar Chart visualizing the 5 Big Five dimensions.
 */
export const BigFiveRadarChart: React.FC<BigFiveRadarProps> = ({ vector, accentColor }) => {
  const cx = 160;
  const cy = 154;
  const maxR = 96;

  const getPoint = (index: number, ratio: number) => {
    const angle = (-90 + index * 72) * (Math.PI / 180);
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const rings = [0.25, 0.5, 0.75, 1];
  const dataPoints = AXIS_ORDER.map((axis, idx) => getPoint(idx, vector[axis] / 100));
  const polygonStr = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg
      role="img"
      aria-label={`5軸ビッグファイブチャート：開放性${vector.O}%、誠実性${vector.C}%、外向性${vector.E}%、協調性${vector.A}%、繊細さ${vector.N}%`}
      viewBox="0 0 320 300"
      style={{ width: '100%', maxWidth: 310, height: 'auto', margin: '0 auto', display: 'block' }}
    >
      {/* Concentric pentagon guides */}
      {rings.map((r) => {
        const pts = AXIS_ORDER.map((_, idx) => getPoint(idx, r))
          .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
          .join(' ');
        return (
          <polygon
            key={r}
            points={pts}
            fill={r === 1 ? 'rgba(246, 239, 226, 0.55)' : 'none'}
            stroke="rgba(176, 136, 67, 0.32)"
            strokeWidth={r === 1 ? 1.4 : 1}
          />
        );
      })}

      {/* Radial spokes */}
      {AXIS_ORDER.map((axis, idx) => {
        const end = getPoint(idx, 1);
        return (
          <line
            key={axis}
            x1={cx}
            y1={cy}
            x2={end.x}
            y2={end.y}
            stroke="rgba(176, 136, 67, 0.28)"
            strokeWidth="1"
          />
        );
      })}

      {/* User 5D profile polygon */}
      <polygon
        points={polygonStr}
        fill={accentColor}
        fillOpacity="0.22"
        stroke={accentColor}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Vertices & labels */}
      {AXIS_ORDER.map((axis, idx) => {
        const pt = dataPoints[idx];
        const lbl = getPoint(idx, 1.24);
        const meta = AXIS_METADATA[axis];
        return (
          <g key={axis}>
            <circle cx={pt.x} cy={pt.y} r="4.8" fill="#FFFDF8" stroke={accentColor} strokeWidth="2.5" />
            <text
              x={lbl.x}
              y={lbl.y - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{
                fontSize: '12px',
                fontWeight: 700,
                fill: '#232B24',
                fontFamily: 'var(--font-sans)',
              }}
            >
              {meta.shortName}
            </text>
            <text
              x={lbl.x}
              y={lbl.y + 11}
              textAnchor="middle"
              dominantBaseline="middle"
              style={{
                fontSize: '11px',
                fontWeight: 700,
                fill: accentColor,
                fontFamily: 'var(--font-serif-en)',
              }}
            >
              {vector[axis]}%
            </text>
          </g>
        );
      })}
    </svg>
  );
};
