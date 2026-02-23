import { useState, useCallback } from "react";
import type { QuizQuestion, QuizState, UserAnswer } from "../types/quiz";
import { questions as allQuestions } from "../data/questions";

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const initialState: QuizState = {
  phase: "start",
  questions: [],
  currentIndex: 0,
  answers: [],
  score: 0,
  showingFeedback: false,
};

export function useQuiz() {
  const [state, setState] = useState<QuizState>(initialState);

  const start = useCallback(() => {
    setState({
      phase: "playing",
      questions: shuffle(allQuestions),
      currentIndex: 0,
      answers: [],
      score: 0,
      showingFeedback: false,
    });
  }, []);

  const submitAnswer = useCallback((selectedAnswer: string) => {
    setState((prev) => {
      if (prev.showingFeedback) return prev;
      const currentQuestion = prev.questions[prev.currentIndex];
      const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
      const answer: UserAnswer = {
        questionId: currentQuestion.id,
        selectedAnswer,
        isCorrect,
      };
      return {
        ...prev,
        answers: [...prev.answers, answer],
        score: isCorrect ? prev.score + 1 : prev.score,
        showingFeedback: true,
      };
    });
  }, []);

  const nextQuestion = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentIndex + 1;
      if (nextIndex >= prev.questions.length) {
        return { ...prev, phase: "finished", showingFeedback: false };
      }
      return {
        ...prev,
        currentIndex: nextIndex,
        showingFeedback: false,
      };
    });
  }, []);

  const restart = useCallback(() => {
    start();
  }, [start]);

  const currentQuestion: QuizQuestion | null =
    state.phase === "playing" ? state.questions[state.currentIndex] : null;

  const lastAnswer: UserAnswer | null =
    state.answers.length > 0 ? state.answers[state.answers.length - 1] : null;

  return {
    ...state,
    currentQuestion,
    lastAnswer,
    start,
    submitAnswer,
    nextQuestion,
    restart,
  };
}
