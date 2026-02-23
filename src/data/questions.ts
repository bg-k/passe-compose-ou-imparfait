import type { QuizQuestion } from "../types/quiz";

export const questions: QuizQuestion[] = [
  // COMPLETED ACTION (3)
  {
    id: 1,
    sentence: "Hier soir, elle ___ résoudre le problème avant minuit.",
    correctAnswer: "a pu",
    wrongAnswer: "pouvait",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "pouvoir",
    translation: "Last night, she managed to solve the problem before midnight.",
    explanation:
      "\"Pouvoir\" in passé composé means \"to manage to / to succeed in\" — a completed action with a concrete result.",
    wrongExplanation:
      "\"Pouvait\" (imparfait) would describe a general, ongoing ability — but here she actually succeeded at a specific moment, so passé composé is needed.",
    rule: "completed_action",
  },
  {
    id: 2,
    sentence: "Le directeur ___ la nouvelle aux employés ce matin.",
    correctAnswer: "a annoncé",
    wrongAnswer: "annonçait",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "annoncer",
    translation: "The director announced the news to the employees this morning.",
    explanation:
      "\"Ce matin\" (this morning) indicates a specific point in time. The action is finished and punctual → passé composé.",
    wrongExplanation:
      "\"Annonçait\" (imparfait) would suggest he used to announce or was in the process of announcing repeatedly — but this was a single, completed announcement.",
    rule: "completed_action",
  },
  {
    id: 3,
    sentence: "Nous ___ obtenir les résultats après plusieurs semaines d'attente.",
    correctAnswer: "avons fini par",
    wrongAnswer: "finissions par",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "finir",
    translation: "We ended up getting the results after several weeks of waiting.",
    explanation:
      "The action led to a concrete result — it's a completed event → passé composé.",
    wrongExplanation:
      "\"Finissions par\" (imparfait) would imply a habitual pattern of eventually getting results — but here it's a one-time achievement with a clear outcome.",
    rule: "completed_action",
  },

  // HABITUAL ACTION (3)
  {
    id: 4,
    sentence: "Quand j'étais enfant, je ___ toujours des histoires avant de dormir.",
    correctAnswer: "lisais",
    wrongAnswer: "ai lu",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "lire",
    translation: "When I was a child, I always used to read stories before sleeping.",
    explanation:
      "\"Toujours\" (always) + \"quand j'étais enfant\" (when I was a child) signal a past habit → imparfait.",
    wrongExplanation:
      "\"Ai lu\" (passé composé) would mean \"I read\" as a single completed event — but \"toujours\" shows this was a repeated habit, not a one-time action.",
    rule: "habitual_action",
  },
  {
    id: 5,
    sentence: "D'habitude, ils ___ au bureau à vélo, même en hiver.",
    correctAnswer: "se rendaient",
    wrongAnswer: "se sont rendus",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "se rendre",
    translation: "Usually, they used to go to the office by bike, even in winter.",
    explanation:
      "\"D'habitude\" (usually) signals a repetitive action in the past → imparfait.",
    wrongExplanation:
      "\"Se sont rendus\" (passé composé) would describe a single, specific trip — but \"d'habitude\" tells us this happened regularly over time.",
    rule: "habitual_action",
  },
  {
    id: 6,
    sentence: "Chaque été, ma grand-mère ___ des confitures avec les fruits du jardin.",
    correctAnswer: "préparait",
    wrongAnswer: "a préparé",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "préparer",
    translation:
      "Every summer, my grandmother used to make jams with fruit from the garden.",
    explanation:
      "\"Chaque été\" (every summer) expresses a regular habit in the past → imparfait.",
    wrongExplanation:
      "\"A préparé\" (passé composé) would mean she made jam once on a specific occasion — but \"chaque été\" indicates this was a yearly tradition.",
    rule: "habitual_action",
  },

  // INTERRUPTED ACTION (3)
  {
    id: 7,
    sentence: "Je ___ un roman quand le téléphone a sonné.",
    correctAnswer: "lisais",
    wrongAnswer: "ai lu",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "lire",
    translation: "I was reading a novel when the phone rang.",
    explanation:
      "The action of reading was ongoing (imparfait) when it was interrupted by the phone ringing (passé composé).",
    wrongExplanation:
      "\"Ai lu\" (passé composé) would mean \"I read\" as a completed action — but the reading was still in progress when the phone rang, so imparfait is needed for the background action.",
    rule: "interrupted_action",
  },
  {
    id: 8,
    sentence: "Nous ___ tranquillement quand l'orage a éclaté.",
    correctAnswer: "marchions",
    wrongAnswer: "avons marché",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "marcher",
    translation: "We were walking peacefully when the storm broke out.",
    explanation:
      "The walking was in progress (ongoing action → imparfait) when the storm suddenly broke out.",
    wrongExplanation:
      "\"Avons marché\" (passé composé) would present the walk as a completed event — but the walk was still happening when the storm interrupted it.",
    rule: "interrupted_action",
  },
  {
    id: 9,
    sentence:
      "Elle ___ à ses collègues quand le directeur est entré dans la salle.",
    correctAnswer: "parlait",
    wrongAnswer: "a parlé",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "parler",
    translation:
      "She was talking to her colleagues when the director entered the room.",
    explanation:
      "Talking is the ongoing background action (imparfait), interrupted by the director walking in.",
    wrongExplanation:
      "\"A parlé\" (passé composé) would mean she spoke as a single completed event — but the sentence shows she was mid-conversation when the interruption occurred.",
    rule: "interrupted_action",
  },

  // DESCRIPTION / STATE (3)
  {
    id: 10,
    sentence: "La vieille maison ___ à la famille Dupont depuis trois générations.",
    correctAnswer: "appartenait",
    wrongAnswer: "a appartenu",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "appartenir",
    translation:
      "The old house belonged to the Dupont family for three generations.",
    explanation:
      "This describes a lasting state in the past, with no sense of ending → imparfait.",
    wrongExplanation:
      "\"A appartenu\" (passé composé) would imply the ownership ended at a specific point — but the sentence describes an ongoing state with no indication it stopped.",
    rule: "description",
  },
  {
    id: 11,
    sentence: "Il ___ un froid glacial ce jour-là et les rues étaient désertes.",
    correctAnswer: "faisait",
    wrongAnswer: "a fait",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "faire",
    translation: "It was freezing cold that day and the streets were deserted.",
    explanation:
      "Weather and atmosphere set the scene of a past moment → descriptive imparfait.",
    wrongExplanation:
      "\"A fait\" (passé composé) would treat the weather as a sudden event — but weather descriptions set the scene and are presented as ongoing background conditions.",
    rule: "description",
  },
  {
    id: 12,
    sentence:
      "Le restaurant ___ bondé et une odeur délicieuse flottait dans l'air.",
    correctAnswer: "était",
    wrongAnswer: "a été",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "être",
    translation:
      "The restaurant was packed and a delicious smell was floating in the air.",
    explanation:
      "Scene description: the state of the restaurant and the atmosphere → imparfait.",
    wrongExplanation:
      "\"A été\" (passé composé) would suggest the restaurant became packed at a specific moment — but the sentence is painting a scene, describing what things looked like.",
    rule: "description",
  },

  // EMOTION / MENTAL STATE (3)
  {
    id: 13,
    sentence: "À cette époque, il ne ___ pas encore la vérité sur ses origines.",
    correctAnswer: "savait",
    wrongAnswer: "a su",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "savoir",
    translation: "At that time, he didn't yet know the truth about his origins.",
    explanation:
      "\"Savoir\" in imparfait describes an ongoing mental state. In passé composé, it would mean \"to find out / to discover.\"",
    wrongExplanation:
      "\"A su\" (passé composé) would mean \"he found out\" — a sudden discovery. But \"à cette époque\" shows this was an ongoing state of not knowing, not a moment of realization.",
    rule: "emotion_state",
  },
  {
    id: 14,
    sentence: "Elle ___ profondément son ancien quartier et ses voisins.",
    correctAnswer: "regrettait",
    wrongAnswer: "a regretté",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "regretter",
    translation: "She deeply missed her old neighborhood and her neighbors.",
    explanation:
      "A continuous feeling in the past, with no clear beginning or end → imparfait.",
    wrongExplanation:
      "\"A regretté\" (passé composé) would mean she felt a pang of regret at one specific moment — but the sentence describes a deep, ongoing feeling without a time boundary.",
    rule: "emotion_state",
  },
  {
    id: 15,
    sentence:
      "Les étudiants ___ que l'examen serait reporté, mais personne n'en était sûr.",
    correctAnswer: "croyaient",
    wrongAnswer: "ont cru",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "croire",
    translation:
      "The students believed the exam would be postponed, but no one was sure.",
    explanation:
      "\"Croire\" here expresses a prolonged state of mind, not a sudden change → imparfait.",
    wrongExplanation:
      "\"Ont cru\" (passé composé) would mean they suddenly believed at a specific moment — but \"personne n'en était sûr\" shows this was an ongoing, uncertain belief.",
    rule: "emotion_state",
  },

  // DURATION WITH ENDPOINT (2)
  {
    id: 16,
    sentence: "Il ___ pendant cinq ans à l'étranger avant de revenir en France.",
    correctAnswer: "a vécu",
    wrongAnswer: "vivait",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "vivre",
    translation:
      "He lived abroad for five years before returning to France.",
    explanation:
      "\"Pendant cinq ans\" (for five years) + \"avant de revenir\" (before returning) = bounded duration with an endpoint → passé composé.",
    wrongExplanation:
      "\"Vivait\" (imparfait) would describe living abroad as an ongoing backdrop with no end in sight — but \"avant de revenir\" clearly marks when it ended.",
    rule: "duration_with_endpoint",
  },
  {
    id: 17,
    sentence:
      "Nous ___ ce projet pendant huit mois, puis la direction l'a annulé.",
    correctAnswer: "avons développé",
    wrongAnswer: "développions",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "développer",
    translation:
      "We worked on this project for eight months, then management cancelled it.",
    explanation:
      "The duration is bounded by the cancellation: completed action → passé composé.",
    wrongExplanation:
      "\"Développions\" (imparfait) would describe the development as an ongoing process without conclusion — but \"puis la direction l'a annulé\" gives it a definite endpoint.",
    rule: "duration_with_endpoint",
  },

  // SIMULTANEOUS ACTIONS (3)
  {
    id: 18,
    sentence: "Pendant qu'il ___ le dîner, sa femme mettait la table.",
    correctAnswer: "préparait",
    wrongAnswer: "a préparé",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "préparer",
    translation:
      "While he was preparing dinner, his wife was setting the table.",
    explanation:
      "Two simultaneous ongoing actions in the past → imparfait for both.",
    wrongExplanation:
      "\"A préparé\" (passé composé) would present dinner prep as a completed event — but \"pendant que\" signals two actions happening at the same time, both seen as ongoing.",
    rule: "simultaneous_actions",
  },
  {
    id: 19,
    sentence:
      "Les enfants ___ dans le jardin tandis que les adultes discutaient sur la terrasse.",
    correctAnswer: "jouaient",
    wrongAnswer: "ont joué",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "jouer",
    translation:
      "The children were playing in the garden while the adults were chatting on the terrace.",
    explanation:
      "\"Tandis que\" (while) connects two parallel, ongoing actions → imparfait.",
    wrongExplanation:
      "\"Ont joué\" (passé composé) would treat the playing as a single completed event — but \"tandis que\" shows both actions were unfolding in parallel.",
    rule: "simultaneous_actions",
  },
  {
    id: 20,
    sentence:
      "Pendant que je ___ dans l'avion, mon collègue prenait le train.",
    correctAnswer: "voyageais",
    wrongAnswer: "ai voyagé",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "voyager",
    translation:
      "While I was traveling by plane, my colleague was taking the train.",
    explanation:
      "Two simultaneous actions seen as unfolding → imparfait.",
    wrongExplanation:
      "\"Ai voyagé\" (passé composé) would describe the trip as a finished event — but \"pendant que\" frames both journeys as happening simultaneously and in progress.",
    rule: "simultaneous_actions",
  },

  // SEQUENCE OF EVENTS (3)
  {
    id: 21,
    sentence:
      "D'abord, elle ___ son manteau, puis elle s'est assise près de la fenêtre.",
    correctAnswer: "a enlevé",
    wrongAnswer: "enlevait",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "enlever",
    translation:
      "First, she took off her coat, then she sat down near the window.",
    explanation:
      "\"D'abord… puis\" (first… then) indicates a sequence of punctual actions → passé composé.",
    wrongExplanation:
      "\"Enlevait\" (imparfait) would describe the action as ongoing background — but \"d'abord… puis\" lists quick, completed steps in order.",
    rule: "sequence_of_events",
  },
  {
    id: 22,
    sentence: "Il ___ la porte, est entré et a salué tout le monde.",
    correctAnswer: "a ouvert",
    wrongAnswer: "ouvrait",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "ouvrir",
    translation: "He opened the door, walked in, and greeted everyone.",
    explanation:
      "Three successive, punctual actions forming a sequence → passé composé.",
    wrongExplanation:
      "\"Ouvrait\" (imparfait) would suggest he was in the process of opening the door as a background detail — but the sentence lists three quick actions in succession.",
    rule: "sequence_of_events",
  },
  {
    id: 23,
    sentence:
      "Ensuite, nous ___ les documents et nous les avons envoyés au client.",
    correctAnswer: "avons vérifié",
    wrongAnswer: "vérifiions",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "vérifier",
    translation: "Then, we checked the documents and sent them to the client.",
    explanation:
      "\"Ensuite\" (then/next) marks a step in a chain of completed events → passé composé.",
    wrongExplanation:
      "\"Vérifiions\" (imparfait) would describe checking as an ongoing or habitual action — but \"ensuite\" places it as a completed step in a sequence.",
    rule: "sequence_of_events",
  },

  // TIME MARKERS (2)
  {
    id: 24,
    sentence: "Soudain, il ___ qu'il avait oublié son passeport à l'hôtel.",
    correctAnswer: "s'est aperçu",
    wrongAnswer: "s'apercevait",
    correctTense: "passé composé",
    wrongTense: "imparfait",
    verb: "s'apercevoir",
    translation:
      "Suddenly, he realized that he had left his passport at the hotel.",
    explanation:
      "\"Soudain\" (suddenly) introduces a sudden, punctual event → passé composé. \"S'apercevoir\" in passé composé = to suddenly realize.",
    wrongExplanation:
      "\"S'apercevait\" (imparfait) would mean he was gradually becoming aware — but \"soudain\" marks a sudden, instant realization.",
    rule: "time_marker",
  },
  {
    id: 25,
    sentence:
      "À cette époque-là, nous ne ___ pas encore l'ampleur du problème.",
    correctAnswer: "connaissions",
    wrongAnswer: "avons connu",
    correctTense: "imparfait",
    wrongTense: "passé composé",
    verb: "connaître",
    translation:
      "At that time, we didn't yet know the extent of the problem.",
    explanation:
      "\"À cette époque-là\" (at that time) places a mental state within an ongoing past duration → imparfait. \"Connaître\" in imparfait = state of knowledge.",
    wrongExplanation:
      "\"Avons connu\" (passé composé) would mean \"we became acquainted with\" or \"we experienced\" — a specific event. But the sentence describes an ongoing state of not knowing.",
    rule: "time_marker",
  },
];
