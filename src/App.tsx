import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnalyzingView } from './components/AnalyzingView';
import { CompatibilityView } from './components/CompatibilityView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { Header } from './components/Header';
import { LandingView } from './components/LandingView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { ShareCardModal } from './components/ShareCardModal';
import { ANIMAL_BY_ID, isValidAnimalId } from './data/animals';
import { QUESTIONS } from './data/questions';
import { getTopCompatibleAnimals } from './engine/compatibility';
import {
  buildResultFromAnimalId,
  decodeVectorParam,
  encodeVectorParam,
  evaluateAnswers,
} from './engine/scoring';
import type {
  AnimalId,
  AnswerMap,
  AnswerValue,
  AppView,
  CompatibilityReport,
  DiagnosisResult,
} from './types/personality';

const STORAGE_ANSWERS_KEY = 'anima-flora:quiz-answers:v2';
const STORAGE_RESULT_KEY = 'anima-flora:last-result:v2';
const TOTAL_QUESTIONS = QUESTIONS.length;

interface InitialRouteState {
  view: AppView;
  result: DiagnosisResult | null;
  isFromQuiz: boolean;
  compatA: AnimalId;
  compatB: AnimalId;
  invitedBy: AnimalId | null;
}

function defaultPartnerFor(animalId: AnimalId): AnimalId {
  const top = getTopCompatibleAnimals(ANIMAL_BY_ID[animalId], 1);
  return top[0]?.animal.id ?? 'otter';
}

function readInitialRoute(): InitialRouteState {
  const params = new URLSearchParams(window.location.search);
  const viewParam = params.get('view');
  const animalParam = params.get('animal');
  const vectorParam = params.get('v');
  const partnerParam = params.get('partner');
  const compatAParam = params.get('a');
  const compatBParam = params.get('b');

  let savedResult: DiagnosisResult | null = null;
  try {
    const raw = window.localStorage.getItem(STORAGE_RESULT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { animalId?: string; vector?: string };
      if (parsed.animalId && isValidAnimalId(parsed.animalId)) {
        savedResult = buildResultFromAnimalId(
          parsed.animalId,
          decodeVectorParam(parsed.vector ?? null),
        );
      }
    }
  } catch {
    savedResult = null;
  }

  const invitedBy = isValidAnimalId(partnerParam) ? partnerParam : null;

  if (viewParam === 'result' && isValidAnimalId(animalParam)) {
    const vec = decodeVectorParam(vectorParam);
    const res = buildResultFromAnimalId(animalParam, vec);
    return {
      view: 'result',
      result: res,
      isFromQuiz: Boolean(vec),
      compatA: res.animal.id,
      compatB: defaultPartnerFor(res.animal.id),
      invitedBy,
    };
  }

  if (viewParam === 'compatibility') {
    const a = isValidAnimalId(compatAParam)
      ? compatAParam
      : savedResult?.animal.id ?? 'white-owl';
    const b = isValidAnimalId(compatBParam)
      ? compatBParam
      : invitedBy ?? defaultPartnerFor(a);
    return {
      view: 'compatibility',
      result: savedResult,
      isFromQuiz: Boolean(savedResult),
      compatA: a,
      compatB: b,
      invitedBy,
    };
  }

  if (viewParam === 'encyclopedia') {
    const base = savedResult?.animal.id ?? 'white-owl';
    return {
      view: 'encyclopedia',
      result: savedResult,
      isFromQuiz: Boolean(savedResult),
      compatA: base,
      compatB: defaultPartnerFor(base),
      invitedBy,
    };
  }

  const base = savedResult?.animal.id ?? 'white-owl';
  return {
    view: 'landing',
    result: savedResult,
    isFromQuiz: Boolean(savedResult),
    compatA: base,
    compatB: invitedBy ?? defaultPartnerFor(base),
    invitedBy,
  };
}

function loadSavedAnswers(): AnswerMap {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_ANSWERS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as AnswerMap;
  } catch {
    return {};
  }
}

