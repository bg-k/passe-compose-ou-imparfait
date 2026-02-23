import { useQuiz } from "./hooks/useQuiz";
import { StartScreen } from "./components/StartScreen";
import { ProgressBar } from "./components/ProgressBar";
import { ScoreDisplay } from "./components/ScoreDisplay";
import { QuizCard } from "./components/QuizCard";
import { Feedback } from "./components/Feedback";
import { ResultScreen } from "./components/ResultScreen";

function App() {
  const quiz = useQuiz();

  if (quiz.phase === "start") {
    return <StartScreen onStart={quiz.start} />;
  }

  if (quiz.phase === "finished") {
    return (
      <ResultScreen
        score={quiz.score}
        total={quiz.questions.length}
        answers={quiz.answers}
        onRestart={quiz.restart}
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex-1 mr-6">
          <ProgressBar
            current={quiz.currentIndex}
            total={quiz.questions.length}
          />
        </div>
        <ScoreDisplay score={quiz.score} total={quiz.answers.length} />
      </div>

      {quiz.currentQuestion && (
        <div className="rounded-2xl border border-border bg-surface-1 p-6 sm:p-8 shadow-sm">
          <QuizCard
            question={quiz.currentQuestion}
            onAnswer={quiz.submitAnswer}
            disabled={quiz.showingFeedback}
            selectedAnswer={
              quiz.showingFeedback && quiz.lastAnswer
                ? quiz.lastAnswer.selectedAnswer
                : null
            }
          />
          {quiz.showingFeedback && quiz.lastAnswer && (
            <Feedback
              question={quiz.currentQuestion}
              answer={quiz.lastAnswer}
              onNext={quiz.nextQuestion}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
