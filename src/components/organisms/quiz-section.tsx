'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Play, ArrowRight, Check, X, RotateCcw, Zap, Star, Award } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionHeader } from '@/components/molecules/section-header';
import { SourcesList } from '@/components/molecules/sources-list';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { useToast } from '@/hooks/use-toast';

const QUIZ_THEMES = [
  { value: 'all', label: 'Tous les thèmes' },
  { value: 'origins', label: 'Origines' },
  { value: 'colonial', label: 'Colonial' },
  { value: 'revolution', label: 'Révolution' },
  { value: 'independence', label: 'Indépendance' },
  { value: 'modern', label: 'Moderne' },
  { value: 'culture', label: 'Culture' },
] as const;

function getDifficultyBadgeClass(difficulty?: string) {
  switch (difficulty) {
    case 'hard':
      return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
    case 'medium':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
    default:
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
  }
}

function getDifficultyLabel(difficulty?: string) {
  switch (difficulty) {
    case 'hard': return 'Difficile';
    case 'medium': return 'Moyen';
    default: return 'Facile';
  }
}

export function QuizSection() {
  const { currentQuiz, startQuiz, answerQuiz, nextQuizQuestion, completeQuiz, resetQuiz } = useAppStore();
  const { toast } = useToast();
  const [theme, setTheme] = useState('all');

  const fetchQuiz = useCallback(
    async (quizTheme: string) => {
      try {
        const res = await fetch(`/api/quiz?theme=${quizTheme}&count=5`);
        const data = await res.json();
        if (data.success) startQuiz(data.questions);
      } catch {
        toast({ title: 'Erreur', description: 'Erreur lors du chargement du quiz', variant: 'destructive' });
      }
    },
    [startQuiz, toast],
  );

  const handleAnswer = (answerIndex: number) => {
    answerQuiz(answerIndex);
  };

  const handleNext = () => {
    const quiz = useAppStore.getState().currentQuiz;
    if (!quiz) return;
    if (quiz.currentIndex >= quiz.questions.length - 1) {
      completeQuiz(theme);
    } else {
      nextQuizQuestion();
    }
  };

  return (
    <section id="quiz" className="py-20 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <SectionHeader
            badge={{
              label: 'Quiz Interactif',
              icon: BookOpen,
              className: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
            }}
            title="Testez vos connaissances"
            description="Mettez à l'épreuve ce que vous avez appris avec nos quiz thématiques. Gagnez des XP et débloquez des badges !"
          />

          {!currentQuiz ? (
            <motion.div variants={fadeInUp}>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Choisissez un thème</CardTitle>
                  <CardDescription>Sélectionnez un thème ou mélangez tout</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {QUIZ_THEMES.map((t) => (
                      <Button
                        key={t.value}
                        variant={theme === t.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setTheme(t.value)}
                        className="rounded-full"
                      >
                        {t.label}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg"
                  onClick={() => fetchQuiz(theme)}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Commencer le Quiz
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">
                <Card className="text-center p-4">
                  <Zap className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">+10 XP</div>
                  <div className="text-xs text-muted-foreground">par bonne réponse</div>
                </Card>
                <Card className="text-center p-4">
                  <Star className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">5</div>
                  <div className="text-xs text-muted-foreground">questions par quiz</div>
                </Card>
                <Card className="text-center p-4">
                  <Award className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">Badges</div>
                  <div className="text-xs text-muted-foreground">à débloquer</div>
                </Card>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              {!currentQuiz.isComplete ? (
                <Card className="overflow-hidden">
                  <div className="h-1.5 bg-muted">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${((currentQuiz.currentIndex + 1) / currentQuiz.questions.length) * 100}%`,
                      }}
                    />
                  </div>

                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        Question {currentQuiz.currentIndex + 1}/{currentQuiz.questions.length}
                      </Badge>
                      <Badge className={getDifficultyBadgeClass(currentQuiz.questions[currentQuiz.currentIndex]?.difficulty)}>
                        {getDifficultyLabel(currentQuiz.questions[currentQuiz.currentIndex]?.difficulty)}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl mt-4">
                      {currentQuiz.questions[currentQuiz.currentIndex]?.question}
                    </CardTitle>
                  </CardHeader>

                  <CardContent>
                    {(() => {
                      const currentQuestion = currentQuiz.questions[currentQuiz.currentIndex];
                      if (!currentQuestion) return null;
                      const hasAnswered = currentQuiz.answers.length > currentQuiz.currentIndex;

                      return hasAnswered ? (
                      <>
                        <div className="space-y-3 mb-6">
                          {currentQuestion.options.map((opt, i) => {
                            const isCorrect = i === currentQuestion.correctIndex;
                            const isSelected = i === currentQuiz.answers[currentQuiz.currentIndex];
                            return (
                              <div
                                key={i}
                                className={`p-4 rounded-xl border-2 flex items-center gap-3 ${
                                  isCorrect
                                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20'
                                    : isSelected
                                      ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
                                      : 'border-border bg-card'
                                }`}
                              >
                                {isCorrect ? (
                                  <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                                ) : isSelected ? (
                                  <X className="w-5 h-5 text-red-600 shrink-0" />
                                ) : (
                                  <div className="w-5 h-5 shrink-0" />
                                )}
                                <span className={isCorrect || isSelected ? 'font-medium' : 'text-muted-foreground'}>
                                  {opt}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="bg-muted rounded-xl p-4 mb-6">
                          <p className="text-sm font-medium mb-1">💡 Explication</p>
                          <p className="text-sm text-muted-foreground">
                            {currentQuestion.explanation}
                          </p>
                        </div>

                        {currentQuestion.sources && currentQuestion.sources.length > 0 && (
                          <SourcesList sources={currentQuestion.sources} />
                        )}

                        <Button onClick={handleNext} className="w-full" size="lg">
                          {currentQuiz.currentIndex >= currentQuiz.questions.length - 1
                            ? 'Voir les résultats'
                            : 'Question suivante'}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </>
                    ) : (
                      <div className="space-y-3">
                        {currentQuestion.options.map((opt, i) => (
                          <motion.button
                            key={i}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => handleAnswer(i)}
                            className="w-full p-4 rounded-xl border-2 border-border bg-card text-left hover:border-purple-400 hover:shadow-md transition-all duration-200 flex items-center gap-3"
                          >
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm shrink-0">
                              {String.fromCharCode(65 + i)}
                            </div>
                            <span>{opt}</span>
                          </motion.button>
                        ))}
                      </div>
                    );
                    })()}
                  </CardContent>
                </Card>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                  <Card className="text-center overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-purple-600 to-pink-600" />
                    <CardHeader>
                      <div className="text-6xl mb-4">
                        {currentQuiz.score === currentQuiz.questions.length
                          ? '🏆'
                          : currentQuiz.score >= 3
                            ? '🌟'
                            : currentQuiz.score >= 2
                              ? '📚'
                              : '💪'}
                      </div>
                      <CardTitle className="text-2xl">Quiz terminé !</CardTitle>
                      <CardDescription className="text-lg">
                        {currentQuiz.score}/{currentQuiz.questions.length} bonnes réponses
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="max-w-xs mx-auto mb-6">
                        <div className="relative w-32 h-32 mx-auto mb-4">
                          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-muted" strokeWidth="8" />
                            <circle
                              cx="50" cy="50" r="40" fill="none" stroke="url(#quiz-gradient)" strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={`${(currentQuiz.score / currentQuiz.questions.length) * 251} 251`}
                            />
                            <defs>
                              <linearGradient id="quiz-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#9333ea" />
                                <stop offset="100%" stopColor="#ec4899" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-3xl font-bold">
                              {Math.round((currentQuiz.score / currentQuiz.questions.length) * 100)}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-amber-600 mb-6">
                        <Zap className="w-5 h-5" />
                        <span className="font-semibold">+{25 + currentQuiz.score * 10} XP gagnés</span>
                      </div>

                      <div className="flex gap-3 justify-center">
                        <Button variant="outline" onClick={resetQuiz}>
                          <RotateCcw className="w-4 h-4 mr-2" />
                          Nouveau quiz
                        </Button>
                        <Button
                          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                          onClick={() => {
                            resetQuiz();
                            fetchQuiz(theme);
                          }}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Rejouer
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
