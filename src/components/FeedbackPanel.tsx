import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';

export default function FeedbackPanel() {
  const { phase, lastAnswer, shuffledQuestions, questionIndex, next } =
    useGameStore();

  const q = shuffledQuestions[questionIndex];
  const visible = phase === 'correct' || phase === 'wrong';

  // Keyboard: Space or ArrowRight to advance
  useEffect(() => {
    if (!visible) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [visible, next]);

  // Auto-advance on correct after a short pause
  useEffect(() => {
    if (phase !== 'correct') return;
    const t = setTimeout(next, 1100);
    return () => clearTimeout(t);
  }, [phase, next]);

  const wrongExplanation =
    lastAnswer && !lastAnswer.wasCorrect
      ? q.wrongExplanations[lastAnswer.chosen]
      : null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="feedback"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 340, damping: 32 }}
          className="fixed bottom-0 left-0 right-0 z-20"
          style={{
            background: 'var(--color-surface)',
            borderTop: `2px solid ${
              phase === 'correct'
                ? 'var(--color-success)'
                : 'var(--color-error)'
            }`,
            boxShadow: '0 -8px 40px rgba(0,0,0,0.12)',
            borderRadius: '24px 24px 0 0',
          }}
        >
          <div className="max-w-lg mx-auto px-6 pt-5 pb-8">
            {phase === 'correct' ? (
              <CorrectFeedback />
            ) : (
              <WrongFeedback
                chosen={lastAnswer?.chosen ?? ''}
                correct={q.correct}
                explanation={q.explanation}
                wrongExplanation={wrongExplanation}
                onNext={next}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CorrectFeedback() {
  return (
    <div className="flex items-center gap-3">
      <span className="text-2xl">✅</span>
      <p className="font-semibold" style={{ color: 'var(--color-success)' }}>
        Correct! Well done.
      </p>
    </div>
  );
}

type WrongFeedbackProps = {
  chosen: string;
  correct: string;
  explanation: string;
  wrongExplanation: string | null;
  onNext: () => void;
};

function WrongFeedback({
  chosen,
  correct,
  explanation,
  wrongExplanation,
  onNext,
}: WrongFeedbackProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Answer comparison */}
      <div className="flex gap-3 items-start">
        <div
          className="flex-1 rounded-[12px] px-4 py-3 text-center"
          style={{
            background: 'rgba(255,59,48,0.08)',
            border: '1px solid rgba(255,59,48,0.2)',
          }}
        >
          <p
            className="text-xs mb-1"
            style={{ color: 'var(--color-error)' }}
          >
            Your answer
          </p>
          <p
            className="font-jp text-2xl font-bold"
            style={{ color: 'var(--color-error)' }}
          >
            {chosen || '—'}
          </p>
        </div>

        <div
          className="flex-1 rounded-[12px] px-4 py-3 text-center"
          style={{
            background: 'rgba(52,199,89,0.10)',
            border: '1px solid rgba(52,199,89,0.25)',
          }}
        >
          <p
            className="text-xs mb-1"
            style={{ color: 'var(--color-success)' }}
          >
            Correct
          </p>
          <p
            className="font-jp text-2xl font-bold"
            style={{ color: 'var(--color-success)' }}
          >
            {correct}
          </p>
        </div>
      </div>

      {/* Explanations */}
      <div
        className="rounded-[12px] px-4 py-3 text-sm leading-relaxed"
        style={{
          background: 'var(--color-surface2)',
          color: 'var(--color-text2)',
        }}
      >
        {wrongExplanation && (
          <p className="mb-2">
            <span style={{ color: 'var(--color-error)' }}>「{chosen}」</span>{' '}
            {wrongExplanation}
          </p>
        )}
        <p>
          <span style={{ color: 'var(--color-success)' }}>
            「{correct}」
          </span>{' '}
          {explanation}
        </p>
      </div>

      {/* Next button */}
      <button
        onClick={onNext}
        className="w-full py-3.5 rounded-[14px] font-semibold text-sm transition-all active:scale-[0.98]"
        style={{
          background: 'var(--color-accent)',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Next →
      </button>
    </div>
  );
}
