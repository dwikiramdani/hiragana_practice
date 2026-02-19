'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { UserProgress } from '@/types';
import { calculateLevel } from '@/types';

interface ProgressContextType {
  progress: UserProgress;
  updateProgress: (updates: Partial<UserProgress>) => void;
  addXp: (amount: number) => void;
  markCharacterMastered: (characterId: string) => void;
  completeLesson: (lessonId: string) => void;
  addQuizResult: (result: Omit<UserProgress['quizResults'][0], 'id'>) => void;
  resetProgress: () => void;
}

const defaultProgress: UserProgress = {
  userId: 'guest',
  xp: 0,
  level: 1,
  streak: 0,
  lastStudyDate: null,
  masteredCharacters: [],
  completedLessons: [],
  quizResults: [],
  totalQuestionsAnswered: 0,
  correctAnswers: 0,
};

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('hiragana-progress');
    if (saved) {
      try {
        setProgress(JSON.parse(saved));
      } catch {
        setProgress(defaultProgress);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('hiragana-progress', JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  const updateProgress = (updates: Partial<UserProgress>) => {
    setProgress(prev => {
      const newProgress = { ...prev, ...updates };
      if (updates.xp !== undefined) {
        newProgress.level = calculateLevel(updates.xp);
      }
      return newProgress;
    });
  };

  const addXp = (amount: number) => {
    setProgress(prev => {
      const newXp = prev.xp + amount;
      return {
        ...prev,
        xp: newXp,
        level: calculateLevel(newXp),
      };
    });
  };

  const markCharacterMastered = (characterId: string) => {
    setProgress(prev => {
      if (prev.masteredCharacters.includes(characterId)) {
        return prev;
      }
      return {
        ...prev,
        masteredCharacters: [...prev.masteredCharacters, characterId],
      };
    });
  };

  const completeLesson = (lessonId: string) => {
    setProgress(prev => {
      if (prev.completedLessons.includes(lessonId)) {
        return prev;
      }
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  };

  const addQuizResult = (result: Omit<UserProgress['quizResults'][0], 'id'>) => {
    setProgress(prev => {
      const newResult = { ...result, id: Date.now().toString() };
      const streak = calculateStreak(prev.lastStudyDate);
      return {
        ...prev,
        quizResults: [...prev.quizResults, newResult],
        totalQuestionsAnswered: prev.totalQuestionsAnswered + result.totalQuestions,
        correctAnswers: prev.correctAnswers + (result.score * result.totalQuestions / 100),
        lastStudyDate: new Date().toISOString().split('T')[0],
        streak,
      };
    });
  };

  const calculateStreak = (lastDate: string | null): number => {
    if (!lastDate) return 1;
    const today = new Date();
    const last = new Date(lastDate);
    const diff = Math.floor((today.getTime() - last.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return progress.streak;
    if (diff === 1) return progress.streak + 1;
    return 1;
  };

  const resetProgress = () => {
    setProgress(defaultProgress);
    localStorage.removeItem('hiragana-progress');
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      updateProgress,
      addXp,
      markCharacterMastered,
      completeLesson,
      addQuizResult,
      resetProgress,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
