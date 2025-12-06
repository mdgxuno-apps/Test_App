
export type Language = 'en' | 'fr';

export const TRANSLATIONS = {
  en: {
    // General
    loading: "Loading...",
    coach: "Coach",
    
    // Dashboard
    current_program: "Current Program",
    this_week: "This Week",
    active_recovery: "Active Recovery",
    rest_day_desc: "Stretch, hydrate, and prepare for tomorrow.",
    exercises_count: "Exercises",
    min: "min",
    
    // Workout Player
    exercise_of: "Exercise {current} of {total}",
    sets: "Sets",
    reps: "Reps",
    rest: "Rest",
    rest_timer: "Rest Timer",
    current_sets: "Current Sets",
    set: "Set",
    prev: "Prev",
    next_exercise: "Next Exercise",
    finish_workout: "Finish Workout",
    done: "Done",
    
    // Media Switcher
    view_video: "Video",
    view_images: "Images",
    start_pos: "Start Position",
    end_pos: "End Position",
    split_view: "Side-by-Side",
    motion: "Motion",
    
    // Timer
    reset: "Reset",
    
    // AI Coach
    ai_coach_title: "AI Coach",
    ai_coach_intro: "Hi! I'm your AI Coach. Ask me anything about {exercise}, like form tips or alternatives!",
    ai_thinking: "Coach is thinking...",
    ask_placeholder: "Ask about form, pain, reps...",
    send: "Send",
  },
  fr: {
    // General
    loading: "Chargement...",
    coach: "Entraîneur",
    
    // Dashboard
    current_program: "Programme Actuel",
    this_week: "Cette Semaine",
    active_recovery: "Récupération Active",
    rest_day_desc: "Étirez-vous, hydratez-vous et préparez-vous pour demain.",
    exercises_count: "Exer.",
    min: "min",
    
    // Workout Player
    exercise_of: "Exercice {current} sur {total}",
    sets: "Séries",
    reps: "Réps",
    rest: "Repos",
    rest_timer: "Minuteur de Repos",
    current_sets: "Séries en Cours",
    set: "Série",
    prev: "Préc",
    next_exercise: "Exercice Suivant",
    finish_workout: "Terminer",
    done: "Fait",
    
    // Media Switcher
    view_video: "Vidéo",
    view_images: "Images",
    start_pos: "Position Initiale",
    end_pos: "Position Finale",
    split_view: "Comparaison",
    motion: "Mouvement",
    
    // Timer
    reset: "RàZ",
    
    // AI Coach
    ai_coach_title: "Coach IA",
    ai_coach_intro: "Salut ! Je suis ton Coach IA. Pose-moi des questions sur : {exercise} !",
    ai_thinking: "Le coach réfléchit...",
    ask_placeholder: "Question sur la forme, douleur...",
    send: "Envoyer",
  }
};