import React, { useMemo, useState } from 'react';
import { ANIMALS, REALM_ORDER, REALMS } from '../data/animals';
import type { AnimalId, RealmId } from '../types/personality';

interface EncyclopediaViewProps {
  onSelectAnimal: (animalId: AnimalId) => void;
  onCompareAnimal: (animalId: AnimalId) => void;
}

export const EncyclopediaView: React.FC<EncyclopediaViewProps> = ({ onSelectAnimal, onCompareAnimal }) => {
  const [realm, setRealm] = useState<RealmId | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANIMALS.filter((a) => {
      if (realm !== 'all' && a.realm !== realm) return false;
      if (!q) return true;
      return [a.name, a.englishName, a.latinName, a.epithet, a.botanicalPair, ...a.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [realm, query]);

  return (
    <section className="screen">
      <div className="question" style={{ paddingTop: 0 }}>
        <p className="scene-layer">6つの生息域・全99種</p>
        <h1 className="scene-title">森の標本図鑑</h1>
        <p className="story">気になる動物を選ぶと、その標本の性格や相性をのぞけます。</p>
      </div>

      <div className="atlas-tools">
        <label htmlFor="atlas-q" className="visually-hidden">
          動物を探す
        </label>
        <input
          id="atlas-q"
          type="search"
          className="text-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="名前・草花・特徴でさがす"
        />
        <div className="seg-row" role="group" aria-label="生息域でしぼりこむ">
          <button type="button" aria-pressed={realm === 'all'} onClick={() => setRealm('all')}>
            すべて
          </button>
          {REALM_ORDER.map((id) => (
            <button key={id} type="button" aria-pressed={realm === id} onClick={() => setRealm(id)}>
              {REALMS[id].name}
            </button>
          ))}
        </div>
      </div>

      {realm !== 'all' && <p className="realm-note">{REALMS[realm].tagline}</p>}
      <p className="count-note" aria-live="polite">
        {filtered.length} / {ANIMALS.length} 種
      </p>

      {filtered.length === 0 ? (
        <p className="empty-note">見つかりませんでした。ことばを変えてさがしてみてください。</p>
      ) : (
        <div className="gallery">
          {filtered.map((a) => (
            <figure key={a.id} className="specimen">
              <button type="button" className="specimen-open" onClick={() => onSelectAnimal(a.id)}>
                <img src={a.imagePath} alt="" width={240} height={240} loading="lazy" />
                <small>{a.plateNumber.replace('Plate No. ', 'No.')}</small>
                <b>{a.name}</b>
                <span>{a.epithet}</span>
              </button>
              <div className="specimen-acts">
                <button type="button" onClick={() => onSelectAnimal(a.id)} aria-label={`${a.name}の性格をみる`}>
                  性格
                </button>
                <button type="button" onClick={() => onCompareAnimal(a.id)} aria-label={`${a.name}との相性をみる`}>
                  相性
                </button>
              </div>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
};
