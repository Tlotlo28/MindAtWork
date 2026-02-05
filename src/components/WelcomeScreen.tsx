import { Brain, Play, Target, Lightbulb, TrendingUp, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const { isDarkMode, toggleDarkMode, soundEnabled, toggleSound } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-teal-900 flex items-center justify-center p-4 transition-colors duration-300 relative">
      <div className="absolute top-4 right-4 md:top-6 md:right-6 flex gap-2 md:gap-3 z-10">
        <button
          onClick={toggleSound}
          className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          aria-label="Toggle sound"
        >
          {soundEnabled ? (
            <Volume2 className="w-5 h-5 md:w-6 md:h-6 text-cyan-600 dark:text-cyan-400" />
          ) : (
            <VolumeX className="w-5 h-5 md:w-6 md:h-6 text-gray-600 dark:text-gray-400" />
          )}
        </button>
        <button
          onClick={toggleDarkMode}
          className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? (
            <Moon className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
          ) : (
            <Sun className="w-5 h-5 md:w-6 md:h-6 text-amber-500" />
          )}
        </button>
      </div>

      <div className="max-w-2xl w-full animate-fade-in">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl p-8 md:p-12 backdrop-blur-sm border border-cyan-100 dark:border-slate-700 transition-colors duration-300">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-6 rounded-full shadow-xl">
                <Brain className="w-16 h-16 text-white" strokeWidth={2} />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
            MindAtWork
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-8 leading-relaxed">
            Test your knowledge across professional fields and discover new career paths through fun, challenging trivia
          </p>

          <div className="space-y-4 mb-8">
            <FeatureCard
              icon={<Target className="w-8 h-8 text-cyan-600 dark:text-cyan-400" strokeWidth={1.5} />}
              title="10+ Professional Fields"
              description="IT, HR, Finance, Marketing, and more"
            />
            <FeatureCard
              icon={<Lightbulb className="w-8 h-8 text-cyan-600 dark:text-cyan-400" strokeWidth={1.5} />}
              title="Learn as You Play"
              description="Get detailed explanations for every answer"
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8 text-cyan-600 dark:text-cyan-400" strokeWidth={1.5} />}
              title="Track Your Progress"
              description="See your strengths and areas to improve"
            />
          </div>

          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-5 px-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            <Play className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
            <span className="text-xl">Start Learning</span>
          </button>
        </div>

        <p className="text-center text-gray-500 dark:text-gray-400 mt-6 text-sm">
          No account needed • Start playing immediately
        </p>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-slate-700/50 dark:to-slate-700/30 border border-cyan-100 dark:border-slate-600 transition-colors duration-300">
      <div className="flex-shrink-0">{icon}</div>
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>
      </div>
    </div>
  );
}
