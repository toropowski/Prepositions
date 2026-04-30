import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import QuestionCard from './components/QuestionCard';
import ChoiceButtons from './components/ChoiceButtons';
import InputMode from './components/InputMode';
import FeedbackPanel from './components/FeedbackPanel';
import { useGameStore } from './store/useGameStore';

export default function App() {
  const { mode, phase, shuffledQuestions, questionIndex } = useGameStore();
  const q = shuffledQuestions[questionIndex];

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: 'var(--color-bg)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header />

      <main
        className="flex-1 max-w-lg mx-auto w-full px-4 py-6 flex flex-col gap-5"
        style={{ paddingBottom: phase !== 'question' ? '220px' : '24px' }}
      >
        <AnimatePresence mode="wait">
          <QuestionCard key={q.id} />
        </AnimatePresence>

        {mode === 'mc' ? <ChoiceButtons /> : <InputMode />}
      </main>

      <FeedbackPanel />
    </div>
  );
}
