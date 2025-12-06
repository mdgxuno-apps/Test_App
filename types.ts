// Matching the "Design MySQL Database Schema" requirement from prompt
// but translated to TypeScript interfaces for the frontend.

export interface Exercise {
  id: string;
  name: string;
  imageUrl: string; // Main thumbnail
  startImageUrl?: string; // Position A
  endImageUrl?: string; // Position B
  gifUrl?: string; // Optional real GIF
  youtubeUrl: string; // Native YouTube link
  description?: string;
}

// Pivot table equivalent: workout_exercises
export interface WorkoutExercise {
  id: string; // Unique instance ID
  exerciseId: string;
  exercise: Exercise;
  sets: number;
  reps: string; // String to allow "12-15" or "Failure"
  restTimeSeconds: number;
  notes?: string;
  isCompleted?: boolean;
}

export interface WorkoutSession {
  id: string;
  name: string; // e.g., "Chest & Triceps"
  description: string;
  exercises: WorkoutExercise[];
  durationMinutes: number;
}

export interface ProgramDay {
  dayOfWeek: number; // 1 = Monday, 7 = Sunday
  label: string; // "Monday"
  isRestDay: boolean;
  workoutSessionId?: string; // Nullable if rest day
  workoutSession?: WorkoutSession;
}

export interface Program {
  id: string;
  name: string;
  coachName: string;
  schedule: ProgramDay[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}