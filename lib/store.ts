"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  AppData, Exercise, User, Workout, WorkoutExercise, WorkoutSet,
} from "./types";
import { uid } from "./utils";

interface State extends AppData {
  unlocked: boolean;
  activeWorkoutId: string | null;
}

interface Actions {
  setUser(user: User): void;
  clearUser(): void;
  unlock(): void;
  lock(): void;
  addCustomExercise(name: string, muscleGroup: Exercise["muscleGroup"]): Exercise;
  startWorkout(): Workout;
  endActiveWorkout(): void;
  cancelActiveWorkout(): void;
  addExerciseToWorkout(exerciseId: string): void;
  removeExerciseFromWorkout(workoutExerciseId: string): void;
  addSet(workoutExerciseId: string, weight: number, reps: number): void;
  updateSet(
    workoutExerciseId: string,
    setId: string,
    patch: Partial<WorkoutSet>,
  ): void;
  removeSet(workoutExerciseId: string, setId: string): void;
  toggleSetCompleted(workoutExerciseId: string, setId: string): void;
  reset(): void;
}

type Store = State & Actions;

const noopStorage: Storage = {
  length: 0,
  clear: () => {},
  key: () => null,
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

const safeStorage = (): Storage => {
  if (typeof window === "undefined") return noopStorage;
  try {
    return window.localStorage;
  } catch {
    return noopStorage;
  }
};

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      user: null,
      customExercises: [],
      workouts: [],
      unlocked: false,
      activeWorkoutId: null,

      setUser: (user) => set({ user, unlocked: true }),
      clearUser: () =>
        set({
          user: null,
          unlocked: false,
          activeWorkoutId: null,
          workouts: [],
          customExercises: [],
        }),
      unlock: () => set({ unlocked: true }),
      lock: () => set({ unlocked: false }),

      addCustomExercise: (name, muscleGroup) => {
        const ex: Exercise = {
          id: uid("custom"),
          name,
          muscleGroup,
          isCustom: true,
        };
        set({ customExercises: [...get().customExercises, ex] });
        return ex;
      },

      startWorkout: () => {
        const w: Workout = {
          id: uid("w"),
          startedAt: Date.now(),
          exercises: [],
        };
        set({ workouts: [w, ...get().workouts], activeWorkoutId: w.id });
        return w;
      },

      endActiveWorkout: () => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId ? { ...w, endedAt: Date.now() } : w,
          ),
          activeWorkoutId: null,
        });
      },

      cancelActiveWorkout: () => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        set({
          workouts: workouts.filter((w) => w.id !== activeWorkoutId),
          activeWorkoutId: null,
        });
      },

      addExerciseToWorkout: (exerciseId) => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        const we: WorkoutExercise = {
          id: uid("we"),
          exerciseId,
          sets: [],
        };
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId
              ? { ...w, exercises: [...w.exercises, we] }
              : w,
          ),
        });
      },

      removeExerciseFromWorkout: (workoutExerciseId) => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId
              ? {
                  ...w,
                  exercises: w.exercises.filter((e) => e.id !== workoutExerciseId),
                }
              : w,
          ),
        });
      },

      addSet: (workoutExerciseId, weight, reps) => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        const newSet: WorkoutSet = {
          id: uid("s"),
          weight,
          reps,
          completed: true,
        };
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId
              ? {
                  ...w,
                  exercises: w.exercises.map((e) =>
                    e.id === workoutExerciseId
                      ? { ...e, sets: [...e.sets, newSet] }
                      : e,
                  ),
                }
              : w,
          ),
        });
      },

      updateSet: (workoutExerciseId, setId, patch) => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId
              ? {
                  ...w,
                  exercises: w.exercises.map((e) =>
                    e.id === workoutExerciseId
                      ? {
                          ...e,
                          sets: e.sets.map((s) =>
                            s.id === setId ? { ...s, ...patch } : s,
                          ),
                        }
                      : e,
                  ),
                }
              : w,
          ),
        });
      },

      removeSet: (workoutExerciseId, setId) => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId
              ? {
                  ...w,
                  exercises: w.exercises.map((e) =>
                    e.id === workoutExerciseId
                      ? { ...e, sets: e.sets.filter((s) => s.id !== setId) }
                      : e,
                  ),
                }
              : w,
          ),
        });
      },

      toggleSetCompleted: (workoutExerciseId, setId) => {
        const { activeWorkoutId, workouts } = get();
        if (!activeWorkoutId) return;
        set({
          workouts: workouts.map((w) =>
            w.id === activeWorkoutId
              ? {
                  ...w,
                  exercises: w.exercises.map((e) =>
                    e.id === workoutExerciseId
                      ? {
                          ...e,
                          sets: e.sets.map((s) =>
                            s.id === setId ? { ...s, completed: !s.completed } : s,
                          ),
                        }
                      : e,
                  ),
                }
              : w,
          ),
        });
      },

      reset: () =>
        set({
          user: null,
          customExercises: [],
          workouts: [],
          unlocked: false,
          activeWorkoutId: null,
        }),
    }),
    {
      name: "barra:v1",
      version: 1,
      storage: createJSONStorage(safeStorage),
      partialize: (s) => ({
        user: s.user,
        customExercises: s.customExercises,
        workouts: s.workouts,
        activeWorkoutId: s.activeWorkoutId,
      }),
    },
  ),
);
