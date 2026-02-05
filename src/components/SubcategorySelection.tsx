import { useState, useEffect } from 'react';
import { ArrowLeft, Loader2, Clock, Zap } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Field, Subcategory } from '../types/database';

interface SubcategorySelectionProps {
  field: Field;
  onStartQuiz: (subcategories: Subcategory[], isTimerMode: boolean) => void;
  onBack: () => void;
}

export function SubcategorySelection({ field, onStartQuiz, onBack }: SubcategorySelectionProps) {
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [isTimerMode, setIsTimerMode] = useState(false);

  useEffect(() => {
    loadSubcategories();
  }, [field.id]);

  async function loadSubcategories() {
    try {
      const { data, error } = await supabase
        .from('subcategories')
        .select('*')
        .eq('field_id', field.id)
        .order('name');

      if (error) throw error;
      setSubcategories(data || []);
    } catch (error) {
      console.error('Error loading subcategories:', error);
    } finally {
      setLoading(false);
    }
  }

  function toggleSubcategory(subcategoryId: string) {
    const newSelected = new Set(selectedSubcategories);
    if (newSelected.has(subcategoryId)) {
      newSelected.delete(subcategoryId);
    } else {
      newSelected.add(subcategoryId);
    }
    setSelectedSubcategories(newSelected);
  }

  function selectAll() {
    setSelectedSubcategories(new Set(subcategories.map(s => s.id)));
  }

  function handleStart() {
    const selected = subcategories.filter(s => selectedSubcategories.has(s.id));
    if (selected.length === 0) {
      selectAll();
      onStartQuiz(subcategories, isTimerMode);
    } else {
      onStartQuiz(selected, isTimerMode);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Fields</span>
        </button>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-6 border border-gray-100 dark:border-slate-700">
          <div className="flex items-center gap-4 mb-4">
            <div
              className="p-3 rounded-2xl"
              style={{ backgroundColor: `${field.color}15` }}
            >
              <span className="text-2xl">📚</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {field.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {field.description}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-6 border border-gray-100 dark:border-slate-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Select Topics (Optional)
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm">
            Choose specific topics or leave all unselected to test on everything
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {subcategories.map((subcategory) => (
              <button
                key={subcategory.id}
                onClick={() => toggleSubcategory(subcategory.id)}
                className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left ${
                  selectedSubcategories.has(subcategory.id)
                    ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
                    : 'border-gray-200 dark:border-slate-700 hover:border-cyan-300 dark:hover:border-cyan-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center mt-0.5 transition-colors ${
                    selectedSubcategories.has(subcategory.id)
                      ? 'border-cyan-500 bg-cyan-500'
                      : 'border-gray-300 dark:border-slate-600'
                  }`}>
                    {selectedSubcategories.has(subcategory.id) && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {subcategory.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {subcategory.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={selectAll}
            className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium text-sm"
          >
            Select All Topics
          </button>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-8 mb-6 border border-gray-100 dark:border-slate-700">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Quiz Mode
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setIsTimerMode(false)}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                !isTimerMode
                  ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
                  : 'border-gray-200 dark:border-slate-700 hover:border-cyan-300'
              }`}
            >
              <Zap className={`w-8 h-8 mb-3 ${!isTimerMode ? 'text-cyan-500' : 'text-gray-400'}`} />
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Learning Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Take your time, no pressure
              </p>
            </button>

            <button
              onClick={() => setIsTimerMode(true)}
              className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                isTimerMode
                  ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
                  : 'border-gray-200 dark:border-slate-700 hover:border-cyan-300'
              }`}
            >
              <Clock className={`w-8 h-8 mb-3 ${isTimerMode ? 'text-cyan-500' : 'text-gray-400'}`} />
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">Timer Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Challenge yourself with time tracking
              </p>
            </button>
          </div>
        </div>

        <button
          onClick={handleStart}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-5 px-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}
