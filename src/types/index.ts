export type Level = 'N5' | 'N4';

export type Question = {
  id: number;
  level: Level;
  /** Japanese sentence with ___ marking the blank */
  sentence: string;
  /** Full English translation with the particle filled in */
  translation: string;
  correct: string;
  /** Always 4 choices, always includes correct */
  options: string[];
  /** Why the correct answer is right */
  explanation: string;
  /** Per-wrong-option explanations */
  wrongExplanations: Record<string, string>;
};

export type Phase = 'question' | 'correct' | 'wrong';

export type Mode = 'mc' | 'input';

export type LastAnswer = {
  chosen: string;
  correct: string;
  wasCorrect: boolean;
};