export const App: React.FC = () => {
  const initial = useMemo(() => readInitialRoute(), []);
  const [view, setView] = useState<AppView>(initial.view);
  const [answers, setAnswers] = useState<AnswerMap>(() => loadSavedAnswers());
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [result, setResult] = useState<DiagnosisResult | null>(initial.result);
  const [isFromQuiz, setIsFromQuiz] = useState<boolean>(initial.isFromQuiz);
  const [pendingResult, setPendingResult] = useState<DiagnosisResult | null>(null);
  const [compatPair, setCompatPair] = useState<[AnimalId, AnimalId]>([
    initial.compatA,
    initial.compatB,
  ]);
  const [invitedBy, setInvitedBy] = useState<AnimalId | null>(initial.invitedBy);

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareModalMode, setShareModalMode] = useState<'result' | 'compatibility'>('result');
  const [shareCompatReport, setShareCompatReport] = useState<CompatibilityReport | undefined>(
    undefined,
  );

  const [toastMessage, setToastMessage] = useState<string>('');
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMessage(''), 3400);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    url.search = '';

    if (view === 'landing') {
      if (invitedBy) url.searchParams.set('partner', invitedBy);
      document.title = '森の標本室 ANIMA FLORA | 99種のボタニカル動物性格診断';
    } else if (view === 'quiz') {
      document.title = `性格診断（全${TOTAL_QUESTIONS}問）| 森の標本室 ANIMA FLORA`;
    } else if (view === 'analyzing') {
      document.title = '99種の標本を照合しています… | 森の標本室 ANIMA FLORA';
    } else if (view === 'result' && result) {
      url.searchParams.set('view', 'result');
      url.searchParams.set('animal', result.animal.id);
      if (isFromQuiz) {
        url.searchParams.set('v', encodeVectorParam(result.vector));
      }
      document.title = `${result.animal.name}（${result.animal.plateNumber}）| 森の標本室 ANIMA FLORA`;
    } else if (view === 'compatibility') {
      url.searchParams.set('view', 'compatibility');
      url.searchParams.set('a', compatPair[0]);
      url.searchParams.set('b', compatPair[1]);
      const aName = ANIMAL_BY_ID[compatPair[0]].name;
      const bName = ANIMAL_BY_ID[compatPair[1]].name;
      document.title = `${aName} × ${bName} の相性診断 | 森の標本室 ANIMA FLORA`;
    } else if (view === 'encyclopedia') {
      url.searchParams.set('view', 'encyclopedia');
      document.title = '森の標本図鑑（全99種）| 森の標本室 ANIMA FLORA';
    }

    window.history.replaceState(null, '', url.toString());
  }, [view, result, isFromQuiz, compatPair, invitedBy]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (resume = false) => {
    if (resume) {
      const answeredCount = Object.keys(answers).length;
      setQuizIndex(Math.min(TOTAL_QUESTIONS - 1, answeredCount));
    } else {
      setAnswers({});
      try {
        window.sessionStorage.removeItem(STORAGE_ANSWERS_KEY);
      } catch {
        // ignore storage errors
      }
      setQuizIndex(0);
    }
    setView('quiz');
    scrollToTop();
  };

  const handleSelectAnswer = (questionId: number, value: AnswerValue) => {
    setAnswers((prev) => {
      const next = { ...prev, [questionId]: value };
      try {
        window.sessionStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCompleteQuiz = (finalAnswers: AnswerMap) => {
    const computed = evaluateAnswers(finalAnswers);
    setPendingResult(computed);
    setView('analyzing');
    scrollToTop();
  };

  const handleAnalysisFinished = useCallback(() => {
    if (!pendingResult) return;
    setResult(pendingResult);
    setIsFromQuiz(true);
    try {
      window.localStorage.setItem(
        STORAGE_RESULT_KEY,
        JSON.stringify({
          animalId: pendingResult.animal.id,
          vector: encodeVectorParam(pendingResult.vector),
        }),
      );
      window.sessionStorage.removeItem(STORAGE_ANSWERS_KEY);
    } catch {
      // ignore
    }

    if (invitedBy) {
      setCompatPair([pendingResult.animal.id, invitedBy]);
      setInvitedBy(null);
      setView('compatibility');
      showToast(
        `あなたは99種の中の「${pendingResult.animal.name}」でした！お相手との相性レポートを開きました。`,
      );
    } else {
      setCompatPair([pendingResult.animal.id, defaultPartnerFor(pendingResult.animal.id)]);
      setView('result');
    }
    scrollToTop();
  }, [pendingResult, invitedBy, showToast]);

  const handleNavigate = (target: AppView) => {
    if (target === 'quiz') {
      const count = Object.keys(answers).length;
      handleStartQuiz(count > 0 && count < TOTAL_QUESTIONS);
      return;
    }
    if (target === 'result' && !result) {
      handleStartQuiz(false);
      return;
    }
    setView(target);
    scrollToTop();
  };

  const handleSelectSpecimen = (animalId: AnimalId) => {
    const preview = buildResultFromAnimalId(animalId);
    setResult(preview);
    setIsFromQuiz(false);
    setView('result');
    scrollToTop();
  };

  const handleOpenCompatibilityWith = (partnerId?: AnimalId) => {
    const primary = result?.animal.id ?? compatPair[0];
    const partner = partnerId ?? defaultPartnerFor(primary);
    setCompatPair([primary, partner]);
    setView('compatibility');
    scrollToTop();
  };

  const buildResultUrl = (res: DiagnosisResult | null): string => {
    const url = new URL(window.location.origin + window.location.pathname);
    if (res) {
      url.searchParams.set('view', 'result');
      url.searchParams.set('animal', res.animal.id);
      if (isFromQuiz) {
        url.searchParams.set('v', encodeVectorParam(res.vector));
      }
    }
    return url.toString();
  };

  const buildPairUrl = (a: AnimalId, b: AnimalId): string => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('view', 'compatibility');
    url.searchParams.set('a', a);
    url.searchParams.set('b', b);
    return url.toString();
  };

  const handleCopyInviteLink = async (animalId: AnimalId) => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('partner', animalId);
    try {
      await navigator.clipboard.writeText(url.toString());
      showToast(
        `「${ANIMAL_BY_ID[animalId].name}」からの相性招待リンクをコピーしました！友達に送ってみましょう。`,
      );
    } catch {
      showToast('リンクのコピーに失敗しました。URLを手動で共有してください。');
    }
  };

  const handleCopyPairUrl = async () => {
    const pairUrl = buildPairUrl(compatPair[0], compatPair[1]);
    try {
      await navigator.clipboard.writeText(pairUrl);
      showToast('ふたりの相性診断URLをコピーしました。');
    } catch {
      showToast('URLのコピーに失敗しました。');
    }
  };

  const answeredCount = Object.keys(answers).length;
  const hasSavedProgress = answeredCount > 0 && answeredCount < TOTAL_QUESTIONS;

  const activeShareUrl =
    shareModalMode === 'result'
      ? buildResultUrl(result)
      : buildPairUrl(compatPair[0], compatPair[1]);

  return (
    <>
      <Header currentView={view} hasResult={Boolean(result)} onNavigate={handleNavigate} />

      <main id="main-content" className="main-stage" tabIndex={-1}>
        {view === 'landing' && (
          <LandingView
            invitedByAnimal={invitedBy ? ANIMAL_BY_ID[invitedBy] : null}
            hasSavedProgress={hasSavedProgress}
            onStartQuiz={handleStartQuiz}
            onOpenCompatibility={handleOpenCompatibilityWith}
            onOpenEncyclopedia={() => handleNavigate('encyclopedia')}
            onSelectSpecimen={handleSelectSpecimen}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            answers={answers}
            currentIndex={quizIndex}
            onSelectAnswer={handleSelectAnswer}
            onChangeIndex={setQuizIndex}
            onComplete={handleCompleteQuiz}
            onCancel={() => handleNavigate('landing')}
          />
        )}

        {view === 'analyzing' && <AnalyzingView onFinished={handleAnalysisFinished} />}

        {view === 'result' && result && (
          <ResultView
            result={result}
            isFromQuiz={isFromQuiz}
            onOpenShareModal={() => {
              setShareModalMode('result');
              setShareModalOpen(true);
            }}
            onCopyInviteLink={handleCopyInviteLink}
            onOpenCompatibilityWith={handleOpenCompatibilityWith}
            onSelectSpecimen={handleSelectSpecimen}
            onRetakeQuiz={() => handleStartQuiz(false)}
          />
        )}

        {view === 'compatibility' && (
          <CompatibilityView
            animalAId={compatPair[0]}
            animalBId={compatPair[1]}
            onChangePair={(a, b) => setCompatPair([a, b])}
            onOpenShareModal={(report) => {
              setShareCompatReport(report);
              setShareModalMode('compatibility');
              setShareModalOpen(true);
            }}
            onCopyPairUrl={handleCopyPairUrl}
            onCopyInviteLink={handleCopyInviteLink}
            onInspectAnimal={handleSelectSpecimen}
          />
        )}

        {view === 'encyclopedia' && (
          <EncyclopediaView
            onSelectAnimal={handleSelectSpecimen}
            onCompareAnimal={(animalId) => handleOpenCompatibilityWith(animalId)}
          />
        )}
      </main>

      <footer className="site-footer">
        <div
          className="font-serif-en"
          lang="en"
          style={{ letterSpacing: '0.2em', color: 'var(--accent-gold)', marginBottom: 4 }}
        >
          ANIMA FLORA — 99 SPECIES BOTANICAL PERSONALITY ATLAS
        </div>
        <div>
          森の標本室｜5次元ビッグファイブと全99種の動物で紐解く性格・相性診断（登録不要・ブラウザ内完結）
        </div>
      </footer>

      <ShareCardModal
        open={shareModalOpen}
        mode={shareModalMode}
        result={result ?? undefined}
        compatibility={shareCompatReport}
        shareUrl={activeShareUrl}
        onClose={() => setShareModalOpen(false)}
        onToast={showToast}
      />

      <div aria-live="polite" aria-atomic="true">
        {toastMessage && <div className="toast-banner">{toastMessage}</div>}
      </div>
    </>
  );
};

export default App;
