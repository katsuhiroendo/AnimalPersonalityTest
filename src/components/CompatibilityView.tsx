import React, { useMemo } from 'react';
import { ArrowLeftRight, Shuffle } from 'lucide-react';
import { ANIMAL_BY_ID, ANIMALS, REALM_ORDER, REALMS } from '../data/animals';
import { calculateCompatibility } from '../engine/compatibility';
import type { AnimalId, CompatibilityReport } from '../types/personality';
import { useReveal } from './BotanicalOrnaments';

interface CompatibilityViewProps {
  animalAId: AnimalId;
  animalBId: AnimalId;
  onChangePair: (a: AnimalId, b: AnimalId) => void;
  onOpenShareModal: (report: CompatibilityReport) => void;
  onCopyPairUrl: () => void;
  onCopyInviteLink: (animalId: AnimalId) => void;
  onInspectAnimal: (animalId: AnimalId) => void;
}

const AnimalSelect: React.FC<{ id: string; label: string; value: AnimalId; onChange: (id: AnimalId) => void }> = ({
  id,
  label,
  value,
  onChange,
}) => (
  <div className="pick">
    <label htmlFor={id}>{label}</label>
    <select id={id} className="select" value={value} onChange={(e) => onChange(e.target.value)}>
      {REALM_ORDER.map((realmId) => (
        <optgroup key={realmId} label={REALMS[realmId].name}>
          {ANIMALS.filter((a) => a.realm === realmId).map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}（{a.epithet}）
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  </div>
);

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
  const ref = useReveal<HTMLDivElement>([animalA.id, animalB.id]);

  const randomPair = () => {
    const a = Math.floor(Math.random() * ANIMALS.length);
    let b = Math.floor(Math.random() * ANIMALS.length);
    if (b === a) b = (a + 1) % ANIMALS.length;
    onChangePair(ANIMALS[a].id, ANIMALS[b].id);
  };

  return (
    <section className="screen">
      <div className="result" ref={ref}>
        <div className="question" style={{ paddingTop: 0 }}>
          <p className="scene-layer">9,801通りの組み合わせ</p>
          <h1 className="scene-title">ふたりの相性</h1>
          <p className="story">ふたつの標本を選ぶと、5つの気質から響き合い方を読み解きます。</p>
        </div>

        <div className="pair-pick">
          <AnimalSelect id="pick-a" label="ひとりめ（あなた）" value={animalA.id} onChange={(id) => onChangePair(id, animalB.id)} />
          <div className="pick-tools">
            <button type="button" className="icon-btn" onClick={() => onChangePair(animalB.id, animalA.id)} aria-label="左右を入れ替える">
              <ArrowLeftRight size={17} aria-hidden="true" />
            </button>
            <button type="button" className="icon-btn" onClick={randomPair} aria-label="ランダムな組み合わせ">
              <Shuffle size={16} aria-hidden="true" />
            </button>
          </div>
          <AnimalSelect id="pick-b" label="ふたりめ（お相手）" value={animalB.id} onChange={(id) => onChangePair(animalA.id, id)} />
        </div>

        <article className="r-card" aria-labelledby="pair-title">
          <div className="pair">
            <button type="button" className="pair-animal" onClick={() => onInspectAnimal(animalA.id)} aria-label={`${animalA.name}の詳細`}>
              <img src={animalA.imagePath} alt="" width={190} height={190} />
              <b>{animalA.name}</b>
              <small>{animalA.epithet}</small>
            </button>
            <div className="compat" aria-label={`相性 ${report.score}%、${report.rank}`}>
              <small>相性</small>
              <b>{report.score}%</b>
              <span>{report.rank}</span>
            </div>
            <button type="button" className="pair-animal" onClick={() => onInspectAnimal(animalB.id)} aria-label={`${animalB.name}の詳細`}>
              <img src={animalB.imagePath} alt="" width={190} height={190} />
              <b>{animalB.name}</b>
              <small>{animalB.epithet}</small>
            </button>
          </div>
          <h2 id="pair-title" className="pair-title">
            「{report.pairTitle}」
          </h2>
          <p className="r-text" style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto' }}>
            {report.summary}
          </p>
          <div className="r-actions" style={{ margin: '22px 0 0' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpenShareModal(report)}>
              相性カードを保存
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onCopyPairUrl}>
              この相性のURLをコピー
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onCopyInviteLink(animalA.id)}>
              {animalA.name}として招待
            </button>
          </div>
        </article>

        <article className="r-card reveal" aria-labelledby="sec-chem">
          <div className="r-label">
            <b>01</b>
            <h2 id="sec-chem">ふたりに宿る化学反応</h2>
          </div>
          <ul className="conds">
            {report.chemistryPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <p className="r-advice">{report.harmonyTip}</p>
        </article>

        <article className="r-card reveal" aria-labelledby="sec-syn">
          <div className="r-label">
            <b>02</b>
            <h2 id="sec-syn">5つの気質から見た響き合い</h2>
          </div>
          <div className="syn">
            {report.axisSynergies.map((syn) => {
              const res = syn.relation === 'resonance';
              return (
                <div key={syn.axis} className="syn-item">
                  <div className="syn-head">
                    <b>{syn.axisTitle}</b>
                    <span className={`tag ${res ? 'res' : 'comp'}`}>{res ? '共鳴' : '補い合い'}</span>
                  </div>
                  <div className="syn-bars" aria-label={`${animalA.name} ${syn.scoreA}、${animalB.name} ${syn.scoreB}`}>
                    <div>
                      {animalA.name} {syn.scoreA}
                      <div className="bar">
                        <i style={{ width: `${syn.scoreA}%`, background: '#C98B8B' }} />
                      </div>
                    </div>
                    <div>
                      {animalB.name} {syn.scoreB}
                      <div className="bar">
                        <i style={{ width: `${syn.scoreB}%`, background: '#9BAF9A' }} />
                      </div>
                    </div>
                  </div>
                  <strong>{syn.headline}</strong>
                  <p>{syn.detail}</p>
                </div>
              );
            })}
          </div>
        </article>
        <p className="disclaimer">5つの気質の近さと補い合いから計算したエンターテインメントです。</p>
      </div>
    </section>
  );
};
