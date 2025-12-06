
import { Program, Exercise, WorkoutSession } from './types';
import { Language } from './utils/translations';

// --- DATA: ENGLISH ---

const EXERCISE_DB_EN: Record<string, Exercise> = {
  'ex_1': {
    id: 'ex_1',
    name: 'Barbell Bench Press',
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800',
    startImageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800', // Mock Start
    endImageUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800', // Mock End
    // Updated to a verified working embed link (Buff Dudes Bench Press Tutorial)
    youtubeUrl: 'https://www.youtube.com/watch?v=VmB1G1K7v94', 
    description: 'The king of chest exercises. Focus on controlling the eccentric portion.'
  },
  'ex_2': {
    id: 'ex_2',
    name: 'Incline Dumbbell Press',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800',
    startImageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800',
    endImageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    youtubeUrl: 'https://www.youtube.com/watch?v=8iPEnn-ltC8',
    description: 'Targets the upper chest. Keep elbows at a 45-degree angle.'
  },
  'ex_3': {
    id: 'ex_3',
    name: 'Cable Flys',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    startImageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    endImageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800',
    youtubeUrl: 'https://www.youtube.com/watch?v=Iwe6AmxVf7o',
    description: 'Isolation movement for the chest. Focus on the squeeze at the peak.'
  },
  'ex_4': {
    id: 'ex_4',
    name: 'Tricep Rope Pushdowns',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    startImageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
    endImageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    youtubeUrl: 'https://www.youtube.com/watch?v=vB5OHsJ3EME',
    description: 'Keep elbows tucked in. Spread the rope at the bottom.'
  },
  'ex_5': {
    id: 'ex_5',
    name: 'Barbell Squat',
    imageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800',
    startImageUrl: 'https://images.unsplash.com/photo-1574680096141-1cddd32e01f9?auto=format&fit=crop&q=80&w=800',
    endImageUrl: 'https://plus.unsplash.com/premium_photo-1664109999537-088e7d964da2?auto=format&fit=crop&q=80&w=800',
    youtubeUrl: 'https://www.youtube.com/watch?v=ultWZbGWL5c',
    description: 'Compound leg movement. Keep chest up and core braced.'
  }
};

const WORKOUTS_EN = {
  CHEST: {
    id: 'wk_1',
    name: 'Push A (Chest/Tri)',
    description: 'Heavy compound movements focused on chest thickness.',
    durationMinutes: 60,
    exercises: [
      { id: 'we_1', exerciseId: 'ex_1', exercise: EXERCISE_DB_EN['ex_1'], sets: 4, reps: '6-8', restTimeSeconds: 120 },
      { id: 'we_2', exerciseId: 'ex_2', exercise: EXERCISE_DB_EN['ex_2'], sets: 3, reps: '8-12', restTimeSeconds: 90 },
      { id: 'we_3', exerciseId: 'ex_3', exercise: EXERCISE_DB_EN['ex_3'], sets: 3, reps: '12-15', restTimeSeconds: 60 },
      { id: 'we_4', exerciseId: 'ex_4', exercise: EXERCISE_DB_EN['ex_4'], sets: 4, reps: '10-12', restTimeSeconds: 60 },
    ]
  } as WorkoutSession,
  LEGS: {
    id: 'wk_2',
    name: 'Legs Hypertrophy',
    description: 'High volume leg training.',
    durationMinutes: 75,
    exercises: [
      { id: 'we_5', exerciseId: 'ex_5', exercise: EXERCISE_DB_EN['ex_5'], sets: 5, reps: '5-5', restTimeSeconds: 180 },
    ]
  } as WorkoutSession
};

