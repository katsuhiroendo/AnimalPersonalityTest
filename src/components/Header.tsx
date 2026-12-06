import React from 'react';
import type { AppView } from '../types/personality';

interface HeaderProps {
  currentView: AppView;
  hasResult: boolean;
  /** 0..4 chapter index while answering, otherwise null */
  chapterIndex: number | null;
  chapterCount: number;
  onNavigate: (view: AppView) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  hasResult,
  chapterIndex,
  chapterCount,
  onNavigate,
}) => {
  const current = (view: AppView) => (currentView === view ? 'page' : undefined);
  return (
    <header className="topbar">
      <a href="#main-content" className="skip-link visually-hidden">
        メインコンテンツへスキップ
      </a>
      <button
        type="button"
        className="logo"
        onClick={() => onNavigate('landing')}
        aria-label="はじめに戻る"
      >
        森の標本室
      </button>

      <div className={`progress ${chapterIndex !== null ? 'show' : ''}`} aria-hidden="true">
        {Array.from({ length: chapterCount }, (_, i) => (
          <i
            key={i}
            className={
              chapterIndex === null ? '' : i < chapterIndex ? 'done' : i === chapterIndex ? 'now' : ''
            }
          />
        ))}
      </div>

      <nav className="top-tools" aria-label="メイン">
        {hasResult && (
          <button
            type="button"
            className="pill-toggle"
            aria-current={current('result')}
            onClick={() => onNavigate('result')}
          >
            結果
          </button>
        )}
        <button
          type="button"
          className="pill-toggle"
          aria-current={current('compatibility')}
          onClick={() => onNavigate('compatibility')}
        >
          相性
        </button>
        <button
          type="button"
          className="pill-toggle"
          aria-current={current('encyclopedia')}
          onClick={() => onNavigate('encyclopedia')}
        >
          図鑑
        </button>
      </nav>
    </header>
  );
};
