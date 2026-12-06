import React from 'react';
import {
  Briefcase,
  Compass,
  Flower2,
  Heart,
  HeartHandshake,
  ImageDown,
  Link2,
  RotateCcw,
  Sparkles,
  Sun,
} from 'lucide-react';
import { ANIMAL_BY_ID, HOUSES } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import type { AnimalId, DiagnosisResult } from '../types/personality';
import { BotanicalDivider, CornerFiligree } from './BotanicalOrnaments';

interface ResultViewProps {
  result: DiagnosisResult;
  isFromQuiz: boolean;
  onOpenShareModal: () => void;
  onCopyInviteLink: (animalId: AnimalId) => void;
  onOpenCompatibilityWith: (partnerId: AnimalId) => void;
  onRetakeQuiz: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  isFromQuiz,
  onOpenShareModal,
  onCopyInviteLink,
  onOpenCompatibilityWith,
  onRetakeQuiz,
}) => {
  const { animal, axes } = result;
  const house = HOUSES[animal.house];

  const companions: Array<{ id: AnimalId; roleLabel: string }> = [
    { id: animal.bestMatches[0], roleLabel: '黄金の相性 ①' },
    { id: animal.bestMatches[1], roleLabel: '黄金の相性 ②' },
    { id: animal.intriguingMatch, roleLabel: '心ほどける理解者' },
  ];

  return (
    <div>
      <section
        className="specimen-sheet result-hero"
        aria-labelledby="result-animal-name"
        style={{
          backgroundImage: `radial-gradient(circle at 86% 18%, ${animal.softTint} 0%, transparent 55%)`,
        }}
      >
        <CornerFiligree />

        <figure className="specimen-plate-frame" style={{ margin: 0 }}>
          <img
            src={animal.imagePath}
            alt={`${animal.name}（${animal.epithet}）のボタニカル水彩標本イラスト`}
            className="specimen-plate-img"
            width={360}
            height={360}
            fetchPriority="high"
          />
          <figcaption className="specimen-plate-caption">
            <span lang="en" style={{ fontStyle: 'italic', color: animal.accentColor, fontWeight: 600 }}>
              {animal.plateNumber}
            </span>
            <span lang="la" style={{ fontStyle: 'italic' }}>
              {animal.latinName}
            </span>
          </figcaption>
        </figure>

        <div>
          <div className="result-code-row">
            <span className="code-badge" style={{ backgroundColor: animal.accentColor }} lang="en">
              {animal.code}
            </span>
            <span className="house-badge">
              {house.name}（<span lang="en">{house.englishName}</span>）
            </span>
            {!isFromQuiz && (
              <span className="house-badge" style={{ color: 'var(--accent-gold)' }}>
                図鑑標本プレビュー
              </span>
            )}
          </div>

          <p className="result-epithet" style={{ color: animal.accentColor }}>
            — {animal.epithet} —
          </p>
          <h1 id="result-animal-name" className="result-name">
            {animal.name}
          </h1>
          <p className="result-latin">
            <span lang="en">{animal.englishName}</span> / <span lang="la">{animal.latinName}</span>
          </p>

          <p className="result-catchphrase" style={{ borderLeftColor: animal.accentColor }}>
            {animal.catchphrase}
          </p>

          <div className="keyword-row">
            {animal.keywords.map((kw) => (
              <span
                key={kw}
                className="keyword-pill"
                style={{
                  backgroundColor: animal.softTint,
                  color: animal.accentColor,
                  borderColor: `${animal.accentColor}38`,
                }}
              >
                # {kw}
              </span>
            ))}
          </div>

          <div className="result-cta-group">
            <button type="button" className="btn-primary" onClick={onOpenShareModal}>
              <ImageDown size={18} aria-hidden="true" />
              <span>SNSシェアカードをつくる</span>
            </button>

            <button
              type="button"
              className="btn-gold"
              onClick={() => onCopyInviteLink(animal.id)}
            >
              <Link2 size={17} aria-hidden="true" />
              <span>友達に相性招待リンクを送る</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => onOpenCompatibilityWith(animal.bestMatches[0])}
            >
              <HeartHandshake size={17} aria-hidden="true" />
              <span>相性診断をみる</span>
            </button>

            <button type="button" className="btn-ghost" onClick={onRetakeQuiz}>
              <RotateCcw size={15} aria-hidden="true" />
              <span>もう一度診断する</span>
            </button>
          </div>
        </div>
      </section>

      <div className="dossier-grid">
        {/* 4-Axis Personality Spectrum */}
        <section className="specimen-card dossier-panel is-full" aria-labelledby="axes-heading">
          <h2 id="axes-heading" className="panel-heading">
            <Compass size={20} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>4つの心理軸バランス</span>
          </h2>

          <div className="axes-list">
            {AXIS_ORDER.map((axisId) => {
              const meta = AXIS_METADATA[axisId];
              const score = axes[axisId];
              const isLeftDom = score.leftPercent >= 50;
              // Marker position: left pole (100% left) => 0% x; right pole (100% right) => 100% x
              const markerPercent = 100 - score.leftPercent;
              const barStart = Math.min(50, markerPercent);
              const barWidth = Math.max(2, Math.abs(markerPercent - 50));

              return (
                <div key={axisId}>
                  <div className="axis-row-head">
                    <span className="axis-row-title">{meta.title}</span>
                    <span className="axis-row-dominant" style={{ color: animal.accentColor }}>
                      {score.dominantLabel}（{score.dominantCode}） {score.strengthPercent}%
                    </span>
                  </div>

                  <div className="axis-poles">
                    <span style={{ fontWeight: isLeftDom ? 700 : 400, color: isLeftDom ? 'var(--ink-primary)' : undefined }}>
                      {meta.leftLabel}・{meta.leftPoetic} ({score.leftPercent}%)
                    </span>
                    <span style={{ fontWeight: !isLeftDom ? 700 : 400, color: !isLeftDom ? 'var(--ink-primary)' : undefined }}>
                      ({score.rightPercent}%) {meta.rightPoetic}・{meta.rightLabel}
                    </span>
                  </div>

                  <div className="axis-bar-track" aria-hidden="true">
                    <div className="axis-bar-center-tick" />
                    <div
                      className="axis-bar-fill"
                      style={{
                        left: `${barStart}%`,
                        width: `${barWidth}%`,
                        backgroundColor: animal.accentColor,
                      }}
                    />
                    <div
                      className="axis-bar-dot"
                      style={{
                        left: `${markerPercent}%`,
                        borderColor: animal.accentColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Core Essence */}
        <section className="specimen-card dossier-panel is-full" aria-labelledby="essence-heading">
          <h2 id="essence-heading" className="panel-heading">
            <Sparkles size={20} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>この標本の本質</span>
          </h2>
          <p className="panel-body">{animal.summary}</p>
          <BotanicalDivider />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 14,
              background: 'var(--bg-parchment)',
              padding: '14px 18px',
              borderRadius: 14,
              border: '1px solid var(--border-hairline)',
              fontSize: '0.88rem',
            }}
          >
            <div>
              <strong style={{ color: animal.accentColor, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Flower2 size={15} aria-hidden="true" /> 共鳴する草花
              </strong>
              <div style={{ color: 'var(--ink-secondary)', marginTop: 2 }}>{animal.botanicalPair}</div>
            </div>
            <div>
              <strong style={{ color: animal.accentColor, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Sun size={15} aria-hidden="true" /> 心の棲み処
              </strong>
              <div style={{ color: 'var(--ink-secondary)', marginTop: 2 }}>{animal.habitat}</div>
            </div>
            <div>
              <strong style={{ color: animal.accentColor }}>ひそかな魅力</strong>
              <div style={{ color: 'var(--ink-secondary)', marginTop: 2 }}>{animal.secretCharm}</div>
            </div>
          </div>
        </section>

        {/* Strengths & Blind Spots */}
        <section className="specimen-card dossier-panel" aria-labelledby="strengths-heading">
          <h2 id="strengths-heading" className="panel-heading">
            <Sun size={19} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>森で輝く強み</span>
          </h2>
          <ul className="trait-list">
            {animal.strengths.map((item) => (
              <li key={item}>
                <span className="trait-bullet" aria-hidden="true">✦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3
            className="font-serif-jp"
            style={{
              fontSize: '1.02rem',
              margin: '20px 0 10px',
              paddingTop: 16,
              borderTop: '1px solid var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            そっと気をつけたい点
          </h3>
          <ul className="trait-list">
            {animal.blindSpots.map((item) => (
              <li key={item}>
                <span className="trait-bullet" aria-hidden="true">◦</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Love & Work */}
        <section className="specimen-card dossier-panel" aria-labelledby="lifestyle-heading">
          <h2 id="lifestyle-heading" className="panel-heading">
            <Heart size={19} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>恋愛・人間関係の歩み方</span>
          </h2>
          <p className="panel-body" style={{ marginBottom: 20 }}>
            {animal.loveStyle}
          </p>

          <h2
            className="panel-heading"
            style={{ paddingTop: 16, borderTop: '1px solid var(--border-hairline)' }}
          >
            <Briefcase size={19} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>仕事・創作のスタイル</span>
          </h2>
          <p className="panel-body">{animal.workStyle}</p>
        </section>

        {/* Recommended Companions */}
        <section className="specimen-card dossier-panel is-full" aria-labelledby="companions-heading">
          <h2 id="companions-heading" className="panel-heading">
            <HeartHandshake size={20} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>響き合う森の仲間たち（タップで相性診断へ）</span>
          </h2>

          <div className="companion-cards">
            {companions.map(({ id, roleLabel }) => {
              const partner = ANIMAL_BY_ID[id];
              return (
                <button
                  key={id}
                  type="button"
                  className="companion-btn"
                  onClick={() => onOpenCompatibilityWith(id)}
                >
                  <img
                    src={partner.imagePath}
                    alt={`${partner.name}の標本イラスト`}
                    className="companion-thumb"
                    loading="lazy"
                    width={62}
                    height={62}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: partner.accentColor,
                      }}
                    >
                      {roleLabel} · <span lang="en">{partner.code}</span>
                    </div>
                    <div
                      className="font-serif-jp"
                      style={{ fontSize: '1.04rem', fontWeight: 700, color: 'var(--ink-primary)' }}
                    >
                      {partner.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                      {partner.epithet}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
