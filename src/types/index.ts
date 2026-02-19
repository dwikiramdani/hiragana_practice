export interface HiraganaCharacter {
  id: string;
  character: string;
  romaji: string;
  group: string;
  groupOrder: number;
  strokeOrder: number[];
  audioUrl: string;
  exampleWord: string;
  exampleMeaning: string;
}

export interface LessonGroup {
  id: string;
  name: string;
  description: string;
  characters: HiraganaCharacter[];
  order: number;
}

export interface UserProgress {
  userId: string;
  xp: number;
  level: number;
  streak: number;
  lastStudyDate: string | null;
  masteredCharacters: string[];
  completedLessons: string[];
  quizResults: QuizResult[];
  totalQuestionsAnswered: number;
  correctAnswers: number;
}

export interface QuizResult {
  id: string;
  date: string;
  type: QuizType;
  score: number;
  totalQuestions: number;
  xpEarned: number;
  timeSpent: number;
}

export type QuizType = 'multiple-choice' | 'audio' | 'type-romaji' | 'matching' | 'timed';

export interface QuizQuestion {
  id: string;
  type: QuizType;
  character?: HiraganaCharacter;
  options?: string[];
  correctAnswer: string;
  timeLimit?: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  type: 'streak' | 'characters' | 'quizzes' | 'accuracy';
}

export const LEVEL_THRESHOLDS = [
  { level: 1, xp: 0 },
  { level: 2, xp: 100 },
  { level: 3, xp: 300 },
  { level: 4, xp: 600 },
  { level: 5, xp: 1000 },
  { level: 6, xp: 1500 },
  { level: 7, xp: 2200 },
  { level: 8, xp: 3000 },
  { level: 9, xp: 4000 },
  { level: 10, xp: 5500 },
];

export function calculateLevel(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].xp) {
      return LEVEL_THRESHOLDS[i].level;
    }
  }
  return 1;
}

export function getXpForNextLevel(currentLevel: number): number {
  if (currentLevel >= 10) return LEVEL_THRESHOLDS[9].xp;
  return LEVEL_THRESHOLDS[currentLevel].xp;
}
