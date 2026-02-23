# Passé Composé ou Imparfait ?

A French grammar quiz app to practice the distinction between passé composé and imparfait — one of the trickiest aspects of French for learners.

## What It Does

- **25 curated questions** at CEFR B1–B2 level covering natural, adult-level French
- **9 grammar rule categories**: completed actions, habitual actions, interrupted actions, descriptions, emotions/mental states, duration with endpoint, simultaneous actions, sequences of events, and time markers
- **Dual explanations on wrong answers**: tells you both *why the correct tense applies* and *why the tense you picked doesn't work here*
- **English translations** and explanations so learners can understand the reasoning
- **Results breakdown** by grammar rule so you can identify your weak areas
- Questions are **shuffled each round** and answer choices are randomly ordered

## Quiz Flow

1. **Start** — Welcome screen with a "Commencer" button
2. **Quiz** — Progress bar, score tracker, French sentence with a blank, two choices (one passé composé, one imparfait)
3. **Feedback** — Correct answers get a green confirmation; wrong answers show the correct form, English translation, and both explanations
4. **Results** — Final score with percentage, performance message, and error breakdown grouped by grammar rule
5. **Restart** — Reshuffles all questions for a fresh round

## Vocabulary

Questions draw from commonly used French verbs including those that **change meaning between tenses** (savoir, connaître, pouvoir, vouloir, devoir, s'apercevoir), with subordinate clauses, compound sentences, and nuanced contexts.

## Tech Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS v4** for styling
- No backend — all quiz data is hardcoded

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |

## Project Structure

```
src/
├── main.tsx                  # Entry point
├── App.tsx                   # Routes between Start/Quiz/Results
├── index.css                 # Tailwind config + theme tokens
├── types/quiz.ts             # TypeScript types
├── data/questions.ts         # 25 quiz questions
├── hooks/useQuiz.ts          # Quiz state management
└── components/
    ├── StartScreen.tsx        # Welcome screen
    ├── QuizCard.tsx           # Sentence + answer buttons
    ├── Feedback.tsx           # Correct/wrong feedback + explanations
    ├── ProgressBar.tsx        # Progress indicator
    ├── ScoreDisplay.tsx       # Score counter
    └── ResultScreen.tsx       # Final results + rule breakdown
```
