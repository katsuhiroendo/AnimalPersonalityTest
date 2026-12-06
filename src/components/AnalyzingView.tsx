import React, { useEffect, useState } from 'react';
import { CornerFiligree } from './BotanicalOrnaments';

interface AnalyzingViewProps {
  onFinished: () => void;
}

const MESSAGES = [
  '30の情景から5つの気質ベクトルを写し取っています…',
  '全99種の森の標本室から最も共鳴する一頭を探しています…',
  'あなただけの水彩標本プレートを仕立てています…',
];

export const AnalyzingView: React.FC<AnalyzingViewProps> = ({ onFinished }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalMs = prefersReduced ? 600 : 1850;

    const t1 = window.setTimeout(() => setStep(1), totalMs * 0.35);
    const t2 = window.setTimeout(() => setStep(2), totalMs * 0.7);
    const tDone = window.setTimeout(onFinished, totalMs);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(tDone);
    };
  }, [onFinished]);

  return (
    <section className="specimen-sheet analyzing-stage" aria-labelledby="analyzing-heading">
      <CornerFiligree />
      <div className="analyzing-ring" aria-hidden="true">
        <div className="analyzing-ring-outer" />
        <img
          src="./assets/hero-emblem.jpg"
          alt=""
          className="analyzing-emblem"
          width={112}
          height={112}
        />
      </div>

      <p className="cover-kicker" lang="en">
        Consulting The Forest Archive
      </p>
      <h1 id="analyzing-heading" className="section-title" style={{ marginBottom: 12 }}>
        標本を照合しています
      </h1>
      <p style={{ color: 'var(--ink-secondary)', margin: '0 auto 20px', maxWidth: 420 }}>
        {MESSAGES[step]}
      </p>

      <div
        className="vine-track"
        style={{ maxWidth: 300, margin: '0 auto' }}
        role="progressbar"
        aria-label="診断結果を生成中"
        aria-valuenow={(step + 1) * 33}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="vine-fill" style={{ width: `${Math.min(100, (step + 1) * 34)}%` }} />
      </div>
    </section>
  );
};
