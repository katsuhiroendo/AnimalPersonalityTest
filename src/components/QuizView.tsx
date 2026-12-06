import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Feather } from 'lucide-react';
import { ANSWER_CHOICES, QUESTIONS } from '../data/questions';
import type { AnswerMap, AnswerValue } from '../types/personality';
import { CornerFiligree } from './BotanicalOrnaments';

interface QuizViewProps {
  answers: AnswerMap;
  currentIndex: number;
  onSelectAnswer: (questionId: number, value: AnswerValue) => void;
  onChangeIndex: (nextIndex: number) => void;
  onComplete: (finalAnswers: AnswerMap) => void;
  onCancel: () => void;
}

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
  const autoAdvanceTimer = useRef<number | null>(null);
  const progressPercent = Math.round(((currentIndex + (selectedValue !== undefined ? 1 : 0)) / total) * 100);

  useEffect(() => {
    return () => {
      if (autoAdvanceTimer.current !== null) {
        window.clearTimeout(autoAdvanceTimer.current);
      }
    };
  }, []);

  const handleChoose = (value: AnswerValue) => {
    const updated: AnswerMap = { ...answers, [question.id]: value };
    onSelectAnswer(question.id, value);

    if (autoAdvanceTimer.current !== null) {
      window.clearTimeout(autoAdvanceTimer.current);
    }

    autoAdvanceTimer.current = window.setTimeout(() => {
      if (currentIndex + 1 < total) {
        onChangeIndex(currentIndex + 1);
      } else {
        onComplete(updated);
      }
    }, 200);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const keyMap: Record<string, AnswerValue> = {
        '1': 2,
        '2': 1,
        '3': 0,
        '4': -1,
        '5': -2,
      };
      if (keyMap[event.key] !== undefined) {
        event.preventDefault();
        handleChoose(keyMap[event.key]);
      } else if ((event.key === 'Backspace' || event.key === 'ArrowLeft') && currentIndex > 0) {
        event.preventDefault();
        onChangeIndex(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const allAnswered = QUESTIONS.every((q) => answers[q.id] !== undefined);

  return (
    <div className="quiz-wrapper">
      <div className="quiz-progress-header">
        <div className="quiz-progress-meta">
          <span className="quiz-chapter-label">{question.chapterTitle}</span>
          <span className="quiz-counter" aria-label={`全${total}問中 ${currentIndex + 1}問目`}>
            {String(currentIndex + 1).padStart(2, '0')} / {total}
          </span>
        </div>
        <div
          className="vine-track"
          role="progressbar"
          aria-label="診断の進捗"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="vine-fill" style={{ width: `${Math.max(4, progressPercent)}%` }} />
        </div>
      </div>

      <section className="specimen-sheet quiz-card" aria-labelledby="quiz-question-heading">
        <CornerFiligree />
        <div key={question.id} className="quiz-card-body">
          <div className="quiz-scene-tag">
            <Feather size={14} aria-hidden="true" />
            <span>情景：{question.scene}</span>
          </div>

          <h1 id="quiz-question-heading" className="quiz-prompt">
            {question.prompt}
          </h1>

          <div className="choice-stack" role="radiogroup" aria-labelledby="quiz-question-heading">
            {ANSWER_CHOICES.map((choice) => {
              const isSelected = selectedValue === choice.value;
              return (
                <button
                  key={choice.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`choice-option ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => handleChoose(choice.value)}
                >
                  <span className="choice-option-left">
                    <span className="choice-pip" aria-hidden="true">
                      <span className="choice-pip-dot" />
                    </span>
                    <span className="choice-label">{choice.label}</span>
                  </span>
                  <span className="choice-key" aria-hidden="true">
                    {choice.keyHint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="quiz-footer-nav">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              if (currentIndex > 0) onChangeIndex(currentIndex - 1);
              else onCancel();
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{currentIndex > 0 ? '前の質問へ' : '表紙へ戻る'}</span>
          </button>

          <span className="quiz-hint">数字キー 1〜5 でも選択できます</span>

          {currentIndex + 1 < total ? (
            <button
              type="button"
              className="btn-ghost"
              disabled={selectedValue === undefined}
              style={{ opacity: selectedValue === undefined ? 0.45 : 1 }}
              onClick={() => onChangeIndex(currentIndex + 1)}
            >
              <span>次へ</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="btn-primary"
              style={{ minBlockSize: 42, padding: '8px 18px', fontSize: '0.9rem' }}
              disabled={!allAnswered}
              onClick={() => onComplete(answers)}
            >
              <span>標本を開く</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
