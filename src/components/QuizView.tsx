import React, { useEffect, useRef } from 'react';
import { ANSWER_CHOICES, QUESTIONS } from '../data/questions';
import type { AnswerMap, AnswerValue } from '../types/personality';
import { AnswerIcon } from './BotanicalOrnaments';

interface QuizViewProps {
  answers: AnswerMap;
  currentIndex: number;
  onSelectAnswer: (questionId: number, value: AnswerValue) => void;
  onChangeIndex: (nextIndex: number) => void;
  onComplete: (finalAnswers: AnswerMap) => void;
  onCancel: () => void;
}

const ICON_TINTS: Record<number, string> = {
  2: '#F1DCDC',
  1: '#F6E6E3',
  0: '#F4ECDD',
  [-1]: '#E6EEE4',
  [-2]: '#D9E5D8',
};

export const QuizView: React.FC<QuizViewProps> = ({
  answers,
  currentIndex,
  onSelectAnswer,
  onChangeIndex,
  onComplete,
  onCancel,
}) => {
  const question = QUESTIONS[currentIndex];
  const total = QUESTIONS.length;
  const selectedValue = answers[question.id];
  const timer = useRef<number | null>(null);

  const chapterQuestions = QUESTIONS.filter((q) => q.chapter === question.chapter);
  const posInChapter = chapterQuestions.findIndex((q) => q.id === question.id);
  const [chapterNo, chapterName] = question.chapterTitle.split('・');

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleChoose = (value: AnswerValue) => {
    const updated: AnswerMap = { ...answers, [question.id]: value };
    onSelectAnswer(question.id, value);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (currentIndex + 1 < total) onChangeIndex(currentIndex + 1);
      else onComplete(updated);
    }, 420);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const choice = ANSWER_CHOICES.find((c) => c.keyHint === event.key);
      if (choice) {
        event.preventDefault();
        handleChoose(choice.value);
      } else if ((event.key === 'Backspace' || event.key === 'ArrowLeft') && currentIndex > 0) {
        event.preventDefault();
        onChangeIndex(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section className="screen" aria-labelledby="q-prompt">
      <div className="question" key={question.id}>
        <p className="scene-layer">
          {chapterNo}　{chapterName}
        </p>
        <div className="p-dots" aria-hidden="true">
          {chapterQuestions.map((q, i) => (
            <i key={q.id} className={i < posInChapter ? 'done' : i === posInChapter ? 'now' : ''} />
          ))}
        </div>
        <p className="q-count" aria-label={`全${total}問中 ${currentIndex + 1}問目`}>
          {currentIndex + 1} / {total}
        </p>
        <h1 className="scene-title">{question.scene}</h1>
        <p id="q-prompt" className="q-prompt">
          {question.prompt}
        </p>

        <div className="cards" role="radiogroup" aria-labelledby="q-prompt">
          {ANSWER_CHOICES.map((choice) => {
            const chosen = selectedValue === choice.value;
            return (
              <button
                key={choice.value}
                type="button"
                role="radio"
                aria-checked={chosen}
                className={`card-opt ${chosen ? 'chosen' : ''}`}
                onClick={() => handleChoose(choice.value)}
              >
                <span
                  className="icon-wrap"
                  style={{ '--ic': ICON_TINTS[choice.value] } as React.CSSProperties}
                >
                  <AnswerIcon value={choice.value} />
                </span>
                <span>{choice.label}</span>
                <kbd aria-hidden="true">{choice.keyHint}</kbd>
              </button>
            );
          })}
        </div>

        <div className="q-nav">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => (currentIndex > 0 ? onChangeIndex(currentIndex - 1) : onCancel())}
          >
            {currentIndex > 0 ? 'ひとつ前へ' : 'トップへ'}
          </button>
          <span className="q-hint">数字キー 1〜5 でも答えられます</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={selectedValue === undefined}
            onClick={() =>
              currentIndex + 1 < total ? onChangeIndex(currentIndex + 1) : onComplete(answers)
            }
          >
            {currentIndex + 1 < total ? '次へ' : '結果へ'}
          </button>
        </div>
      </div>
    </section>
  );
};
