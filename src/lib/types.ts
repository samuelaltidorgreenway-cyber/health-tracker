export type ExerciseType =
  | "none"
  | "light_walk"
  | "moderate_cardio"
  | "intense_workout"
  | "strength_training";

export const EXERCISE_LABELS: Record<ExerciseType, string> = {
  none: "None",
  light_walk: "Light Walk",
  moderate_cardio: "Moderate Cardio",
  intense_workout: "Intense Workout",
  strength_training: "Strength Training",
};

export interface HealthEntry {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  exerciseType: ExerciseType;
  exerciseDetails: string;
  dietRating: number; // 1-5
  dietNotes: string;
  weight: number | null; // lbs, optional
  energyLevel: number; // 1-5
  notes: string;
  createdAt: string; // ISO timestamp
}

export interface AiInsightCache {
  generatedAt: string; // ISO timestamp
  content: string;
  entryCount: number;
}
