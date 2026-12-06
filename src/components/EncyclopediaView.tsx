import React, { useMemo, useState } from 'react';
import { HeartHandshake, Search, Sparkles } from 'lucide-react';
import { ANIMALS, REALM_ORDER, REALMS } from '../data/animals';
import type { AnimalId, RealmId } from '../types/personality';

interface EncyclopediaViewProps {
  onSelectAnimal: (animalId: AnimalId) => void;
  onCompareAnimal: (animalId: AnimalId) => void;
}

export const EncyclopediaView: React.FC<EncyclopediaViewProps> = ({
  onSelectAnimal,
  onCompareAnimal,
}) => {
  const [selectedRealm, setSelectedRealm] = useState<RealmId | 'all'>('all');
  const [onlyPainted, setOnlyPainted] = useState(false);
  const [query, setQuery] = useState('');

  const paintedCount = useMemo(
    () => ANIMALS.filter((a) => a.artKind !== 'botanical-monograph').length,
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ANIMALS.filter((animal) => {
      if (selectedRealm !== 'all' && animal.realm !== selectedRealm) return false;
      if (onlyPainted && animal.artKind === 'botanical-monograph') return false;
      if (!q) return true;
      const haystack = [
        animal.name,
        animal.englishName,
        animal.latinName,
        animal.epithet,
        animal.botanicalPair,
        animal.plateNumber,
        ...animal.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedRealm, onlyPainted, query]);

  return (
    <div>
      <header style={{ textAlign: 'center', marginBottom: 18 }}>
        <p className="cover-kicker" lang="en">
          Complete Specimen Archive · Plate 01 — 99
        </p>
        <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.25rem)' }}>
          森の標本図鑑（全99種）
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: '8px auto 0', maxWidth: 620, fontSize: '0.94rem' }}>
          6つの生息域に収められた全99種の動物標本を探索できます。動物名・草花・キーワードで絞り込みも可能です。
        </p>
      </header>

      <div className="atlas-search-row">
        <div className="atlas-search-box">
          <Search size={17} aria-hidden="true" className="atlas-search-icon" />
          <label htmlFor="atlas-search-input" className="visually-hidden">
            99種の動物標本を検索
          </label>
          <input
            id="atlas-search-input"
            type="search"
            className="atlas-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="動物名・英名・草花・特徴で検索（例：フクロウ、パンダ、桜）"
          />
        </div>

        <button
          type="button"
          className={`nav-pill ${onlyPainted ? 'is-active' : ''}`}
          aria-pressed={onlyPainted}
          onClick={() => setOnlyPainted((v) => !v)}
          style={{ border: '1px solid var(--border-gold)', whiteSpace: 'nowrap' }}
        >
          <Sparkles size={15} aria-hidden="true" />
          <span>細密イラスト収録（{paintedCount}）</span>
        </button>
      </div>

      <div className="house-filter-bar" role="group" aria-label="生息域で絞り込み">
        <button
          type="button"
          className={`nav-pill ${selectedRealm === 'all' ? 'is-active' : ''}`}
          aria-pressed={selectedRealm === 'all'}
          onClick={() => setSelectedRealm('all')}
        >
          すべて（99）
        </button>
        {REALM_ORDER.map((realmId) => {
          const realm = REALMS[realmId];
          const count = ANIMALS.filter((a) => a.realm === realmId).length;
          const active = selectedRealm === realmId;
          return (
            <button
              key={realmId}
              type="button"
              className={`nav-pill ${active ? 'is-active' : ''}`}
              aria-pressed={active}
              onClick={() => setSelectedRealm(realmId)}
            >
              {realm.name}（{count}）
            </button>
          );
        })}
      </div>

      {selectedRealm !== 'all' && (
        <p
          style={{
            margin: '0 0 18px',
            padding: '10px 16px',
            borderRadius: 12,
            background: 'var(--bg-card)',
            border: '1px solid var(--border-gold)',
            fontSize: '0.88rem',
            color: 'var(--ink-secondary)',
          }}
        >
          <strong style={{ color: REALMS[selectedRealm].accent }}>
            {REALMS[selectedRealm].name}
          </strong>
          ：{REALMS[selectedRealm].tagline}
        </p>
      )}

      <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginBottom: 14 }}>
        表示中：{filtered.length} / {ANIMALS.length} 種
      </div>

      {filtered.length === 0 ? (
        <div
          className="specimen-card"
          style={{ padding: '44px 20px', textAlign: 'center', color: 'var(--ink-secondary)' }}
        >
          該当する標本が見つかりませんでした。検索語やフィルタを変えてお試しください。
        </div>
      ) : (
        <div className="encyclopedia-grid">
          {filtered.map((animal) => (
            <article key={animal.id} className="encyclopedia-card">
              <button
                type="button"
                onClick={() => onSelectAnimal(animal.id)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: '14px 14px 10px',
                  textAlign: 'center',
                  width: '100%',
                }}
                aria-label={`${animal.name}（${animal.plateNumber}）の標本詳細を開く`}
              >
                <img
                  src={animal.imagePath}
                  alt={`${animal.name}（${animal.epithet}）の標本イラスト`}
                  loading="lazy"
                  width={240}
                  height={240}
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    objectFit: 'cover',
                    borderRadius: 12,
                    background: '#fffdf8',
                    marginBottom: 10,
                  }}
                />
                <div
                  className="font-serif-en"
                  lang="en"
                  style={{ fontSize: '0.8rem', fontWeight: 700, color: animal.accentColor }}
                >
                  {animal.plateNumber} · {REALMS[animal.realm].name}
                </div>
                <h2
                  className="font-serif-jp"
                  style={{
                    fontSize: '1.08rem',
                    fontWeight: 700,
                    margin: '3px 0 2px',
                    color: 'var(--ink-primary)',
                  }}
                >
                  {animal.name}
                </h2>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  {animal.epithet}
                </div>
              </button>

              <div
                style={{
                  marginTop: 'auto',
                  padding: '10px 12px 12px',
                  borderTop: '1px solid var(--border-hairline)',
                  display: 'flex',
                  gap: 6,
                }}
              >
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ flex: 1, fontSize: '0.8rem', minBlockSize: 36, padding: '6px 8px' }}
                  onClick={() => onSelectAnimal(animal.id)}
                >
                  <Sparkles size={13} aria-hidden="true" />
                  <span>詳細</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ flex: 1, fontSize: '0.8rem', minBlockSize: 36, padding: '6px 8px' }}
                  onClick={() => onCompareAnimal(animal.id)}
                >
                  <HeartHandshake size={13} aria-hidden="true" />
                  <span>相性</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
