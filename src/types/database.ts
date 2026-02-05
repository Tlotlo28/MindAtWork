export interface Field {
  id: string;
  name: string;
  description: string;
  icon_name: string;
  color: string;
  created_at: string;
}

export interface Subcategory {
  id: string;
  field_id: string;
  name: string;
  description: string;
  created_at: string;
}

export interface Question {
  id: string;
  field_id: string;
  subcategory_id: string;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
  correct_answer: 'a' | 'b' | 'c' | 'd' | 'e';
  explanation: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  is_brain_teaser: boolean;
  brain_teaser_type: 'logic' | 'scenario' | 'problem_solving' | null;
  created_at: string;
}

export interface QuizAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
  question: Question;
}

export interface QuizState {
  field: Field;
  subcategories: Subcategory[];
  questions: Question[];
  currentQuestionIndex: number;
  answers: QuizAnswer[];
  startTime: Date;
  isTimerMode: boolean;
}

export interface QuizResult {
  field: Field;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  skippedQuestions: number;
  percentage: number;
  performanceLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  strongAreas: string[];
  improvementAreas: string[];
  answers: QuizAnswer[];
  timeTaken: number;
}
