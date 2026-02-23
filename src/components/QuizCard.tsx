import { useMemo } from "react";
import type { QuizQuestion } from "../types/quiz";

interface QuizCardProps {
  question: QuizQuestion;
  onAnswer: (answer: string) => void;
  disabled: boolean;
  selectedAnswer: string | null;
}

export function QuizCard({
  question,
  onAnswer,
  disabled,
  selectedAnswer,
}: QuizCardProps) {
  const choices = useMemo(() => {
    const opts = [
      { answer: question.correctAnswer, tense: question.correctTense },
      { answer: question.wrongAnswer, tense: question.wrongTense },
    ];
    return Math.random() > 0.5 ? opts : opts.reverse();
  }, [question.id]);

  const parts = question.sentence.split("___");

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="text-xl sm:text-2xl leading-relaxed font-light text-text-primary">
          {parts[0]}
          <span className="inline-block min-w-[120px] mx-1 border-b-2 border-accent/40 text-accent font-medium">
            {selectedAnswer || "\u00A0"}
          </span>
          {parts[1]}
        </p>
        <p className="mt-3 text-sm text-text-tertiary italic">
          {question.verb} — {question.correctTense === "passé composé" ? "passé composé ou imparfait" : "imparfait ou passé composé"} ?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {choices.map((choice) => {
          const isSelected = selectedAnswer === choice.answer;
          const isCorrect = choice.answer === question.correctAnswer;
          let buttonClass =
            "group relative w-full px-6 py-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ";

          if (!disabled) {
            buttonClass +=
              "border-border hover:border-accent/50 hover:bg-accent-soft hover:shadow-sm active:scale-[0.98]";
          } else if (isSelected && isCorrect) {
            buttonClass += "border-success-border bg-success-soft";
          } else if (isSelected && !isCorrect) {
            buttonClass += "border-error-border bg-error-soft";
          } else if (isCorrect) {
            buttonClass += "border-success-border bg-success-soft opacity-70";
          } else {
            buttonClass += "border-border opacity-40";
          }

          return (
            <button
              key={choice.answer}
              onClick={() => !disabled && onAnswer(choice.answer)}
              disabled={disabled}
              className={buttonClass}
            >
              <span className="block text-lg font-medium text-text-primary">
                {choice.answer}
              </span>
              <span className="block mt-0.5 text-xs font-medium tracking-wide uppercase text-text-tertiary">
                {choice.tense}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
