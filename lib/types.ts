export type MuscleGroup =
  | "peito"
  | "costas"
  | "pernas"
  | "ombros"
  | "biceps"
  | "triceps"
  | "abdomen"
  | "gluteos"
  | "panturrilha"
  | "antebraco"
  | "cardio";

export const MUSCLE_LABEL: Record<MuscleGroup, string> = {
  peito: "Peito",
  costas: "Costas",
  pernas: "Pernas",
  ombros: "Ombros",
  biceps: "Bíceps",
  triceps: "Tríceps",
  abdomen: "Abdômen",
  gluteos: "Glúteos",
  panturrilha: "Panturrilha",
  antebraco: "Antebraço",
  cardio: "Cardio",
};

export interface User {
  name: string;
  passwordHash: string;
  salt: string;
  createdAt: number;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: MuscleGroup;
  equipment?: string;
  isCustom?: boolean;
}

export interface WorkoutSet {
  id: string;
  weight: number;
  reps: number;
  completed: boolean;
  notes?: string;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  sets: WorkoutSet[];
  notes?: string;
}

export interface Workout {
  id: string;
  startedAt: number;
  endedAt?: number;
  exercises: WorkoutExercise[];
  notes?: string;
  title?: string;
}

export interface AppData {
  user: User | null;
  customExercises: Exercise[];
  workouts: Workout[];
}
