import type { QuizQuestion, UserAnswer, GrammarRule } from "../types/quiz";
import { questions as allQuestions } from "../data/questions";

interface ResultScreenProps {
  score: number;
  total: number;
  answers: UserAnswer[];
  onRestart: () => void;
}

const ruleLabels: Record<GrammarRule, string> = {
  completed_action: "Action accomplie",
  habitual_action: "Action habituelle",
  interrupted_action: "Action interrompue",
  description: "Description / état",
  emotion_state: "État mental / émotion",
  duration_with_endpoint: "Durée avec point final",
  simultaneous_actions: "Actions simultanées",
  sequence_of_events: "Suite d'événements",
  time_marker: "Marqueur temporel",
};

function getMessage(percentage: number): string {
  if (percentage === 100) return "Parfait ! Vous maîtrisez les temps du passé !";
  if (percentage >= 80) return "Excellent ! Quelques détails à revoir.";
  if (percentage >= 60) return "Bien ! Continuez à pratiquer.";
  if (percentage >= 40) return "Des progrès à faire. Révisez les règles ci-dessous.";
  return "Courage ! Revoyez les règles fondamentales et réessayez.";
}

export function ResultScreen({
  score,
  total,
  answers,
  onRestart,
}: ResultScreenProps) {
  const percentage = Math.round((score / total) * 100);

  const questionMap = new Map<number, QuizQuestion>();
  allQuestions.forEach((q) => questionMap.set(q.id, q));

  const wrongByRule = new Map<GrammarRule, { question: QuizQuestion; answer: UserAnswer }[]>();
  answers.forEach((a) => {
    if (!a.isCorrect) {
      const q = questionMap.get(a.questionId);
      if (q) {
        const list = wrongByRule.get(q.rule) || [];
        list.push({ question: q, answer: a });
        wrongByRule.set(q.rule, list);
      }
    }
  });

  return (
    <div className="max-w-lg mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-accent-soft mb-6">
          <span className="text-3xl font-bold text-accent">{percentage}%</span>
        </div>
        <h2 className="text-2xl font-bold text-text-primary">
          {score} / {total}
        </h2>
        <p className="mt-2 text-text-secondary">{getMessage(percentage)}</p>
      </div>

      {wrongByRule.size > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
            Erreurs par règle
          </h3>
          {Array.from(wrongByRule.entries()).map(([rule, items]) => (
            <div
              key={rule}
              className="rounded-xl border border-border bg-surface-1 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-text-primary">
                  {ruleLabels[rule]}
                </span>
                <span className="text-xs font-medium text-error bg-error-soft px-2 py-0.5 rounded-full">
                  {items.length} erreur{items.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="space-y-2">
                {items.map(({ question }) => (
                  <div
                    key={question.id}
                    className="text-sm text-text-secondary pl-3 border-l-2 border-border-subtle"
                  >
                    <p className="italic">{question.sentence.replace("___", question.correctAnswer)}</p>
                    <p className="text-xs text-text-tertiary mt-0.5">
                      {question.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {wrongByRule.size === 0 && (
        <div className="rounded-xl border border-success-border bg-success-soft p-6 text-center">
          <p className="text-green-800 font-medium">
            Aucune erreur ! Impressionnant !
          </p>
        </div>
      )}

      <button
        onClick={onRestart}
        className="mt-8 w-full px-6 py-3.5 rounded-xl bg-accent text-white font-medium text-lg hover:bg-accent-hover transition-all duration-200 cursor-pointer active:scale-[0.97]"
      >
        Recommencer
      </button>
    </div>
  );
}
