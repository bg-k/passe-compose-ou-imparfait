import type { QuizQuestion, UserAnswer } from "../types/quiz";

interface FeedbackProps {
  question: QuizQuestion;
  answer: UserAnswer;
  onNext: () => void;
}

export function Feedback({ question, answer, onNext }: FeedbackProps) {
  if (answer.isCorrect) {
    return (
      <div className="mt-6 animate-in fade-in">
        <div className="rounded-xl border border-success-border bg-success-soft px-6 py-5">
          <div className="flex items-center gap-2 mb-1">
            <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-green-800">Correct !</span>
          </div>
          <p className="text-sm text-green-700 mt-1">{question.translation}</p>
        </div>
        <button
          onClick={onNext}
          className="mt-4 w-full px-6 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent-hover transition-colors duration-200 cursor-pointer active:scale-[0.98]"
        >
          Suivant
        </button>
      </div>
    );
  }

  return (
    <div className="mt-6 animate-in fade-in">
      <div className="rounded-xl border border-error-border bg-error-soft px-6 py-5 space-y-3">
        <div className="flex items-center gap-2">
          <svg className="w-5 h-5 text-error" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-semibold text-red-800">Incorrect</span>
        </div>
        <div className="text-sm text-red-800 space-y-2">
          <p>
            La bonne réponse est{" "}
            <span className="font-semibold">
              {question.correctAnswer}
            </span>{" "}
            ({question.correctTense}).
          </p>
          <p className="text-red-700 italic">{question.translation}</p>
          <div className="mt-3 pt-3 border-t border-error-border space-y-3">
            <div>
              <p className="font-medium text-red-800 mb-1">Why {question.correctAnswer} ({question.correctTense})?</p>
              <p className="text-red-700">{question.explanation}</p>
            </div>
            <div>
              <p className="font-medium text-red-800 mb-1">Why not {question.wrongAnswer} ({question.wrongTense})?</p>
              <p className="text-red-700">{question.wrongExplanation}</p>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={onNext}
        className="mt-4 w-full px-6 py-3 rounded-xl bg-accent text-white font-medium hover:bg-accent-hover transition-colors duration-200 cursor-pointer active:scale-[0.98]"
      >
        Suivant
      </button>
    </div>
  );
}
