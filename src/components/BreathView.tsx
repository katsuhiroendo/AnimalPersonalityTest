import React, { useEffect, useState } from 'react';

interface BreathViewProps {
  onDone: () => void;
}

/** ひとつ深呼吸（4秒で吸って、4秒で吐く） */
export const BreathView: React.FC<BreathViewProps> = ({ onDone }) => {
  const [inhale, setInhale] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const flip = window.setInterval(() => setInhale((v) => !v), 4000);
    const done = window.setTimeout(onDone, reduce ? 1500 : 8400);
    return () => {
      window.clearInterval(flip);
      window.clearTimeout(done);
    };
  }, [onDone]);

  return (
    <section className="screen" aria-label="深呼吸">
      <div className="breath">
        <div className="breath-circle">
          <span aria-live="polite">{inhale ? '吸って…' : '吐いて…'}</span>
        </div>
        <p className="breath-lead">ひとつ深呼吸をして、心を森の中へ。</p>
        <button type="button" className="btn btn-ghost" onClick={onDone}>
          はじめる
        </button>
      </div>
    </section>
  );
};
