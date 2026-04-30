import { useGameStore } from '../store/useGameStore';

export default function Header() {
  const { score, streak, totalAnswered, mode, toggleMode, resetScore } = useGameStore();
  const accuracy =
    totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : null;

  return (
    <header
      style={{
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}
      className="sticky top-0 z-10"
    >
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Score / accuracy */}
        <div className="flex items-center gap-3 text-sm">
          <span style={{ color: 'var(--color-text2)' }}>
            <span
              style={{ color: 'var(--color-text1)', fontWeight: 600 }}
            >
              {score}
            </span>
            {accuracy !== null && (
              <span style={{ color: 'var(--color-text3)' }}>
                {' '}/ {accuracy}%
              </span>
            )}
          </span>

          {streak >= 2 && (
            <span
              className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{
                background: 'rgba(255, 149, 0, 0.12)',
                color: 'var(--color-warning)',
              }}
            >
              🔥 {streak}
            </span>
          )}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {totalAnswered > 0 && (
            <button
              onClick={resetScore}
              className="text-xs px-2 py-1 rounded-lg"
              style={{ color: 'var(--color-text3)' }}
            >
              Reset
            </button>
          )}

          {/* Mode toggle pill */}
          <button
            onClick={toggleMode}
            className="flex items-center rounded-full text-xs font-semibold overflow-hidden"
            style={{
              background: 'var(--color-surface2)',
              padding: '3px',
              gap: '2px',
            }}
            aria-label="Toggle input mode"
          >
            {(['mc', 'input'] as const).map((m) => (
              <span
                key={m}
                className="px-3 py-1 rounded-full transition-all duration-200"
                style={
                  mode === m
                    ? {
                        background: 'var(--color-accent)',
                        color: '#fff',
                      }
                    : { color: 'var(--color-text2)' }
                }
              >
                {m === 'mc' ? 'MC' : 'KB'}
              </span>
            ))}
          </button>
        </div>
      </div>
    </header>
  );
}