const USER_PROGRAM_EN: Program = {
  id: 'prog_1',
  name: 'Hypertrophy Phase 1',
  coachName: 'Coach Mike',
  schedule: [
    { dayOfWeek: 1, label: 'Monday', isRestDay: false, workoutSessionId: 'wk_1', workoutSession: WORKOUTS_EN.CHEST },
    { dayOfWeek: 2, label: 'Tuesday', isRestDay: true },
    { dayOfWeek: 3, label: 'Wednesday', isRestDay: false, workoutSessionId: 'wk_2', workoutSession: WORKOUTS_EN.LEGS },
    { dayOfWeek: 4, label: 'Thursday', isRestDay: false, workoutSessionId: 'wk_1', workoutSession: WORKOUTS_EN.CHEST },
    { dayOfWeek: 5, label: 'Friday', isRestDay: true },
    { dayOfWeek: 6, label: 'Saturday', isRestDay: false, workoutSessionId: 'wk_2', workoutSession: WORKOUTS_EN.LEGS },
    { dayOfWeek: 7, label: 'Sunday', isRestDay: true },
  ]
};

// --- DATA: FRENCH ---

const EXERCISE_DB_FR: Record<string, Exercise> = {
  'ex_1': { ...EXERCISE_DB_EN['ex_1'], name: 'Développé Couché', description: 'Le roi des exercices de pectoraux. Contrôlez la descente.' },
  'ex_2': { ...EXERCISE_DB_EN['ex_2'], name: 'Développé Incliné Haltères', description: 'Cible le haut des pectoraux. Coudes à 45 degrés.' },
  'ex_3': { ...EXERCISE_DB_EN['ex_3'], name: 'Écartés à la Poulie', description: 'Isolation pour les pectoraux. Concentrez-vous sur la contraction.' },
  'ex_4': { ...EXERCISE_DB_EN['ex_4'], name: 'Extensions Triceps', description: 'Gardez les coudes serrés. Écartez la corde en bas.' },
  'ex_5': { ...EXERCISE_DB_EN['ex_5'], name: 'Squat à la Barre', description: 'Mouvement composé pour les jambes. Gardez le torse bombé.' }
};

const WORKOUTS_FR = {
  CHEST: {
    ...WORKOUTS_EN.CHEST,
    name: 'Poussée A (Pecs/Tri)',
    description: 'Mouvements composés lourds pour l\'épaisseur des pectoraux.',
    exercises: [
      { ...WORKOUTS_EN.CHEST.exercises[0], exercise: EXERCISE_DB_FR['ex_1'] },
      { ...WORKOUTS_EN.CHEST.exercises[1], exercise: EXERCISE_DB_FR['ex_2'] },
      { ...WORKOUTS_EN.CHEST.exercises[2], exercise: EXERCISE_DB_FR['ex_3'] },
      { ...WORKOUTS_EN.CHEST.exercises[3], exercise: EXERCISE_DB_FR['ex_4'] },
    ]
  } as WorkoutSession,
  LEGS: {
    ...WORKOUTS_EN.LEGS,
    name: 'Jambes Hypertrophie',
    description: 'Entraînement des jambes à haut volume.',
    exercises: [
      { ...WORKOUTS_EN.LEGS.exercises[0], exercise: EXERCISE_DB_FR['ex_5'] },
    ]
  } as WorkoutSession
};

const USER_PROGRAM_FR: Program = {
  id: 'prog_1',
  name: 'Phase Hypertrophie 1',
  coachName: 'Coach Mike',
  schedule: [
    { dayOfWeek: 1, label: 'Lundi', isRestDay: false, workoutSessionId: 'wk_1', workoutSession: WORKOUTS_FR.CHEST },
    { dayOfWeek: 2, label: 'Mardi', isRestDay: true },
    { dayOfWeek: 3, label: 'Mercredi', isRestDay: false, workoutSessionId: 'wk_2', workoutSession: WORKOUTS_FR.LEGS },
    { dayOfWeek: 4, label: 'Jeudi', isRestDay: false, workoutSessionId: 'wk_1', workoutSession: WORKOUTS_FR.CHEST },
    { dayOfWeek: 5, label: 'Vendredi', isRestDay: true },
    { dayOfWeek: 6, label: 'Samedi', isRestDay: false, workoutSessionId: 'wk_2', workoutSession: WORKOUTS_FR.LEGS },
    { dayOfWeek: 7, label: 'Dimanche', isRestDay: true },
  ]
};

export const getProgramData = (lang: Language): Program => {
  return lang === 'fr' ? USER_PROGRAM_FR : USER_PROGRAM_EN;
};
