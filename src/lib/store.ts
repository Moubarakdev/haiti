import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  // User
  userId: string;
  country: string;
  displayName: string;
  xp: number;
  level: number;
  countriesExplored: string[];

  // Quiz state
  currentQuiz: {
    questions: Array<{
      id: string;
      question: string;
      options: string[];
      correctIndex: number;
      explanation: string;
      difficulty: string;
      theme: string;
      sources?: Array<{ title: string; url: string; domain?: string }>;
    }>;
    currentIndex: number;
    answers: number[];
    score: number;
    isComplete: boolean;
  } | null;
  quizHistory: Array<{ theme: string; score: number; total: number; date: string }>;

  // Narration state
  currentNarration: {
    country: string;
    content: string;
    isLoading: boolean;
  } | null;

  // Badges
  earnedBadges: string[];

  // Thematic paths progress
  completedPaths: string[];
  viewedPaths: string[];

  // Active section
  activeSection: string;

  // Actions
  setUser: (userId: string) => void;
  setCountry: (country: string) => void;
  setDisplayName: (name: string) => void;
  addXP: (amount: number) => void;
  addCountryExplored: (country: string) => void;

  startQuiz: (questions: Array<{ id: string; question: string; options: string[]; correctIndex: number; explanation: string; difficulty: string; theme: string; sources?: Array<{ title: string; url: string; domain?: string }> }>) => void;
  answerQuiz: (answerIndex: number) => void;
  nextQuizQuestion: () => void;
  completeQuiz: (theme: string) => void;
  resetQuiz: () => void;

  setNarration: (country: string, content: string) => void;
  setNarrationLoading: (loading: boolean) => void;

  earnBadge: (badgeKey: string) => void;
  completePath: (pathId: string) => void;
  viewPath: (pathId: string) => void;

  setActiveSection: (section: string) => void;
}

const initialQuiz = {
  questions: [],
  currentIndex: 0,
  answers: [],
  score: 0,
  isComplete: false,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      userId: '',
      country: '',
      displayName: 'Explorateur',
      xp: 0,
      level: 1,
      countriesExplored: [],
      currentQuiz: null,
      quizHistory: [],
      currentNarration: null,
      earnedBadges: [],
      completedPaths: [],
      viewedPaths: [],
      activeSection: 'hero',

      // User actions
      setUser: (userId) => set({ userId }),
      setCountry: (country) => set({ country }),
      setDisplayName: (name) => set({ displayName: name }),
      addXP: (amount) => {
        const newXp = get().xp + amount;
        const newLevel = Math.floor(newXp / 100) + 1;
        set({ xp: newXp, level: newLevel });
      },
      addCountryExplored: (country) => {
        const current = get().countriesExplored;
        if (!current.includes(country)) {
          set({ countriesExplored: [...current, country] });
          const state = get();
          if (state.countriesExplored.length >= 5) {
            get().earnBadge('5_countries');
          }
        }
      },

      // Quiz actions
      startQuiz: (questions) => set({
        currentQuiz: { ...initialQuiz, questions }
      }),
      answerQuiz: (answerIndex) => {
        const quiz = get().currentQuiz;
        if (!quiz) return;
        const question = quiz.questions[quiz.currentIndex];
        const isCorrect = answerIndex === question.correctIndex;
        const newScore = isCorrect ? quiz.score + 1 : quiz.score;
        const newAnswers = [...quiz.answers, answerIndex];
        set({
          currentQuiz: {
            ...quiz,
            answers: newAnswers,
            score: newScore,
          }
        });
        if (isCorrect) {
          get().addXP(10);
        }
      },
      nextQuizQuestion: () => {
        const quiz = get().currentQuiz;
        if (!quiz) return;
        const isLast = quiz.currentIndex >= quiz.questions.length - 1;
        set({
          currentQuiz: {
            ...quiz,
            currentIndex: isLast ? quiz.currentIndex : quiz.currentIndex + 1,
            isComplete: isLast,
          }
        });
      },
      completeQuiz: (theme) => {
        const quiz = get().currentQuiz;
        if (!quiz) return;
        const newHistory = [...get().quizHistory, {
          theme,
          score: quiz.score,
          total: quiz.questions.length,
          date: new Date().toISOString(),
        }];
        set({ quizHistory: newHistory });

        // Check badges
        const totalCorrect = get().quizHistory.reduce((sum, h) => sum + h.score, 0) + quiz.score;
        if (totalCorrect >= 3) get().earnBadge('quiz_3_correct');
        if (quiz.score === quiz.questions.length) get().earnBadge('quiz_perfect');

        get().addXP(25);
      },
      resetQuiz: () => set({ currentQuiz: null }),

      // Narration actions
      setNarration: (country, content) => set({
        currentNarration: { country, content, isLoading: false }
      }),
      setNarrationLoading: (loading) => {
        const current = get().currentNarration;
        if (current) {
          set({ currentNarration: { ...current, isLoading: loading } });
        } else {
          set({ currentNarration: { country: '', content: '', isLoading: loading } });
        }
      },

      // Badge actions
      earnBadge: (badgeKey) => {
        const current = get().earnedBadges;
        if (!current.includes(badgeKey)) {
          set({ earnedBadges: [...current, badgeKey] });
          get().addXP(50);
        }
      },

      // Path actions
      completePath: (pathId) => {
        const current = get().completedPaths;
        if (!current.includes(pathId)) {
          set({ completedPaths: [...current, pathId] });
          get().earnBadge('path_complete');
          get().addXP(50);
          if (get().completedPaths.length >= 6) {
            get().earnBadge('all_paths');
          }
        }
      },
      viewPath: (pathId) => {
        const current = get().viewedPaths;
        if (!current.includes(pathId)) {
          set({ viewedPaths: [...current, pathId] });
        }
      },

      // Navigation
      setActiveSection: (section) => set({ activeSection: section }),
    }),
    {
      name: 'haiti-history-storage',
      partialize: (state) => ({
        userId: state.userId,
        country: state.country,
        displayName: state.displayName,
        xp: state.xp,
        level: state.level,
        countriesExplored: state.countriesExplored,
        quizHistory: state.quizHistory,
        earnedBadges: state.earnedBadges,
        completedPaths: state.completedPaths,
        viewedPaths: state.viewedPaths,
        currentNarration: state.currentNarration,
      }),
    }
  )
);
