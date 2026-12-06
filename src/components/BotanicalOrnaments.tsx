import React from 'react';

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
