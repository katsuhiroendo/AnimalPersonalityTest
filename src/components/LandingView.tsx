import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock,
  HeartHandshake,
  ImageDown,
  Sparkles,
} from 'lucide-react';
import { ANIMAL_BY_ID, REALMS } from '../data/animals';
import type { AnimalId, AnimalProfile } from '../types/personality';
import { BotanicalDivider, CornerFiligree } from './BotanicalOrnaments';

interface LandingViewProps {
  invitedByAnimal: AnimalProfile | null;
  hasSavedProgress: boolean;
  onStartQuiz: (resume?: boolean) => void;
  onOpenCompatibility: (partnerId?: AnimalId) => void;
  onOpenEncyclopedia: () => void;
  onSelectSpecimen: (animalId: AnimalId) => void;
}

const FEATURED_IDS: AnimalId[] = [
  'white-owl',
  'white-deer',
  'red-fox',
  'otter',
  'snow-rabbit',
  'red-panda',
  'hedgehog',
  'cheetah',
];

export const LandingView: React.FC<LandingViewProps> = ({
  invitedByAnimal,
  hasSavedProgress,
  onStartQuiz,
  onOpenCompatibility,
  onOpenEncyclopedia,
  onSelectSpecimen,
}) => {
  return (
    <div>
      <section className="specimen-sheet landing-cover" aria-labelledby="cover-heading">
        <CornerFiligree />

        {invitedByAnimal && (
          <div className="invite-banner" role="status">
            <img
              src={invitedByAnimal.imagePath}
              alt={`${invitedByAnimal.name}の標本イラスト`}
              className="invite-banner-thumb"
              width={54}
              height={54}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--accent-forest)' }}>
                「{invitedByAnimal.name}」さんから相性診断の招待が届いています
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                診断を完了すると、そのままおふたりの森の相性レポートが開きます。
              </div>
            </div>
          </div>
        )}

        <p className="cover-kicker" lang="en">
          Botanical Personality Atlas · 99 Species · 5D Big Five
        </p>
        <h1 id="cover-heading" className="cover-title">
          森の標本室
          <span
            className="font-serif-en"
            lang="en"
            style={{
              display: 'block',
              fontSize: 'clamp(1.1rem, 2.3vw, 1.55rem)',
              fontWeight: 600,
              letterSpacing: '0.26em',
              color: 'var(--accent-gold)',
              marginTop: 6,
            }}
          >
            ANIMA FLORA
          </span>
        </h1>

        <p className="cover-subtitle">
          30の情景からあなたの5つの気質（ビッグファイブ）を精密に描き出し、
          6つの生息域に息づく<strong>全99種の動物標本</strong>の中から最も共鳴する一頭を導き出します。
        </p>

        <div className="cover-emblem-wrap">
          <img
            src="./assets/hero-emblem.jpg"
            alt="森の標本室 ANIMA FLORA のアンティーク羅針盤と草花の紋章"
            className="cover-emblem-img"
            width={300}
            height={300}
            fetchPriority="high"
          />
        </div>

        <BotanicalDivider />

        <div className="cover-actions">
          <button
            type="button"
            className="btn-primary"
            onClick={() => onStartQuiz(false)}
          >
            <Sparkles size={18} aria-hidden="true" />
            <span>
              {invitedByAnimal ? `${invitedByAnimal.name}さんとの相性を診断する` : '診断をはじめる'}
            </span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>

          {hasSavedProgress && (
            <button
              type="button"
              className="btn-gold"
              onClick={() => onStartQuiz(true)}
            >
              <span>前回の続きから答える</span>
            </button>
          )}

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onOpenCompatibility(invitedByAnimal?.id)}
          >
            <HeartHandshake size={17} aria-hidden="true" />
            <span>ふたりの相性診断</span>
          </button>
        </div>

        <div className="cover-meta-pills">
          <span className="meta-chip">
            <Clock size={14} aria-hidden="true" />
            所要時間 約3〜4分（全30問）
          </span>
          <span className="meta-chip">
            <Sparkles size={14} aria-hidden="true" />
            5次元ベクトル最近傍 × 全99種
          </span>
          <span className="meta-chip">
            <ImageDown size={14} aria-hidden="true" />
            登録不要・高解像度シェアカード保存
          </span>
        </div>
      </section>

      <section className="pillars-grid" aria-label="アプリの3つの特徴">
        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <Sparkles size={20} />
          </div>
          <h3>5次元ビッグファイブ × 99種</h3>
          <p>
            開放性・誠実性・外向性・協調性・繊細さの5次元空間から最近傍マッチングを実行。第1標本に加え、あなたに近い第2・第3の標本も解き明かします。
          </p>
        </article>

        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <ImageDown size={20} />
          </div>
          <h3>飾れるボタニカルSNSカード</h3>
          <p>
            標本イラスト・共鳴度％・5軸パラメータを組版した高精細PNGカードを即時生成。Instagramストーリー（9:16）やX（4:5）にそのまま共有できます。
          </p>
        </article>

        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <HeartHandshake size={20} />
          </div>
          <h3>9,801通りの「ふたりの相性」</h3>
          <p>
            99種×99種の組み合わせから共鳴スコアと5軸の支え合いを解析。招待URLを送れば、友達の診断完了と同時にふたりの相性レポートが開きます。
          </p>
        </article>
      </section>

      <section className="specimen-preview-section" aria-labelledby="preview-heading">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker" lang="en">
              Selected Watercolor Specimens
            </p>
            <h2 id="preview-heading" className="section-title">
              標本室に収められた動物たち（全99種）
            </h2>
          </div>
          <button type="button" className="btn-secondary" onClick={onOpenEncyclopedia}>
            <BookOpen size={16} aria-hidden="true" />
            <span>全99種の標本図鑑をみる</span>
          </button>
        </div>

        <div className="preview-grid">
          {FEATURED_IDS.map((id) => {
            const animal = ANIMAL_BY_ID[id];
            return (
              <button
                key={animal.id}
                type="button"
                className="mini-specimen-card"
                onClick={() => onSelectSpecimen(animal.id)}
              >
                <img
                  src={animal.imagePath}
                  alt={`${animal.name}（${animal.epithet}）の水彩標本イラスト`}
                  className="mini-specimen-img"
                  loading="lazy"
                  width={220}
                  height={220}
                />
                <span className="mini-specimen-plate" lang="en">
                  {animal.plateNumber} · {REALMS[animal.realm].name}
                </span>
                <span className="mini-specimen-name">{animal.name}</span>
                <span className="mini-specimen-epithet">{animal.epithet}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
