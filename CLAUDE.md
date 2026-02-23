# Passé Composé ou Imparfait — Quiz App

## Overview
A React quiz app for learning French passé composé vs imparfait. Users select the correct past tense verb form from two choices and receive grammatical explanations on wrong answers.

## Tech Stack
- **Vite + React + TypeScript**
- **Tailwind CSS** — use the `advanced-ui-design` skill for a polished, Linear/Notion-inspired interface
- **No backend** — all quiz data is hardcoded

## Project Structure
```
src/
├── main.tsx
├── App.tsx                    # Renders Start/Quiz/Results based on phase
├── index.css                  # Tailwind directives
├── types/quiz.ts              # QuizQuestion, QuizState, UserAnswer types
├── data/questions.ts          # 25 curated B1–B2 level questions
├── hooks/useQuiz.ts           # Quiz state management hook
└── components/
    ├── QuizCard.tsx            # Sentence with blank + 2 answer buttons
    ├── Feedback.tsx            # Correct/wrong feedback with explanation
    ├── ProgressBar.tsx
    ├── ScoreDisplay.tsx
    ├── StartScreen.tsx
    └── ResultScreen.tsx        # Final score + rule-by-rule breakdown
```

## Data Model
Each `QuizQuestion` has:
- `sentence` — French sentence with `___` for the blank
- `correctAnswer` / `wrongAnswer` — one passé composé, one imparfait form
- `correctTense` / `wrongTense` — which tense each is
- `verb` — infinitive form
- `translation` — English translation of the full sentence
- `explanation` — why the correct tense applies (grammatical rule)
- `rule` — category: completed_action, habitual_action, interrupted_action, description, emotion_state, duration_with_endpoint, simultaneous_actions, sequence_of_events, time_marker

## Quiz Content Guidelines
- **CEFR B1–B2 level** — natural adult-level French, not beginner phrases
- **Vocabulary**: draw from the 300 most commonly used French verbs (pouvoir, vouloir, devoir, savoir, connaître, croire, recevoir, obtenir, apercevoir, résoudre, etc.)
- Include subordinate clauses, compound sentences, and nuanced contexts
- Cover verbs that change meaning between tenses (savoir, connaître, pouvoir, vouloir, devoir)
- Always exactly 2 choices per question

## State Management
Single `useQuiz` custom hook:
- `phase`: "start" | "playing" | "finished"
- Questions shuffled on start; answer choices shuffled at render time
- `submitAnswer()` → records answer, shows feedback
- `nextQuestion()` → advances or finishes
- `restart()` → re-shuffles and resets

## UI/UX Flow
1. **Start**: Title + "Commencer" button
2. **Quiz**: Progress bar, score, sentence with blank, 2 choice buttons (verb form + tense label)
3. **Feedback**: Correct → green "Correct !" / Wrong → show correct answer, English translation, grammatical explanation
4. **Results**: Score, percentage, performance message, error breakdown by grammar rule, "Recommencer" button

## Design Principles
- Use `advanced-ui-design` skill for all UI components
- Clean, minimal, precise — Linear/Notion-inspired
- Sophisticated color palette, smooth transitions, micro-interactions
- Mobile-responsive
- Premium product feel, not a generic quiz UI

## Commands
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
