import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';

export default function ChoiceButtons() {
  const { shuffledQuestions, questionIndex, phase, lastAnswer, answer } =
    useGameStore();
  const q = shuffledQuestions[questionIndex];

  useEffect(() => {
    if (phase !== 'question') return;
    const handler = (e: KeyboardEvent) => {
      const i = parseInt(e.key) - 1;
      if (i >= 0 && i < q.options.length) {
        answer(q.options[i]);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, q.options, answer]);

  return (
    <div className="grid grid-cols-2 gap-3">
      {q.options.map((opt, i) => {
        const isChosen = lastAnswer?.chosen === opt;
        const isCorrect = opt === q.correct;
        const revealed = phase !== 'question';

        let bg = 'var(--color-surface)';
        let border = 'var(--color-border)';
        let textColor = 'var(--color-text1)';

        if (revealed) {
          if (isCorrect) {
            bg = 'rgba(52,199,89,0.12)';
            border = 'var(--color-success)';
            textColor = 'var(--color-success)';
          } else if (isChosen && !isCorrect) {
            bg = 'rgba(255,59,48,0.10)';
            border = 'var(--color-error)';
            textColor = 'var(--color-error)';
          } else {
            textColor = 'var(--color-text3)';
          }
        }

        return (
          <motion.button
            key={opt}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, delay: i * 0.05 }}
            onClick={() => phase === 'question' && answer(opt)}
            disabled={phase !== 'question'}
            className="relative flex flex-col items-center justify-center rounded-[16px] py-4 font-jp text-2xl font-bold transition-all duration-150 active:scale-95"
            style={{
              background: bg,
              border: `1.5px solid ${border}`,
              color: textColor,
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              cursor: phase !== 'question' ? 'default' : 'pointer',
              minHeight: '72px',
            }}
          >
            <span>{opt}</span>
            <span
              className="absolute bottom-1.5 right-2.5 text-[10px] font-sans font-normal"
              style={{ color: phase === 'question' ? 'var(--color-text3)' : 'transparent' }}
            >
              {i + 1}
            </span>
            {revealed && isCorrect && (
              <span
                className="absolute top-1.5 right-2 text-xs"
                style={{ color: 'var(--color-success)' }}
              >
                ✓
              </span>
            )}
            {revealed && isChosen && !isCorrect && (
              <span
                className="absolute top-1.5 right-2 text-xs"
                style={{ color: 'var(--color-error)' }}
              >
                ✗
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
