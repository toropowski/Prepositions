import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';

export default function InputMode() {
  const { phase, answer } = useGameStore();
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Reset on new question
  useEffect(() => {
    if (phase === 'question') {
      setValue('');
      // Small delay so DOM transition finishes first
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [phase]);

  const submit = () => {
    if (!value.trim() || phase !== 'question') return;
    answer(value.trim());
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') submit();
  };

  const isDisabled = phase !== 'question';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex gap-3"
    >
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        disabled={isDisabled}
        placeholder="Type the particle…"
        className="flex-1 rounded-[14px] px-4 py-4 font-jp text-xl text-center outline-none transition-all duration-150"
        style={{
          background: 'var(--color-surface)',
          border: `1.5px solid ${
            isDisabled ? 'var(--color-border)' : 'var(--color-accent)'
          }`,
          color: 'var(--color-text1)',
          boxShadow: isDisabled ? 'none' : '0 0 0 3px rgba(0,122,255,0.10)',
          fontSize: '1.3rem',
        }}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
      />
      <button
        onClick={submit}
        disabled={isDisabled || !value.trim()}
        className="rounded-[14px] px-5 font-semibold text-sm transition-all duration-150 active:scale-95"
        style={{
          background:
            isDisabled || !value.trim()
              ? 'var(--color-surface2)'
              : 'var(--color-accent)',
          color:
            isDisabled || !value.trim()
              ? 'var(--color-text3)'
              : '#fff',
          border: 'none',
          cursor: isDisabled || !value.trim() ? 'default' : 'pointer',
          minWidth: '72px',
        }}
      >
        Check
      </button>
    </motion.div>
  );
}
