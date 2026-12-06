import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Clock,
  HeartHandshake,
  ImageDown,
  Sparkles,
} from 'lucide-react';
import { ANIMAL_BY_ID } from '../data/animals';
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

const FEATURED_IDS: AnimalId[] = ['white-owl', 'white-deer', 'hedgehog', 'red-panda'];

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
          Botanical Personality Atlas · 16 Archetypes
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
          24のささやかな情景に答えていくと、あなたの内面に静かに宿る森の動物が
          水彩の標本プレートとなって浮かび上がります。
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
            所要時間 約3分（全24問）
          </span>
          <span className="meta-chip">
            <Sparkles size={14} aria-hidden="true" />
            4つの心理軸 × 全16種の動物標本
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
          <h3>4軸×16種の本格気質分析</h3>
          <p>
            外向/内向・直観/現実・共感/論理・計画/柔軟の4つの軸から、あなたの強み・恋愛傾向・仕事スタイルを立体的に解き明かします。
          </p>
        </article>

        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <ImageDown size={20} />
          </div>
          <h3>飾れるボタニカルSNSカード</h3>
          <p>
            水彩イラストと4軸チャートを美しく組版した高精細PNGカードを即時生成。Instagramストーリー（9:16）やX（4:5）にそのまま共有できます。
          </p>
        </article>

        <article className="pillar-card">
          <div className="pillar-icon" aria-hidden="true">
            <HeartHandshake size={20} />
          </div>
          <h3>256通りの「ふたりの相性」</h3>
          <p>
            友達・恋人・推しの動物と並べて共鳴スコアや補い合うポイントを解析。招待URLを送れば、相手の診断完了と同時に相性レポートが開きます。
          </p>
        </article>
      </section>

      <section className="specimen-preview-section" aria-labelledby="preview-heading">
        <div className="section-heading-row">
          <div>
            <p className="section-kicker" lang="en">
              Selected Specimens
            </p>
            <h2 id="preview-heading" className="section-title">
              標本室に収められた動物たち
            </h2>
          </div>
          <button type="button" className="btn-secondary" onClick={onOpenEncyclopedia}>
            <BookOpen size={16} aria-hidden="true" />
            <span>全16種の図鑑をみる</span>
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
                  {animal.plateNumber} · {animal.code}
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
