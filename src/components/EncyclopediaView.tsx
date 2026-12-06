import React, { useState } from 'react';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { ANIMALS, HOUSE_ORDER, HOUSES } from '../data/animals';
import type { AnimalId, HouseId } from '../types/personality';

interface EncyclopediaViewProps {
  onSelectAnimal: (animalId: AnimalId) => void;
  onCompareAnimal: (animalId: AnimalId) => void;
}

export const EncyclopediaView: React.FC<EncyclopediaViewProps> = ({
  onSelectAnimal,
  onCompareAnimal,
}) => {
  const [selectedHouse, setSelectedHouse] = useState<HouseId | 'all'>('all');

  const filtered =
    selectedHouse === 'all' ? ANIMALS : ANIMALS.filter((a) => a.house === selectedHouse);

  return (
    <div>
      <header style={{ textAlign: 'center', marginBottom: 16 }}>
        <p className="cover-kicker" lang="en">
          Complete Specimen Archive · Plate 01 — 16
        </p>
        <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3.6vw, 2.25rem)' }}>
          森の標本図鑑（全16種）
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: '8px auto 0', maxWidth: 560, fontSize: '0.94rem' }}>
          4つの群れに分類された16の動物標本を鑑賞できます。各カードから詳しい気質レポートや相性診断へ進めます。
        </p>
      </header>

      <div className="house-filter-bar" role="group" aria-label="群れで絞り込み">
        <button
          type="button"
          className={`nav-pill ${selectedHouse === 'all' ? 'is-active' : ''}`}
          aria-pressed={selectedHouse === 'all'}
          onClick={() => setSelectedHouse('all')}
        >
          すべて（16）
        </button>
        {HOUSE_ORDER.map((houseId) => {
          const house = HOUSES[houseId];
          const active = selectedHouse === houseId;
          return (
            <button
              key={houseId}
              type="button"
              className={`nav-pill ${active ? 'is-active' : ''}`}
              aria-pressed={active}
              onClick={() => setSelectedHouse(houseId)}
            >
              {house.name}（4）
            </button>
          );
        })}
      </div>

      {selectedHouse !== 'all' && (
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
          <strong style={{ color: HOUSES[selectedHouse].accent }}>
            {HOUSES[selectedHouse].name}
          </strong>
          ：{HOUSES[selectedHouse].tagline}
        </p>
      )}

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
              aria-label={`${animal.name}（${animal.code}）の標本詳細を開く`}
            >
              <img
                src={animal.imagePath}
                alt={`${animal.name}（${animal.epithet}）の水彩標本イラスト`}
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
                {animal.plateNumber} · {animal.code}
              </div>
              <h2
                className="font-serif-jp"
                style={{
                  fontSize: '1.12rem',
                  fontWeight: 700,
                  margin: '3px 0 2px',
                  color: 'var(--ink-primary)',
                }}
              >
                {animal.name}
              </h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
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
    </div>
  );
};
