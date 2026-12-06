import React, { useMemo } from 'react';
import {
  ArrowLeftRight,
  Copy,
  ImageDown,
  Link2,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { ANIMAL_BY_ID, ANIMALS, REALM_ORDER, REALMS } from '../data/animals';
import { calculateCompatibility } from '../engine/compatibility';
import type { AnimalId, CompatibilityReport } from '../types/personality';
import { BotanicalDivider, CornerFiligree } from './BotanicalOrnaments';

interface CompatibilityViewProps {
  animalAId: AnimalId;
  animalBId: AnimalId;
  onChangePair: (a: AnimalId, b: AnimalId) => void;
  onOpenShareModal: (report: CompatibilityReport) => void;
  onCopyPairUrl: () => void;
  onCopyInviteLink: (animalId: AnimalId) => void;
  onInspectAnimal: (animalId: AnimalId) => void;
}

export const CompatibilityView: React.FC<CompatibilityViewProps> = ({
  animalAId,
  animalBId,
  onChangePair,
  onOpenShareModal,
  onCopyPairUrl,
  onCopyInviteLink,
  onInspectAnimal,
}) => {
  const animalA = ANIMAL_BY_ID[animalAId] ?? ANIMALS[0];
  const animalB = ANIMAL_BY_ID[animalBId] ?? ANIMALS[1];
  const report = useMemo(() => calculateCompatibility(animalA, animalB), [animalA, animalB]);

  const groupedByRealm = useMemo(
    () =>
      REALM_ORDER.map((realmId) => ({
        realm: REALMS[realmId],
        items: ANIMALS.filter((a) => a.realm === realmId),
      })),
    [],
  );

  const handleRandomPair = () => {
    const idxA = Math.floor(Math.random() * ANIMALS.length);
    let idxB = Math.floor(Math.random() * ANIMALS.length);
    if (idxB === idxA) idxB = (idxA + 1) % ANIMALS.length;
    onChangePair(ANIMALS[idxA].id, ANIMALS[idxB].id);
  };

  return (
    <div>
      <header style={{ textAlign: 'center', marginBottom: 22 }}>
        <p className="cover-kicker" lang="en">
          Conservatory of Harmony · 9,801 Pairings
        </p>
        <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.25rem)' }}>
          ふたりの標本・相性診断
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: '8px auto 0', maxWidth: 580, fontSize: '0.94rem' }}>
          全99種の標本から2頭を選ぶと、5次元ビッグファイブの共鳴スコアと仲を深める秘訣を紐解きます。
        </p>
      </header>

      <section className="specimen-card compat-selector-bar" aria-label="比較する2つの動物タイプを選択">
        <div className="animal-picker-box">
          <label htmlFor="picker-animal-a" className="picker-label">
            ひとつめの標本（あなた）
          </label>
          <select
            id="picker-animal-a"
            className="botanical-select"
            value={animalA.id}
            onChange={(e) => onChangePair(e.target.value as AnimalId, animalB.id)}
          >
            {groupedByRealm.map(({ realm, items }) => (
              <optgroup key={realm.id} label={`${realm.name}（${items.length}種）`}>
                {items.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.plateNumber.replace('Plate ', '')} {a.name}（{a.epithet}）
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8, alignSelf: 'end', justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onChangePair(animalB.id, animalA.id)}
            aria-label="左右の動物を入れ替える"
            style={{ minInlineSize: 48, padding: '10px 14px' }}
          >
            <ArrowLeftRight size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={handleRandomPair}
            aria-label="99種からランダムな組み合わせを試す"
            style={{ minInlineSize: 48, padding: '10px 14px' }}
          >
            <Shuffle size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="animal-picker-box">
          <label htmlFor="picker-animal-b" className="picker-label">
            ふたつめの標本（お相手）
          </label>
          <select
            id="picker-animal-b"
            className="botanical-select"
            value={animalB.id}
            onChange={(e) => onChangePair(animalA.id, e.target.value as AnimalId)}
          >
            {groupedByRealm.map(({ realm, items }) => (
              <optgroup key={realm.id} label={`${realm.name}（${items.length}種）`}>
                {items.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.plateNumber.replace('Plate ', '')} {a.name}（{a.epithet}）
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </section>

      <section className="specimen-sheet compat-hero" aria-labelledby="compat-pair-title">
        <CornerFiligree />

        <div className="compat-portraits-row">
          <div className="compat-portrait-card">
            <button
              type="button"
              onClick={() => onInspectAnimal(animalA.id)}
              style={{ background: 'none', border: 'none', padding: 0, textAlign: 'center' }}
              aria-label={`${animalA.name}の標本詳細を見る`}
            >
              <img
                src={animalA.imagePath}
                alt={`${animalA.name}の標本イラスト`}
                className="compat-portrait-img"
                width={220}
                height={220}
              />
              <div
                className="font-serif-jp"
                style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 10, color: 'var(--ink-primary)' }}
              >
                {animalA.name}
              </div>
              <div style={{ fontSize: '0.82rem', color: animalA.accentColor, fontWeight: 600 }}>
                <span lang="en">{animalA.plateNumber}</span> · {animalA.epithet}
              </div>
            </button>
          </div>

          <div className="compat-score-medallion" aria-label={`相性スコア ${report.score}%`}>
            <span className="compat-score-number">{report.score}%</span>
            <span className="compat-score-label">{report.rank}</span>
          </div>

          <div className="compat-portrait-card">
            <button
              type="button"
              onClick={() => onInspectAnimal(animalB.id)}
              style={{ background: 'none', border: 'none', padding: 0, textAlign: 'center' }}
              aria-label={`${animalB.name}の標本詳細を見る`}
            >
              <img
                src={animalB.imagePath}
                alt={`${animalB.name}の標本イラスト`}
                className="compat-portrait-img"
                width={220}
                height={220}
              />
              <div
                className="font-serif-jp"
                style={{ fontSize: '1.15rem', fontWeight: 700, marginTop: 10, color: 'var(--ink-primary)' }}
              >
                {animalB.name}
              </div>
              <div style={{ fontSize: '0.82rem', color: animalB.accentColor, fontWeight: 600 }}>
                <span lang="en">{animalB.plateNumber}</span> · {animalB.epithet}
              </div>
            </button>
          </div>
        </div>

        <h2
          id="compat-pair-title"
          className="font-serif-jp"
          style={{ fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', margin: '0 0 14px', color: 'var(--ink-primary)' }}
        >
          「{report.pairTitle}」
        </h2>

        <p
          style={{
            maxWidth: 680,
            margin: '0 auto',
            color: 'var(--ink-secondary)',
            fontSize: '0.96rem',
            lineHeight: 1.9,
          }}
        >
          {report.summary}
        </p>

        <BotanicalDivider />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          <button type="button" className="btn-primary" onClick={() => onOpenShareModal(report)}>
            <ImageDown size={18} aria-hidden="true" />
            <span>ふたりの相性カードを保存</span>
          </button>

          <button type="button" className="btn-gold" onClick={onCopyPairUrl}>
            <Copy size={16} aria-hidden="true" />
            <span>この相性結果URLをコピー</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => onCopyInviteLink(animalA.id)}
          >
            <Link2 size={16} aria-hidden="true" />
            <span>{animalA.name}として友達を招待する</span>
          </button>
        </div>
      </section>

      <div className="dossier-grid">
        <section className="specimen-card dossier-panel" aria-labelledby="chemistry-heading">
          <h2 id="chemistry-heading" className="panel-heading">
            <Sparkles size={19} style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
            <span>ふたりに宿る化学反応</span>
          </h2>
          <ul className="trait-list">
            {report.chemistryPoints.map((pt) => (
              <li key={pt}>
                <span className="trait-bullet" aria-hidden="true">✦</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="specimen-card dossier-panel" aria-labelledby="harmony-tip-heading">
          <h2 id="harmony-tip-heading" className="panel-heading">
            <Sparkles size={19} style={{ color: 'var(--accent-forest)' }} aria-hidden="true" />
            <span>心地よい関係を育む秘訣</span>
          </h2>
          <p className="panel-body">{report.harmonyTip}</p>
        </section>

        <section className="specimen-card dossier-panel is-full" aria-labelledby="synergy-axes-heading">
          <h2 id="synergy-axes-heading" className="panel-heading">
            <span>5つの心理軸から見た響き合い</span>
          </h2>

          <div className="synergy-grid">
            {report.axisSynergies.map((syn) => {
              const isRes = syn.relation === 'resonance';
              return (
                <article key={syn.axis} className="synergy-item">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginBottom: 8,
                    }}
                  >
                    <strong style={{ fontSize: '0.9rem', color: 'var(--ink-primary)' }}>
                      {syn.axisTitle}（<span lang="en">{syn.scoreA}% × {syn.scoreB}%</span>）
                    </strong>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 999,
                        background: isRes ? 'var(--accent-forest-soft)' : '#F8EFE0',
                        color: isRes ? 'var(--accent-forest)' : '#8E6728',
                      }}
                    >
                      {isRes ? '共鳴タイプ' : '補完タイプ'}
                    </span>
                  </div>
                  <div
                    className="font-serif-jp"
                    style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4, color: 'var(--ink-primary)' }}
                  >
                    {syn.headline}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.7 }}>
                    {syn.detail}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
