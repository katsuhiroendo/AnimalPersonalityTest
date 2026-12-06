import React, { useMemo } from 'react';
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
import { REALMS } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import { getTopCompatibleAnimals } from '../engine/compatibility';
import type { AnimalId, DiagnosisResult } from '../types/personality';
import { BigFiveRadarChart, BotanicalDivider, CornerFiligree } from './BotanicalOrnaments';

interface ResultViewProps {
  result: DiagnosisResult;
  isFromQuiz: boolean;
  onOpenShareModal: () => void;
  onCopyInviteLink: (animalId: AnimalId) => void;
  onOpenCompatibilityWith: (partnerId: AnimalId) => void;
  onSelectSpecimen: (animalId: AnimalId) => void;
  onRetakeQuiz: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  isFromQuiz,
  onOpenShareModal,
  onCopyInviteLink,
  onOpenCompatibilityWith,
  onSelectSpecimen,
  onRetakeQuiz,
}) => {
  const { animal, axes, vector, matchPercent, closeMatches } = result;
  const realm = REALMS[animal.realm];

  const topCompanions = useMemo(() => getTopCompatibleAnimals(animal, 3), [animal]);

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
            alt={`${animal.name}（${animal.epithet}）のボタニカル標本イラスト`}
            className="specimen-plate-img"
            width={360}
            height={360}
            fetchPriority="high"
          />
          <figcaption className="specimen-plate-caption">
            <span lang="en" style={{ fontStyle: 'italic', color: animal.accentColor, fontWeight: 600 }}>
              {animal.plateNumber} / 99
            </span>
            <span lang="la" style={{ fontStyle: 'italic' }}>
              {animal.latinName}
            </span>
          </figcaption>
        </figure>

        <div>
          <div className="result-code-row">
            <span className="code-badge" style={{ backgroundColor: animal.accentColor }}>
              共鳴度 {matchPercent}%
            </span>
            <span className="house-badge">
              {realm.name}（<span lang="en">{realm.englishName}</span>）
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
              onClick={() => onOpenCompatibilityWith(topCompanions[0].animal.id)}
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
        {/* 5-Axis Big Five Spectrum + Botanical Radar */}
        <section className="specimen-card dossier-panel is-full" aria-labelledby="axes-heading">
          <h2 id="axes-heading" className="panel-heading">
            <Compass size={20} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>5つの心理軸バランス（ビッグファイブ）</span>
          </h2>

          <div className="radar-and-bars-grid">
            <div className="radar-box">
              <BigFiveRadarChart vector={vector} accentColor={animal.accentColor} />
            </div>

            <div className="axes-list">
              {AXIS_ORDER.map((axisId) => {
                const meta = AXIS_METADATA[axisId];
                const axisScore = axes[axisId];
                const pct = axisScore.score;

                return (
                  <div key={axisId}>
                    <div className="axis-row-head">
                      <span className="axis-row-title">{meta.title}</span>
                      <span className="axis-row-dominant" style={{ color: animal.accentColor }}>
                        {axisScore.dominantLabel} · {pct}%
                      </span>
                    </div>

                    <div className="axis-poles">
                      <span style={{ fontWeight: !axisScore.isHigh ? 700 : 400 }}>
                        {meta.lowPoetic}（{meta.lowLabel}）
                      </span>
                      <span style={{ fontWeight: axisScore.isHigh ? 700 : 400 }}>
                        {meta.highPoetic}（{meta.highLabel}）
                      </span>
                    </div>

                    <div className="axis-bar-track" aria-hidden="true">
                      <div className="axis-bar-center-tick" />
                      <div
                        className="axis-bar-fill"
                        style={{
                          left: '0%',
                          width: `${pct}%`,
                          backgroundColor: animal.accentColor,
                          opacity: 0.85,
                        }}
                      />
                      <div
                        className="axis-bar-dot"
                        style={{
                          left: `${pct}%`,
                          borderColor: animal.accentColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Close Kindred Specimens (#2 & #3) */}
        <section className="specimen-card dossier-panel is-full" aria-labelledby="close-matches-heading">
          <h2 id="close-matches-heading" className="panel-heading">
            <Sparkles size={20} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            <span>あなたに共鳴する近い標本（全99種中 第2位・第3位）</span>
          </h2>
          <p className="panel-body" style={{ marginBottom: 14, fontSize: '0.88rem' }}>
            5次元ベクトル空間であなたの気質に次いで距離が近かった森の標本です。タップするとその動物の詳細も閲覧できます。
          </p>
          <div className="close-matches-grid">
            {closeMatches.map((item, idx) => (
              <button
                key={item.animal.id}
                type="button"
                className="companion-btn"
                onClick={() => onSelectSpecimen(item.animal.id)}
              >
                <img
                  src={item.animal.imagePath}
                  alt={`${item.animal.name}の標本イラスト`}
                  className="companion-thumb"
                  loading="lazy"
                  width={68}
                  height={68}
                />
                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: item.animal.accentColor }}>
                    第{idx + 2}候補 · 共鳴度 {item.matchPercent}% · {item.animal.plateNumber}
                  </div>
                  <div
                    className="font-serif-jp"
                    style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--ink-primary)' }}
                  >
                    {item.animal.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {item.animal.epithet}（{REALMS[item.animal.realm].name}）
                  </div>
                </div>
              </button>
            ))}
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

        {/* Top Compatible Companions out of 99 */}
        <section className="specimen-card dossier-panel is-full" aria-labelledby="companions-heading">
          <h2 id="companions-heading" className="panel-heading">
            <HeartHandshake size={20} style={{ color: animal.accentColor }} aria-hidden="true" />
            <span>全99種の中で特に響き合う仲間（タップで相性診断へ）</span>
          </h2>

          <div className="companion-cards">
            {topCompanions.map(({ animal: partner, score, rank }) => (
              <button
                key={partner.id}
                type="button"
                className="companion-btn"
                onClick={() => onOpenCompatibilityWith(partner.id)}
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
                    相性 {score}% · {rank}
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
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
