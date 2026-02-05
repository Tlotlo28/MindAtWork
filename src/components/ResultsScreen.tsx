import { useEffect, useState } from 'react';
import { Trophy, Target, TrendingUp, BookOpen, RotateCcw, Home, Clock, Award } from 'lucide-react';
import { Field, QuizAnswer, Subcategory } from '../types/database';
import { supabase } from '../lib/supabase';

interface ResultsScreenProps {
  field: Field;
  answers: QuizAnswer[];
  timeTaken: number;
  onRetry: () => void;
  onHome: () => void;
}

export function ResultsScreen({ field, answers, timeTaken, onRetry, onHome }: ResultsScreenProps) {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);

  useEffect(() => {
    loadSubcategories();
  }, []);

  async function loadSubcategories() {
    try {
      const { data } = await supabase
        .from('subcategories')
        .select('*')
        .eq('field_id', field.id);
      setSubcategories(data || []);
    } catch (error) {
      console.error('Error loading subcategories:', error);
    }
  }

  const correctAnswers = answers.filter(a => a.isCorrect).length;
  const incorrectAnswers = answers.filter(a => !a.isCorrect && a.selectedAnswer).length;
  const skippedQuestions = answers.filter(a => !a.selectedAnswer).length;
  const percentage = Math.round((correctAnswers / answers.length) * 100);

  const performanceLevel =
    percentage >= 90 ? 'Expert' :
    percentage >= 70 ? 'Advanced' :
    percentage >= 50 ? 'Intermediate' : 'Beginner';

  const performanceColor =
    performanceLevel === 'Expert' ? 'text-purple-600' :
    performanceLevel === 'Advanced' ? 'text-green-600' :
    performanceLevel === 'Intermediate' ? 'text-blue-600' : 'text-orange-600';

  const performanceGradient =
    performanceLevel === 'Expert' ? 'from-purple-500 to-pink-500' :
    performanceLevel === 'Advanced' ? 'from-green-500 to-emerald-500' :
    performanceLevel === 'Intermediate' ? 'from-blue-500 to-cyan-500' : 'from-orange-500 to-amber-500';

  const subcategoryPerformance = subcategories.map(sub => {
    const subAnswers = answers.filter(a => a.question.subcategory_id === sub.id);
    const subCorrect = subAnswers.filter(a => a.isCorrect).length;
    return {
      subcategory: sub,
      total: subAnswers.length,
      correct: subCorrect,
      percentage: subAnswers.length > 0 ? (subCorrect / subAnswers.length) * 100 : 0
    };
  }).filter(s => s.total > 0);

  const strongAreas = subcategoryPerformance
    .filter(s => s.percentage >= 70)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 3);

  const improvementAreas = subcategoryPerformance
    .filter(s => s.percentage < 70)
    .sort((a, b) => a.percentage - b.percentage)
    .slice(0, 3);

  const learningPoints = answers
    .filter(a => !a.isCorrect || a.question.is_brain_teaser)
    .slice(0, 5);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-6 md:p-10 mb-6 border border-gray-100 dark:border-slate-700 relative overflow-hidden">
          <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${performanceGradient}`}></div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 mb-4 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <Trophy className="w-12 h-12 text-white relative z-10" strokeWidth={2} />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Quiz Complete!
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {field.name}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={<Target className="w-6 h-6" />}
              label="Score"
              value={`${correctAnswers}/${answers.length}`}
              color="text-cyan-600 dark:text-cyan-400"
            />
            <StatCard
              icon={<Award className="w-6 h-6" />}
              label="Percentage"
              value={`${percentage}%`}
              color="text-blue-600 dark:text-blue-400"
            />
            <StatCard
              icon={<TrendingUp className="w-6 h-6" />}
              label="Level"
              value={performanceLevel}
              color={performanceColor}
            />
            <StatCard
              icon={<Clock className="w-6 h-6" />}
              label="Time"
              value={formatTime(timeTaken)}
              color="text-purple-600 dark:text-purple-400"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                {correctAnswers}
              </div>
              <div className="text-sm text-green-700 dark:text-green-300">Correct</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="text-3xl font-bold text-red-600 dark:text-red-400 mb-1">
                {incorrectAnswers}
              </div>
              <div className="text-sm text-red-700 dark:text-red-300">Incorrect</div>
            </div>
            <div className="text-center p-4 rounded-2xl bg-gray-50 dark:bg-slate-700/50 border border-gray-200 dark:border-slate-600">
              <div className="text-3xl font-bold text-gray-600 dark:text-gray-400 mb-1">
                {skippedQuestions}
              </div>
              <div className="text-sm text-gray-700 dark:text-gray-300">Skipped</div>
            </div>
          </div>
        </div>

        {strongAreas.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-6 border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-green-50 dark:bg-green-900/20">
                <Trophy className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Your Strengths
              </h2>
            </div>
            <div className="space-y-3">
              {strongAreas.map((area, index) => (
                <div key={index} className="p-4 rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {area.subcategory.name}
                    </span>
                    <span className="text-green-600 dark:text-green-400 font-bold">
                      {Math.round(area.percentage)}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-green-100 dark:bg-green-900/40 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                      style={{ width: `${area.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {improvementAreas.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-6 border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-900/20">
                <Target className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Areas to Improve
              </h2>
            </div>
            <div className="space-y-3">
              {improvementAreas.map((area, index) => (
                <div key={index} className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {area.subcategory.name}
                    </span>
                    <span className="text-orange-600 dark:text-orange-400 font-bold">
                      {Math.round(area.percentage)}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-orange-100 dark:bg-orange-900/40 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-500"
                      style={{ width: `${area.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {learningPoints.length > 0 && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-6 border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-900/20">
                <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                What You Learned Today
              </h2>
            </div>
            <div className="space-y-4">
              {learningPoints.map((answer, index) => (
                <div key={index} className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <p className="font-medium text-gray-900 dark:text-white mb-2">
                    {answer.question.question_text}
                  </p>
                  <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                    {answer.question.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={onHome}
            className="flex-1 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 font-bold py-5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 border-2 border-gray-200 dark:border-slate-700"
          >
            <Home className="w-5 h-5" />
            Home
          </button>
          <button
            onClick={onRetry}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-700/50 border border-gray-200 dark:border-slate-600 text-center">
      <div className={`flex justify-center mb-2 ${color}`}>
        {icon}
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{label}</div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  );
}
