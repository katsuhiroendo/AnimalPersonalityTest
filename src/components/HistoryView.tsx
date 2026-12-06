import React from 'react';
import { ANIMAL_BY_ID } from '../data/animals';
import { formatHistoryDate, type HistoryEntry } from '../engine/history';

interface HistoryViewProps {
  entries: HistoryEntry[];
  onOpen: (entry: HistoryEntry) => void;
  onDelete: (key: string) => void;
  onBack: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ entries, onOpen, onDelete, onBack }) => (
  <section className="screen" aria-labelledby="history-title">
    <div className="question">
      <p className="scene-layer">この端末に保存された結果</p>
      <h1 id="history-title" className="scene-title">
        これまでの診断結果
      </h1>
      <p className="story">
        ひらきたい結果を選んでください。
        <br />
        結果はこの端末の中だけに保存されます。
      </p>

      {entries.length === 0 ? (
        <p className="empty-note">まだ保存された結果はありません。</p>
      ) : (
        <ul className="h-list">
          {entries.map((entry, i) => {
            const animal = ANIMAL_BY_ID[entry.animalId];
            return (
              <li key={entry.key} className="h-item" style={{ animationDelay: `${Math.min(i, 8) * 0.05}s` }}>
                <button type="button" className="h-open" onClick={() => onOpen(entry)}>
                  <img src={animal.imagePath} alt="" width={52} height={52} loading="lazy" />
                  <span className="h-text">
                    <small>
                      {formatHistoryDate(entry.at)}
                      {entry.nickname ? `　${entry.nickname}さん` : ''}
                    </small>
                    <b>{animal.name}</b>
                    <span>
                      {animal.epithet}・共鳴度 {entry.matchPercent}%
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  className="h-del"
                  onClick={() => onDelete(entry.key)}
                  aria-label={`${formatHistoryDate(entry.at)}の${animal.name}の結果を削除`}
                >
                  削除
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button type="button" className="btn btn-ghost" onClick={onBack}>
        トップへもどる
      </button>
    </div>
  </section>
);
