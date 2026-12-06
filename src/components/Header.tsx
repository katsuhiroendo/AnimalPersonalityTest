import React from 'react';
import { BookOpen, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import type { AppView } from '../types/personality';

interface HeaderProps {
  currentView: AppView;
  hasResult: boolean;
  onNavigate: (view: AppView) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, hasResult, onNavigate }) => {
  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        メインコンテンツへスキップ
      </a>
      <div className="site-header-inner">
        <button
          type="button"
          className="brand-button"
          onClick={() => onNavigate('landing')}
          aria-label="森の標本室 ANIMA FLORA トップページへ戻る"
        >
          <span className="brand-mark" aria-hidden="true">
            <Compass size={18} strokeWidth={1.8} />
          </span>
          <span>
            <span className="brand-text-en" lang="en">
              ANIMA FLORA
            </span>
            <span className="brand-text-jp">森の標本室</span>
          </span>
        </button>

        <nav className="header-nav" aria-label="メイン">
          <button
            type="button"
            className={`nav-pill ${currentView === 'quiz' || currentView === 'analyzing' ? 'is-active' : ''}`}
            onClick={() => onNavigate('quiz')}
          >
            <Sparkles size={16} aria-hidden="true" />
            <span>診断</span>
            <span className="nav-label-full">をうける</span>
          </button>

          {hasResult && (
            <button
              type="button"
              className={`nav-pill ${currentView === 'result' ? 'is-active' : ''}`}
              onClick={() => onNavigate('result')}
            >
              <span>結果</span>
            </button>
          )}

          <button
            type="button"
            className={`nav-pill ${currentView === 'compatibility' ? 'is-active' : ''}`}
            onClick={() => onNavigate('compatibility')}
          >
            <HeartHandshake size={16} aria-hidden="true" />
            <span>相性</span>
            <span className="nav-label-full">診断</span>
          </button>

          <button
            type="button"
            className={`nav-pill ${currentView === 'encyclopedia' ? 'is-active' : ''}`}
            onClick={() => onNavigate('encyclopedia')}
          >
            <BookOpen size={16} aria-hidden="true" />
            <span>図鑑</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
