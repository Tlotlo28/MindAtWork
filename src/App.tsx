import { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { FieldSelection } from './components/FieldSelection';
import { SubcategorySelection } from './components/SubcategorySelection';
import { QuizScreen } from './components/QuizScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { Field, Subcategory, QuizAnswer } from './types/database';
import { ThemeProvider } from './contexts/ThemeContext';

type Screen = 'welcome' | 'field-selection' | 'subcategory-selection' | 'quiz' | 'results';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [selectedField, setSelectedField] = useState<Field | null>(null);
  const [selectedSubcategories, setSelectedSubcategories] = useState<Subcategory[]>([]);
  const [isTimerMode, setIsTimerMode] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);
  const [timeTaken, setTimeTaken] = useState(0);

  function handleStart() {
    setCurrentScreen('field-selection');
  }

  function handleFieldSelect(field: Field) {
    setSelectedField(field);
    setCurrentScreen('subcategory-selection');
  }

  function handleStartQuiz(subcategories: Subcategory[], timerMode: boolean) {
    setSelectedSubcategories(subcategories);
    setIsTimerMode(timerMode);
    setCurrentScreen('quiz');
  }

  function handleQuizComplete(answers: QuizAnswer[], time: number) {
    setQuizAnswers(answers);
    setTimeTaken(time);
    setCurrentScreen('results');
  }

  function handleRetry() {
    setCurrentScreen('subcategory-selection');
  }

  function handleHome() {
    setCurrentScreen('welcome');
    setSelectedField(null);
    setSelectedSubcategories([]);
    setQuizAnswers([]);
    setTimeTaken(0);
  }

  return (
    <ThemeProvider>
      {currentScreen === 'welcome' && (
        <WelcomeScreen onStart={handleStart} />
      )}

      {currentScreen === 'field-selection' && (
        <FieldSelection
          onFieldSelect={handleFieldSelect}
          onBack={handleHome}
        />
      )}

      {currentScreen === 'subcategory-selection' && selectedField && (
        <SubcategorySelection
          field={selectedField}
          onStartQuiz={handleStartQuiz}
          onBack={() => setCurrentScreen('field-selection')}
        />
      )}

      {currentScreen === 'quiz' && selectedField && (
        <QuizScreen
          field={selectedField}
          subcategories={selectedSubcategories}
          isTimerMode={isTimerMode}
          onComplete={handleQuizComplete}
          onExit={() => setCurrentScreen('subcategory-selection')}
        />
      )}

      {currentScreen === 'results' && selectedField && (
        <ResultsScreen
          field={selectedField}
          answers={quizAnswers}
          timeTaken={timeTaken}
          onRetry={handleRetry}
          onHome={handleHome}
        />
      )}
    </ThemeProvider>
  );
}

export default App;
