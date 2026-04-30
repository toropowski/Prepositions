import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';

export default function QuestionCard() {
  const {
    shuffledQuestions,
    questionIndex,
    phase,
    showTranslation,
    toggleTranslation,
    totalAnswered,
  } = useGameStore();

  const q = shuffledQuestions[questionIndex];
  const total = shuffledQuestions.length;
  const progress = (questionIndex / total) * 100;

  const borderColor =
    phase === 'correct'
      ? 'var(--color-success)'
      : phase === 'wrong'
      ? 'var(--color-error)'
      : 'var(--color-border)';

  const shake =
    phase === 'wrong'
      ? { x: [0, -10, 10, -7, 7, -4, 4, 0] }
      : { x: 0 };

  // Split sentence at ___ to render the blank visually
  const [before, after] = q.sentence.split('___');

  return (
    <motion.div
      key={q.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0, ...shake }}
      exit={{ opacity: 0, y: -14 }}
      transition={
        phase === 'wrong'
          ? { duration: 0.45 }
          : { duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }
      }
      className="rounded-[20px] overflow-hidden"
      style={{
        background: 'var(--color-surface)',
        border: `1.5px solid ${borderColor}`,
        boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
        transition: 'border-color 0.2s ease',
      }}
    >
      {/* Progress bar */}
      <div
        className="h-[3px] w-full"
        style={{ background: 'var(--color-surface2)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'var(--color-accent)' }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>

      <div className="px-6 pt-5 pb-6">
        {/* Level badge + counter */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={
              q.level === 'N5'
                ? {
                    background: 'rgba(0,122,255,0.10)',
                    color: 'var(--color-accent)',
                  }
                : {
                    background: 'rgba(52,199,89,0.12)',
                    color: 'var(--color-success)',
                  }
            }
          >
            {q.level}
          </span>
          <span
            className="text-xs"
            style={{ color: 'var(--color-text3)' }}
          >
            {totalAnswered > 0 ? `${questionIndex + 1} / ${total}` : `${total} questions`}
          </span>
        </div>

        {/* Sentence */}
        <p
          className="font-jp text-center leading-relaxed mb-5"
          style={{
            fontSize: 'clamp(1.25rem, 4vw, 1.6rem)',
            color: 'var(--color-text1)',
            letterSpacing: '0.03em',
          }}
        >
          {before}
          <span
            className="inline-block mx-1 px-2 rounded-lg font-bold"
            style={{
              minWidth: '2.2em',
              textAlign: 'center',
              background:
                phase === 'correct'
                  ? 'rgba(52,199,89,0.15)'
                  : phase === 'wrong'
                  ? 'rgba(255,59,48,0.12)'
                  : 'var(--color-surface2)',
              color:
                phase === 'correct'
                  ? 'var(--color-success)'
                  : phase === 'wrong'
                  ? 'var(--color-error)'
                  : 'var(--color-text3)',
            }}
          >
            {phase !== 'question' ? q.correct : '＿＿'}
          </span>
          {after}
        </p>

        {/* Translation toggle */}
        <div className="flex justify-center">
          <button
            onClick={toggleTranslation}
            className="text-xs rounded-full px-3 py-1 transition-all duration-150"
            style={{
              color: showTranslation
                ? 'var(--color-accent)'
                : 'var(--color-text3)',
              background: showTranslation
                ? 'rgba(0,122,255,0.08)'
                : 'transparent',
            }}
          >
            {showTranslation ? '▲ hide translation' : '▼ show translation'}
          </button>
        </div>

        <AnimatePresence>
          {showTranslation && (
            <motion.p
              key="translation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="text-center text-sm mt-2 overflow-hidden"
              style={{ color: 'var(--color-text2)' }}
            >
              {q.translation}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
