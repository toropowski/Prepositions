import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Question, Phase, Mode, LastAnswer } from '../types';
import { questions as allQuestions } from '../data/questions';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type GameState = {
  mode: Mode;
  score: number;
  streak: number;
  totalAnswered: number;
  questionIndex: number;
  shuffledQuestions: Question[];
  showTranslation: boolean;
  phase: Phase;
  lastAnswer: LastAnswer | null;
};

type GameActions = {
  initSession: () => void;
  answer: (chosen: string) => void;
  next: () => void;
  toggleMode: () => void;
  toggleTranslation: () => void;
  resetScore: () => void;
};

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      mode: 'mc',
      score: 0,
      streak: 0,
      totalAnswered: 0,
      questionIndex: 0,
      shuffledQuestions: shuffle(allQuestions),
      showTranslation: false,
      phase: 'question',
      lastAnswer: null,

      initSession: () => {
        set({
          shuffledQuestions: shuffle(allQuestions),
          questionIndex: 0,
          phase: 'question',
          lastAnswer: null,
          showTranslation: false,
        });
      },

      answer: (chosen: string) => {
        const { shuffledQuestions, questionIndex, score, streak, totalAnswered } = get();
        const q = shuffledQuestions[questionIndex];
        const wasCorrect = chosen.trim() === q.correct;
        set({
          phase: wasCorrect ? 'correct' : 'wrong',
          lastAnswer: { chosen, correct: q.correct, wasCorrect },
          score: wasCorrect ? score + 1 : score,
          streak: wasCorrect ? streak + 1 : 0,
          totalAnswered: totalAnswered + 1,
        });
      },

      next: () => {
        const { shuffledQuestions, questionIndex } = get();
        const nextIndex = (questionIndex + 1) % shuffledQuestions.length;
        // reshuffle when we loop around
        const nextQuestions =
          nextIndex === 0 ? shuffle(allQuestions) : shuffledQuestions;
        set({
          questionIndex: nextIndex,
          shuffledQuestions: nextQuestions,
          phase: 'question',
          lastAnswer: null,
          showTranslation: false,
        });
      },

      toggleMode: () => {
        set((s) => ({ mode: s.mode === 'mc' ? 'input' : 'mc' }));
      },

      toggleTranslation: () => {
        set((s) => ({ showTranslation: !s.showTranslation }));
      },

      resetScore: () => {
        set({ score: 0, streak: 0, totalAnswered: 0 });
      },
    }),
    {
      name: 'particle-drill-state',
      partialize: (s) => ({ mode: s.mode }),
    }
  )
);
