import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Ambient } from './components/Ambient';
import { AnalyzingView } from './components/AnalyzingView';
import { BreathView } from './components/BreathView';
import { CompatibilityView } from './components/CompatibilityView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { LandingView } from './components/LandingView';
import { ProfileView } from './components/ProfileView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { ShareCardModal } from './components/ShareCardModal';
import { ANIMAL_BY_ID, isValidAnimalId } from './data/animals';
import { QUESTIONS } from './data/questions';
import { getTopCompatibleAnimals } from './engine/compatibility';
import { addHistory, loadHistory, removeHistory, type HistoryEntry } from './engine/history';
import { sound, trackForView } from './lib/sound';
import {
  buildResultFromAnimalId,
  decodeVectorParam,
  encodeVectorParam,
  evaluateAnswers,
  VECTOR_SCALE_VERSION,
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
const STORAGE_NAME_KEY = 'anima-flora:nickname:v1';
const TOTAL_QUESTIONS = QUESTIONS.length;
const CHAPTER_COUNT = new Set(QUESTIONS.map((q) => q.chapter)).size;
const DEFAULT_MOTES = ['#F3C9CF', '#CFE0D3', '#D9D0EA', '#F6E2C0', '#CFE3EE'];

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

const cleanName = (raw: string | null | undefined): string | undefined => {
  const name = (raw ?? '').trim().slice(0, 16);
  return name || undefined;
};

/** Mix a hex color toward white (0 = original, 1 = white). */
function lighten(hex: string, amount: number): string {
  const n = Number.parseInt(hex.replace('#', ''), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) + (255 - ((n >> shift) & 255)) * amount);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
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
      const parsed = JSON.parse(raw) as { animalId?: string; vector?: string; nickname?: string; scale?: string };
      if (parsed.animalId && isValidAnimalId(parsed.animalId)) {
        const legacy = parsed.scale !== VECTOR_SCALE_VERSION;
        savedResult = {
          ...buildResultFromAnimalId(parsed.animalId, decodeVectorParam(parsed.vector ?? null, legacy)),
          nickname: cleanName(parsed.nickname),
        };
      }
    }
  } catch {
    savedResult = null;
  }

  const invitedBy = isValidAnimalId(partnerParam) ? partnerParam : null;

  if (viewParam === 'result' && isValidAnimalId(animalParam)) {
    const vec = decodeVectorParam(vectorParam, params.get('s') !== VECTOR_SCALE_VERSION);
    const res: DiagnosisResult = {
      ...buildResultFromAnimalId(animalParam, vec),
      nickname: vec ? cleanName(params.get('n')) : undefined,
    };
    return {
      view: 'result',
      result: res,
      isFromQuiz: Boolean(vec),
      compatA: res.animal.id,
      compatB: defaultPartnerFor(res.animal.id),
      invitedBy,
    };
  }

  const base = savedResult?.animal.id ?? 'white-owl';

  if (viewParam === 'compatibility') {
    const a = isValidAnimalId(compatAParam) ? compatAParam : base;
    const b = isValidAnimalId(compatBParam) ? compatBParam : invitedBy ?? defaultPartnerFor(a);
    return { view: 'compatibility', result: savedResult, isFromQuiz: Boolean(savedResult), compatA: a, compatB: b, invitedBy };
  }

  return {
    view: viewParam === 'encyclopedia' ? 'encyclopedia' : 'landing',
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
    return raw ? (JSON.parse(raw) as AnswerMap) : {};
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
  const [compatPair, setCompatPair] = useState<[AnimalId, AnimalId]>([initial.compatA, initial.compatB]);
  const [invitedBy, setInvitedBy] = useState<AnimalId | null>(initial.invitedBy);
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());
  const [nickname, setNickname] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_NAME_KEY) ?? '';
    } catch {
      return '';
    }
  });

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareModalMode, setShareModalMode] = useState<'result' | 'compatibility'>('result');
  const [shareCompatReport, setShareCompatReport] = useState<CompatibilityReport | undefined>(undefined);

  const [toastMessage, setToastMessage] = useState<string>('');
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMessage(''), 3400);
  }, []);

  const buildResultUrl = useCallback(
    (res: DiagnosisResult | null, fromQuiz: boolean): string => {
      const url = new URL(window.location.origin + window.location.pathname);
      if (res) {
        url.searchParams.set('view', 'result');
        url.searchParams.set('animal', res.animal.id);
        if (fromQuiz) {
          url.searchParams.set('v', encodeVectorParam(res.vector));
          url.searchParams.set('s', VECTOR_SCALE_VERSION);
          if (res.nickname) url.searchParams.set('n', res.nickname);
        }
      }
      return url.toString();
    },
    [],
  );

  const buildPairUrl = (a: AnimalId, b: AnimalId): string => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('view', 'compatibility');
    url.searchParams.set('a', a);
    url.searchParams.set('b', b);
    return url.toString();
  };

  // Keep the address bar and title in sync with the current screen.
  useEffect(() => {
    const url = new URL(window.location.href);
    url.search = '';
    const suffix = '森の標本室 ANIMA FLORA';

    if (view === 'result' && result) {
      window.history.replaceState(null, '', buildResultUrl(result, isFromQuiz));
      document.title = `${result.animal.name}（${result.animal.epithet}）| ${suffix}`;
      return;
    }
    if (view === 'landing' && invitedBy) url.searchParams.set('partner', invitedBy);
    if (view === 'compatibility') {
      url.searchParams.set('view', 'compatibility');
      url.searchParams.set('a', compatPair[0]);
      url.searchParams.set('b', compatPair[1]);
    }
    if (view === 'encyclopedia') url.searchParams.set('view', 'encyclopedia');

    const titles: Partial<Record<AppView, string>> = {
      landing: `${suffix} ― 99種の動物でひらく性格診断`,
      history: `これまでの診断結果 | ${suffix}`,
      quiz: `性格診断（全${TOTAL_QUESTIONS}問）| ${suffix}`,
      analyzing: `標本を照合しています… | ${suffix}`,
      compatibility: `${ANIMAL_BY_ID[compatPair[0]].name} × ${ANIMAL_BY_ID[compatPair[1]].name} の相性 | ${suffix}`,
      encyclopedia: `森の標本図鑑（全99種）| ${suffix}`,
    };
    document.title = titles[view] ?? suffix;
    window.history.replaceState(null, '', url.toString());
  }, [view, result, isFromQuiz, compatPair, invitedBy, buildResultUrl]);

  // Tint the paper and the floating motes with the current animal's colors.
  const tintAnimal =
    view === 'result' && result
      ? result.animal
      : view === 'compatibility'
        ? ANIMAL_BY_ID[compatPair[0]]
        : null;
  useEffect(() => {
    document.body.style.setProperty('--tint', tintAnimal ? tintAnimal.softTint : '#FBF7F2');
  }, [tintAnimal]);
  const moteColors = useMemo(
    () =>
      tintAnimal
        ? [lighten(tintAnimal.accentColor, 0.55), lighten(tintAnimal.accentColor, 0.72), tintAnimal.softTint, '#F6E2C0', '#F3C9CF']
        : DEFAULT_MOTES,
    [tintAnimal],
  );

  // BGM follows the screen; audio unlocks on the first user gesture (browser autoplay rules).
  useEffect(() => {
    sound.playTrack(trackForView(view));
    if (view === 'analyzing') sound.shimmer();
  }, [view]);
  useEffect(() => {
    const unlock = () => sound.unlock();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const go = (next: AppView) => {
    setView(next);
    scrollToTop();
  };

  const handleStartQuiz = (resume = false) => {
    if (resume) {
      setQuizIndex(Math.min(TOTAL_QUESTIONS - 1, Object.keys(answers).length));
      go('quiz');
      return;
    }
    setAnswers({});
    try {
      window.sessionStorage.removeItem(STORAGE_ANSWERS_KEY);
    } catch {
      // ignore storage errors
    }
    setQuizIndex(0);
    go('profile');
  };

  const handleProfileSubmit = (name: string) => {
    setNickname(name);
    try {
      if (name) window.localStorage.setItem(STORAGE_NAME_KEY, name);
      else window.localStorage.removeItem(STORAGE_NAME_KEY);
    } catch {
      // ignore
    }
    go('breath');
  };

  const handleBreathDone = useCallback(() => {
    setView('quiz');
    window.scrollTo({ top: 0 });
  }, []);

  const handleSelectAnswer = (questionId: number, value: AnswerValue) => {
    sound.answer(value);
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
    setPendingResult({ ...evaluateAnswers(finalAnswers), nickname: cleanName(nickname) });
    go('analyzing');
  };

  const handleAnalysisFinished = useCallback(() => {
    if (!pendingResult) return;
    setResult(pendingResult);
    setIsFromQuiz(true);
    const encoded = encodeVectorParam(pendingResult.vector);
    setHistory(
      addHistory({
        at: pendingResult.completedAt ?? new Date().toISOString(),
        animalId: pendingResult.animal.id,
        vector: encoded,
        scale: VECTOR_SCALE_VERSION,
        matchPercent: pendingResult.matchPercent,
        nickname: pendingResult.nickname,
      }),
    );
    try {
      window.localStorage.setItem(
        STORAGE_RESULT_KEY,
        JSON.stringify({
          animalId: pendingResult.animal.id,
          vector: encoded,
          scale: VECTOR_SCALE_VERSION,
          nickname: pendingResult.nickname,
        }),
      );
      window.sessionStorage.removeItem(STORAGE_ANSWERS_KEY);
    } catch {
      // ignore
    }

    sound.reveal();
    if (invitedBy) {
      setCompatPair([pendingResult.animal.id, invitedBy]);
      setInvitedBy(null);
      setView('compatibility');
      showToast(`あなたは「${pendingResult.animal.name}」でした。お相手との相性をひらきました。`);
    } else {
      setCompatPair([pendingResult.animal.id, defaultPartnerFor(pendingResult.animal.id)]);
      setView('result');
    }
    window.scrollTo({ top: 0 });
  }, [pendingResult, invitedBy, showToast]);

  const handleNavigate = (target: AppView) => {
    if (target === 'result' && !result) {
      handleStartQuiz(false);
      return;
    }
    go(target);
  };

  const handleSelectSpecimen = (animalId: AnimalId) => {
    setResult(buildResultFromAnimalId(animalId));
    setIsFromQuiz(false);
    go('result');
  };

  const handleOpenHistoryEntry = (entry: HistoryEntry) => {
    setResult({
      ...buildResultFromAnimalId(entry.animalId, decodeVectorParam(entry.vector, entry.scale !== VECTOR_SCALE_VERSION)),
      nickname: entry.nickname,
      completedAt: entry.at,
    });
    setIsFromQuiz(true);
    go('result');
  };

  const handleOpenCompatibilityWith = (partnerId?: AnimalId) => {
    const primary = result?.animal.id ?? compatPair[0];
    setCompatPair([primary, partnerId ?? defaultPartnerFor(primary)]);
    go('compatibility');
  };

  const copyText = async (text: string, okMessage: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMessage);
    } catch {
      showToast('コピーできませんでした。URLを手動で共有してください。');
    }
  };

  const handleCopyInviteLink = (animalId: AnimalId) => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set('partner', animalId);
    copyText(url.toString(), `「${ANIMAL_BY_ID[animalId].name}」からの招待リンクをコピーしました。友だちに送ってみましょう。`);
  };

  const answeredCount = Object.keys(answers).length;
  const hasSavedProgress = answeredCount > 0 && answeredCount < TOTAL_QUESTIONS;
  const resultUrl = buildResultUrl(result, isFromQuiz);
  const activeShareUrl = shareModalMode === 'result' ? resultUrl : buildPairUrl(compatPair[0], compatPair[1]);
  const chapterIndex = view === 'quiz' ? QUESTIONS[quizIndex].chapter - 1 : null;

  return (
    <>
      <Ambient colors={moteColors} swirl={view === 'analyzing'} />
      <Header
        currentView={view}
        hasResult={Boolean(result)}
        chapterIndex={chapterIndex}
        chapterCount={CHAPTER_COUNT}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1} key={view}>
        {view === 'landing' && (
          <LandingView
            invitedByAnimal={invitedBy ? ANIMAL_BY_ID[invitedBy] : null}
            hasSavedProgress={hasSavedProgress}
            historyCount={history.length}
            onStartQuiz={handleStartQuiz}
            onOpenHistory={() => go('history')}
            onOpenCompatibility={handleOpenCompatibilityWith}
            onOpenEncyclopedia={() => go('encyclopedia')}
            onSelectSpecimen={handleSelectSpecimen}
          />
        )}

        {view === 'history' && (
          <HistoryView
            entries={history}
            onOpen={handleOpenHistoryEntry}
            onDelete={(key) => setHistory(removeHistory(key))}
            onBack={() => go('landing')}
          />
        )}

        {view === 'profile' && (
          <ProfileView initialName={nickname} onSubmit={handleProfileSubmit} onBack={() => go('landing')} />
        )}

        {view === 'breath' && <BreathView onDone={handleBreathDone} />}

        {view === 'quiz' && (
          <QuizView
            answers={answers}
            currentIndex={quizIndex}
            onSelectAnswer={handleSelectAnswer}
            onChangeIndex={setQuizIndex}
            onComplete={handleCompleteQuiz}
            onCancel={() => go('landing')}
          />
        )}

        {view === 'analyzing' && <AnalyzingView onFinished={handleAnalysisFinished} />}

        {view === 'result' && result && (
          <ResultView
            result={result}
            isFromQuiz={isFromQuiz}
            shareUrl={resultUrl}
            onOpenShareModal={() => {
              setShareModalMode('result');
              setShareModalOpen(true);
            }}
            onCopyInviteLink={handleCopyInviteLink}
            onCopyUrl={(url) => copyText(url, '結果のURLをコピーしました。')}
            onOpenCompatibilityWith={handleOpenCompatibilityWith}
            onSelectSpecimen={handleSelectSpecimen}
            onOpenEncyclopedia={() => go('encyclopedia')}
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
            onCopyPairUrl={() => copyText(buildPairUrl(compatPair[0], compatPair[1]), 'ふたりの相性のURLをコピーしました。')}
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

      <p className="credit">
        森の標本室 ANIMA FLORA ― 登録不要・診断はすべてこの端末の中で行われます
        <br />
        BGM：「こもれびの手紙」「謎解きをしよう」「あの日の風景」 BGMer
      </p>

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
        {toastMessage && <div className="toast">{toastMessage}</div>}
      </div>
    </>
  );
};

export default App;
