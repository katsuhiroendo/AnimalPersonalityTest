import React, { useMemo } from 'react';
import { REALMS } from '../data/animals';
import { AXIS_METADATA, AXIS_ORDER } from '../data/questions';
import { getTopCompatibleAnimals } from '../engine/compatibility';
import { animalPercentileVector } from '../engine/scoring';
import { qr } from '../lib/qr';
import type { AnimalId, Certainty, DiagnosisResult } from '../types/personality';

const CERTAINTY_LABEL: Record<Certainty, string> = {
  clear: 'はっきり',
  leaning: 'おおむね',
  close: '僅差',
};
import { BigFiveRadarChart, useReveal } from './BotanicalOrnaments';

interface ResultViewProps {
  result: DiagnosisResult;
  isFromQuiz: boolean;
  shareUrl: string;
  onOpenShareModal: () => void;
  onCopyInviteLink: (animalId: AnimalId) => void;
  onCopyUrl: (url: string) => void;
  onOpenCompatibilityWith: (partnerId: AnimalId) => void;
  onSelectSpecimen: (animalId: AnimalId) => void;
  onOpenEncyclopedia: () => void;
  onRetakeQuiz: () => void;
}

const Label: React.FC<{ no: string; title: string; id: string }> = ({ no, title, id }) => (
  <div className="r-label">
    <b>{no}</b>
    <h2 id={id}>{title}</h2>
  </div>
);

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  isFromQuiz,
  shareUrl,
  onOpenShareModal,
  onCopyInviteLink,
  onCopyUrl,
  onOpenCompatibilityWith,
  onSelectSpecimen,
  onOpenEncyclopedia,
  onRetakeQuiz,
}) => {
  const { animal, axes, vector, matchPercent, closeMatches, nickname, certainty } = result;
  const realm = REALMS[animal.realm];
  const topCompanions = useMemo(() => getTopCompatibleAnimals(animal, 3), [animal]);
  const ref = useReveal<HTMLDivElement>([animal.id, isFromQuiz]);
  const [qrSvg] = useQrSvg(shareUrl);

  const eyebrow = nickname
    ? `${nickname}さんの標本`
    : isFromQuiz
      ? 'あなたの標本'
      : '図鑑の標本';

  return (
    <section className="screen">
      <div className="result" ref={ref}>
        <header className="r-hero">
          <figure className="plate">
            <img
              src={animal.imagePath}
              alt={`${animal.name}（${animal.epithet}）の水彩画`}
              width={400}
              height={400}
              fetchPriority="high"
            />
          </figure>
          <p className="r-eyebrow">
            {eyebrow}・{animal.plateNumber.replace('Plate No. ', 'No.')}
          </p>
          <h1 className="r-name">{animal.name}</h1>
          <p className="r-en" lang="en">
            {animal.englishName} — {animal.latinName}
          </p>
          <p className="r-catch">「{animal.epithet}」</p>
          <div className="r-badges">
            {isFromQuiz && (
              <span className="badge">
                共鳴度 <b>{matchPercent}%</b>
              </span>
            )}
            {isFromQuiz && certainty && (
              <span className="badge" title="第2候補とのちがいの大きさ">
                確かさ <b>{CERTAINTY_LABEL[certainty]}</b>
              </span>
            )}
            <span className="badge">{realm.name}</span>
            <span className="badge">草花：{animal.botanicalPair}</span>
          </div>
        </header>

        <article className="r-card reveal" aria-labelledby="sec-essence">
          <Label no="01" title="この標本の本質" id="sec-essence" />
          <p className="r-text">{animal.catchphrase}</p>
          <p className="r-text">{animal.summary}</p>
          <ul className="strengths">
            {animal.keywords.map((kw) => (
              <li key={kw}>{kw}</li>
            ))}
          </ul>
          <dl className="kv">
            <dt>心の棲み処</dt>
            <dd>{animal.habitat}</dd>
            <dt>ひそかな魅力</dt>
            <dd>{animal.secretCharm}</dd>
          </dl>
        </article>

        <article className="r-card reveal" aria-labelledby="sec-axes">
          <Label no="02" title="五つの気質" id="sec-axes" />
          <div className="two-col">
            <div>
              <BigFiveRadarChart vector={vector} compareVector={isFromQuiz ? animalPercentileVector(animal) : undefined} />
              {isFromQuiz && (
                <p className="disclaimer" style={{ margin: '4px 0 0' }}>
                  点線は「{animal.name}」の気質。かたちが近いほど響き合います。
                </p>
              )}
            </div>
            <div className="gauges">
              {AXIS_ORDER.map((axisId) => {
                const meta = AXIS_METADATA[axisId];
                const s = axes[axisId];
                return (
                  <div key={axisId} className="gauge">
                    <span>{meta.shortName}</span>
                    <span className="bar" aria-hidden="true">
                      <i style={{ width: `${s.score}%` }} />
                    </span>
                    <b aria-label={`${meta.shortName} ${s.score}`}>{s.score}</b>
                    <span className="ends">
                      <span className={!s.isHigh ? 'on' : ''}>{meta.lowPoetic}</span>
                      <span className={s.isHigh ? 'on' : ''}>{meta.highPoetic}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <p className="disclaimer" style={{ margin: '10px 0 0', textAlign: 'left' }}>
            数字は100人の中でのあなたの位置（50がちょうど真ん中）です。
          </p>
          <p className="r-advice">
            {AXIS_ORDER.filter((a) => Math.abs(axes[a].score - 50) >= 15)
              .map((a) => `${AXIS_METADATA[a].shortName}は「${axes[a].dominantLabel}」`)
              .join('、') || '5つの気質がほどよく釣り合った、しなやかなバランス'}
            {AXIS_ORDER.some((a) => Math.abs(axes[a].score - 50) >= 15) ? 'の傾向がはっきり表れています。' : 'です。'}
          </p>
        </article>

        {isFromQuiz && (
          <article className="r-card reveal" aria-labelledby="sec-kin">
            <Label no="03" title="あなたに近い標本" id="sec-kin" />
            <p className="r-text">
              {certainty === 'close'
                ? '第2候補との差はごくわずかでした。こちらの動物たちも、あなたらしさをよく映しています。'
                : '気質のかたちが次に近かった動物たちです。'}
            </p>
            <div className="kin">
              {closeMatches.map((m, i) => (
                <button key={m.animal.id} type="button" className="kin-item" onClick={() => onSelectSpecimen(m.animal.id)}>
                  <img src={m.animal.imagePath} alt="" width={60} height={60} loading="lazy" />
                  <span>
                    <small>
                      第{i + 2}候補・共鳴度 {m.matchPercent}%
                    </small>
                    <b>{m.animal.name}</b>
                    <span>{m.animal.epithet}</span>
                  </span>
                </button>
              ))}
            </div>
          </article>
        )}

        <article className="r-card reveal" aria-labelledby="sec-strengths">
          <Label no={isFromQuiz ? '04' : '03'} title="強みと、そっと気をつけたいこと" id="sec-strengths" />
          <ul className="notes">
            {animal.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h3 className="r-sub">気をつけたいこと</h3>
          <ul className="notes soft">
            {animal.blindSpots.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </article>

        <article className="r-card reveal" aria-labelledby="sec-life">
          <Label no={isFromQuiz ? '05' : '04'} title="恋と、仕事のかたち" id="sec-life" />
          <h3 className="r-sub" style={{ marginTop: 0 }}>
            恋・人間関係
          </h3>
          <p className="r-text">{animal.loveStyle}</p>
          <h3 className="r-sub">仕事・創作</h3>
          <p className="r-text">{animal.workStyle}</p>
        </article>

        <article className="r-card reveal" aria-labelledby="sec-pair">
          <Label no={isFromQuiz ? '06' : '05'} title="響き合う仲間" id="sec-pair" />
          <p className="r-text">99種の中で、とくに相性のよい動物です。選ぶと相性の詳細がひらきます。</p>
          <div className="kin" style={{ '--cols': 3 } as React.CSSProperties}>
            {topCompanions.map(({ animal: partner, score, rank }) => (
              <button key={partner.id} type="button" className="kin-item" onClick={() => onOpenCompatibilityWith(partner.id)}>
                <img src={partner.imagePath} alt="" width={60} height={60} loading="lazy" />
                <span>
                  <small>
                    相性 {score}%・{rank}
                  </small>
                  <b>{partner.name}</b>
                </span>
              </button>
            ))}
          </div>
        </article>

        <article className="r-card reveal" aria-labelledby="sec-save">
          <Label no={isFromQuiz ? '07' : '06'} title="結果を残す・分かち合う" id="sec-save" />
          <div className="share">
            {qrSvg && <div className="share-qr" dangerouslySetInnerHTML={{ __html: qrSvg }} />}
            <div>
              <p>QRコードやURLから、いつでもこの結果をひらけます。</p>
              <div className="share-url">
                <label htmlFor="result-url" className="visually-hidden">
                  結果のURL
                </label>
                <input id="result-url" readOnly value={shareUrl} onFocus={(e) => e.currentTarget.select()} />
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onCopyUrl(shareUrl)}>
                  コピー
                </button>
              </div>
              <div className="share-btns">
                <button type="button" className="btn btn-primary btn-sm" onClick={onOpenShareModal}>
                  標本カードを保存
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onCopyInviteLink(animal.id)}>
                  友だちを相性診断に招待
                </button>
              </div>
            </div>
          </div>
        </article>

        <div className="r-actions">
          <button type="button" className="btn btn-primary" onClick={onRetakeQuiz}>
            {isFromQuiz ? 'もう一度診断する' : '自分の標本を診断する'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onOpenEncyclopedia}>
            99種の図鑑へ
          </button>
        </div>
        <p className="disclaimer">ビッグファイブ（5因子性格モデル）をもとにしたエンターテインメントです。</p>
      </div>
    </section>
  );
};

function useQrSvg(text: string): [string | null] {
  return [
    useMemo(() => {
      try {
        return qr.toSVG(qr.encode(text), { dark: '#3B302C' });
      } catch {
        return null;
      }
    }, [text]),
  ];
}
