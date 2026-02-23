export type GrammarRule =
  | "completed_action"
  | "habitual_action"
  | "interrupted_action"
  | "description"
  | "emotion_state"
  | "duration_with_endpoint"
  | "simultaneous_actions"
  | "sequence_of_events"
  | "time_marker";

export type Tense = "passé composé" | "imparfait";

export interface QuizQuestion {
  id: number;
  sentence: string;
  correctAnswer: string;
  wrongAnswer: string;
  correctTense: Tense;
  wrongTense: Tense;
  verb: string;
  translation: string;
  explanation: string;
  wrongExplanation: string;
  rule: GrammarRule;
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: string;
  isCorrect: boolean;
}

export type Phase = "start" | "playing" | "finished";

export interface QuizState {
  phase: Phase;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: UserAnswer[];
  score: number;
  showingFeedback: boolean;
}
