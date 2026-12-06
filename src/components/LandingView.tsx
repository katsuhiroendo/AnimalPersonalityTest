import React from 'react';
import { ANIMAL_BY_ID } from '../data/animals';
import type { AnimalId, AnimalProfile } from '../types/personality';

interface LandingViewProps {
  invitedByAnimal: AnimalProfile | null;
  hasSavedProgress: boolean;
  historyCount: number;
  onStartQuiz: (resume?: boolean) => void;
  onOpenHistory: () => void;
  onOpenCompatibility: (partnerId?: AnimalId) => void;
  onOpenEncyclopedia: () => void;
  onSelectSpecimen: (animalId: AnimalId) => void;
}

const FEATURED_IDS: AnimalId[] = ['white-owl', 'red-fox', 'otter', 'snow-rabbit', 'red-panda', 'hedgehog'];

export const LandingView: React.FC<LandingViewProps> = ({
  invitedByAnimal,
  hasSavedProgress,
  historyCount,
  onStartQuiz,
  onOpenHistory,
  onOpenCompatibility,
  onOpenEncyclopedia,
  onSelectSpecimen,
}) => (
  <section className="screen" aria-labelledby="intro-title">
    <div className="intro">
      <p className="intro-eyebrow" lang="en">
        Anima Flora Atelier
      </p>
      <h1 id="intro-title" className="intro-title">
        <span>森の</span>
        <span>標本室</span>
      </h1>
      <p className="intro-sub">99種の動物でひらく、性格診断</p>
      <div className="intro-art" aria-hidden="true">
        <span style={{ '--c': '#CFE0D3', '--d': '0s' } as React.CSSProperties} />
        <span style={{ '--c': '#F3C9CF', '--d': '.6s' } as React.CSSProperties} />
        <span style={{ '--c': '#D9D0EA', '--d': '1.2s' } as React.CSSProperties} />
        <span style={{ '--c': '#F6E2C0', '--d': '1.8s' } as React.CSSProperties} />
      </div>

      {invitedByAnimal && (
        <div className="invite" role="status">
          <img src={invitedByAnimal.imagePath} alt="" width={54} height={54} />
          <div>
            <b>「{invitedByAnimal.name}」さんから相性診断の招待が届いています</b>
            診断を終えると、そのままおふたりの相性がひらきます。
          </div>
        </div>
      )}

      <p className="intro-lead">
        森の小径をたどるように、30の情景に答えてください。
        <br />
        あなたの<em>5つの気質</em>を写し取り、
        <br className="pc" />
        6つの生息域に暮らす99種の動物から、
        <br />
        いちばん心が響き合う一頭をお届けします。
      </p>

      <div className="intro-actions">
        <button type="button" className="btn btn-primary" onClick={() => onStartQuiz(false)}>
          {invitedByAnimal ? '診断して相性をみる' : '標本室に入る'}
        </button>
        {hasSavedProgress && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onStartQuiz(true)}>
            前回の続きから答える
          </button>
        )}
      </div>
      <p className="intro-note">所要時間 約4分 ／ 登録不要・結果はこの端末の中だけに残ります</p>

      <div className="intro-links">
        {historyCount > 0 && (
          <button type="button" className="intro-last" onClick={onOpenHistory}>
            これまでの診断結果（{historyCount}）
          </button>
        )}
        <button type="button" className="intro-last" onClick={() => onOpenCompatibility(invitedByAnimal?.id)}>
          ふたりの相性をみる
        </button>
        <button type="button" className="intro-last" onClick={onOpenEncyclopedia}>
          99種の図鑑をひらく
        </button>
      </div>
    </div>

    <div className="intro-gallery">
      <p className="scene-layer">標本室に暮らす動物たち</p>
      <div className="orbit">
        {FEATURED_IDS.map((id, i) => {
          const animal = ANIMAL_BY_ID[id];
          return (
            <button
              key={id}
              type="button"
              style={{ animationDelay: `${0.4 + i * 0.08}s` }}
              onClick={() => onSelectSpecimen(id)}
            >
              <img src={animal.imagePath} alt="" width={84} height={84} loading="lazy" />
              <span>{animal.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  </section>
);
