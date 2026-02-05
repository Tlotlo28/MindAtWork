import { useState, useEffect } from 'react';
import { ArrowRight, Clock, CheckCircle, XCircle, Brain, SkipForward, X } from 'lucide-react';
import { Field, Subcategory, Question, QuizAnswer } from '../types/database';
import { supabase } from '../lib/supabase';
import { useTheme } from '../contexts/ThemeContext';

interface QuizScreenProps {
  field: Field;
  subcategories: Subcategory[];
  isTimerMode: boolean;
  onComplete: (answers: QuizAnswer[], timeTaken: number) => void;
  onExit: () => void;
}

export function QuizScreen({ field, subcategories, isTimerMode, onComplete, onExit }: QuizScreenProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [startTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [loading, setLoading] = useState(true);
  const { soundEnabled } = useTheme();

  useEffect(() => {
    loadQuestions();
  }, []);

  useEffect(() => {
    if (isTimerMode) {
      const interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isTimerMode, startTime]);

  async function loadQuestions() {
    try {
      let query = supabase
        .from('questions')
        .select('*')
        .eq('field_id', field.id);

      if (subcategories.length > 0) {
        query = query.in('subcategory_id', subcategories.map(s => s.id));
      }

      const { data, error } = await query;

      if (error) {
        console.error('Supabase error:', error);
        throw error;
      }

      console.log('Loaded questions:', data?.length);

      if (!data || data.length === 0) {
        console.warn('No questions found for field:', field.id);
      }

      const shuffled = (data || []).sort(() => Math.random() - 0.5);
      setQuestions(shuffled);
    } catch (error) {
      console.error('Error loading questions:', error);
      alert('Failed to load questions. Please refresh and try again.');
    } finally {
      setLoading(false);
    }
  }

  function playSound(isCorrect: boolean) {
    if (!soundEnabled) return;
    const audio = new Audio(isCorrect
      ? 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBi2J0fPTgjMGHm7A7+OZUQ0PVqzn77BdGAg+ltrzxnMnBSuBzvLaiTcIGWi77eefTRAMUKfj8LZjHAY4ktfyzHksBSR3x/DdkEAKFF606+uoVRQKRp/g8r5sIQYtidHz04IzBh5uwO/jmVENDlWs5++wXRgIPpba88ZzJwUrgs7y2ok3CBlou+3nn00QDFA='
      : 'data:audio/wav;base64,UklGRl9GAQBXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQUFAQCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIA='
    );
    audio.volume = 0.3;
    audio.play().catch(() => {});
  }

  function handleAnswerSelect(answer: string) {
    if (showExplanation) return;
    setSelectedAnswer(answer);
  }

  function handleSubmit() {
    if (!selectedAnswer) return;

    const currentQuestion = questions[currentIndex];
    const isCorrect = selectedAnswer === currentQuestion.correct_answer;

    playSound(isCorrect);

    const newAnswer: QuizAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
      question: currentQuestion
    };

    setAnswers([...answers, newAnswer]);
    setShowExplanation(true);
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      onComplete(answers, timeTaken);
    }
  }

  function handleSkip() {
    const currentQuestion = questions[currentIndex];
    const skippedAnswer: QuizAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: '',
      isCorrect: false,
      question: currentQuestion
    };

    setAnswers([...answers, skippedAnswer]);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      onComplete(answers, timeTaken);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 flex items-center justify-center p-4">
        <div className="text-center">
          <Brain className="w-16 h-16 text-cyan-500 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-2">Loading questions...</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Preparing your quiz</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 text-center border border-gray-100 dark:border-slate-700">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            No Questions Available
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We couldn't find any questions for this category. Please try another field or subcategory.
          </p>
          <button
            onClick={onExit}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isCorrect = selectedAnswer === currentQuestion.correct_answer;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setShowExitConfirm(true)}
          className="mb-4 p-3 rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-slate-700"
          aria-label="Exit quiz"
        >
          <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100 dark:border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Question {currentIndex + 1} of {questions.length}
              </p>
              <div className="w-48 h-2 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {isTimerMode && (
              <div className="flex items-center gap-2 px-4 py-2 bg-cyan-50 dark:bg-cyan-900/20 rounded-2xl">
                <Clock className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                <span className="font-mono font-bold text-cyan-600 dark:text-cyan-400">
                  {Math.floor(elapsedTime / 60)}:{(elapsedTime % 60).toString().padStart(2, '0')}
                </span>
              </div>
            )}
          </div>

          {currentQuestion.is_brain_teaser && (
            <div className="mb-4 px-4 py-2 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-2xl inline-flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                Brain Teaser • {currentQuestion.brain_teaser_type?.replace('_', ' ')}
              </span>
            </div>
          )}

          <div className="mb-4 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl inline-flex items-center gap-2">
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8 leading-relaxed">
            {currentQuestion.question_text}
          </h2>

          <div className="space-y-3 mb-8">
            {(['a', 'b', 'c', 'd', 'e'] as const).map((option) => {
              const optionText = currentQuestion[`option_${option}`];
              const isSelected = selectedAnswer === option;
              const isCorrectAnswer = option === currentQuestion.correct_answer;
              const showResult = showExplanation;

              let buttonClass = 'p-4 md:p-5 rounded-2xl border-2 transition-all duration-300 text-left w-full ';

              if (showResult) {
                if (isCorrectAnswer) {
                  buttonClass += 'border-green-500 bg-green-50 dark:bg-green-900/20';
                } else if (isSelected && !isCorrect) {
                  buttonClass += 'border-red-500 bg-red-50 dark:bg-red-900/20';
                } else {
                  buttonClass += 'border-gray-200 dark:border-slate-700 opacity-50';
                }
              } else if (isSelected) {
                buttonClass += 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20 scale-[1.02]';
              } else {
                buttonClass += 'border-gray-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-700 hover:scale-[1.01]';
              }

              return (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showExplanation}
                  className={buttonClass}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${
                      showResult && isCorrectAnswer
                        ? 'bg-green-500 text-white'
                        : showResult && isSelected && !isCorrect
                        ? 'bg-red-500 text-white'
                        : isSelected
                        ? 'bg-cyan-500 text-white'
                        : 'bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300'
                    }`}>
                      {option.toUpperCase()}
                    </div>
                    <span className="flex-1 text-gray-900 dark:text-white font-medium">
                      {optionText}
                    </span>
                    {showResult && isCorrectAnswer && (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <XCircle className="w-6 h-6 text-red-500" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {showExplanation && (
            <div className={`p-6 rounded-2xl mb-6 animate-fade-in ${
              isCorrect
                ? 'bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800'
                : 'bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800'
            }`}>
              <div className="flex items-start gap-3 mb-3">
                {isCorrect ? (
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0 mt-1" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-1" />
                )}
                <div>
                  <h3 className={`font-bold text-lg mb-2 ${
                    isCorrect ? 'text-green-900 dark:text-green-100' : 'text-red-900 dark:text-red-100'
                  }`}>
                    {isCorrect ? 'Correct!' : 'Not quite right'}
                  </h3>
                  <p className={`leading-relaxed ${
                    isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                  }`}>
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-3">
            {!showExplanation && (
              <>
                <button
                  onClick={handleSkip}
                  className="flex-1 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-200 font-bold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <SkipForward className="w-5 h-5" />
                  Skip
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                  className="flex-[2] bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Check Answer
                </button>
              </>
            )}

            {showExplanation && (
              <button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                {currentIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {showExitConfirm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-6 md:p-8 max-w-md w-full border border-gray-100 dark:border-slate-700 animate-slide-up">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Exit Quiz?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Your progress will be lost. Are you sure you want to exit?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-700 dark:text-gray-200 font-bold py-3 px-6 rounded-2xl transition-all duration-300"
                >
                  Continue Quiz
                </button>
                <button
                  onClick={onExit}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-300"
                >
                  Exit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
