import React, { useEffect, useState } from 'react';

interface AnalyzingViewProps {
  onFinished: () => void;
}

const MESSAGES = [
  '30の情景から、5つの気質を写し取っています…',
  '6つの生息域をめぐり、99種の標本と照らし合わせています…',
  'いちばん心が響き合う一頭を見つけました…',
];

export const AnalyzingView: React.FC<AnalyzingViewProps> = ({ onFinished }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = reduce ? 700 : 3600;
    const t1 = window.setTimeout(() => setStep(1), total * 0.33);
    const t2 = window.setTimeout(() => setStep(2), total * 0.7);
    const done = window.setTimeout(onFinished, total);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(done);
    };
  }, [onFinished]);

  return (
    <section className="screen" aria-labelledby="brew-title">
      <div className="brew">
        <div className="brew-orb" aria-hidden="true" />
        <h1 id="brew-title" className="brew-title">
          あなたの標本を探しています
        </h1>
        <p className="brew-step" aria-live="polite">
          {MESSAGES[step]}
        </p>
      </div>
    </section>
  );
};
