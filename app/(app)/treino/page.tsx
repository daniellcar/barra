"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus, Square, Play, Trash2, Pencil, Check, Timer, X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ExercisePicker } from "@/components/workout/ExercisePicker";
import { SetEditor } from "@/components/workout/SetEditor";
import { ConfirmDialog } from "@/components/workout/ConfirmDialog";
import { useStore } from "@/lib/store";
import { DEFAULT_EXERCISES } from "@/lib/exercises";
import type { Exercise, WorkoutSet, WorkoutExercise } from "@/lib/types";
import { MUSCLE_LABEL } from "@/lib/types";
import { cn, formatDuration, formatRelative } from "@/lib/utils";

export default function Treino() {
  const workouts = useStore((s) => s.workouts);
  const customExercises = useStore((s) => s.customExercises);
  const activeWorkoutId = useStore((s) => s.activeWorkoutId);
  const startWorkout = useStore((s) => s.startWorkout);
  const endActiveWorkout = useStore((s) => s.endActiveWorkout);
  const cancelActiveWorkout = useStore((s) => s.cancelActiveWorkout);
  const addExerciseToWorkout = useStore((s) => s.addExerciseToWorkout);
  const removeExerciseFromWorkout = useStore((s) => s.removeExerciseFromWorkout);
  const addSet = useStore((s) => s.addSet);
  const updateSet = useStore((s) => s.updateSet);
  const removeSet = useStore((s) => s.removeSet);
  const toggleSetCompleted = useStore((s) => s.toggleSetCompleted);

  const exMap = useMemo<Map<string, Exercise>>(() => {
    const m = new Map<string, Exercise>();
    DEFAULT_EXERCISES.forEach((e) => m.set(e.id, e));
    customExercises.forEach((e) => m.set(e.id, e));
    return m;
  }, [customExercises]);

  const active = workouts.find((w) => w.id === activeWorkoutId);

  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, [active]);

  const [pickerOpen, setPickerOpen] = useState(false);
  const [setEditor, setSetEditor] = useState<{
    weId: string;
    setNumber: number;
    defaultWeight: number;
    defaultReps: number;
    editingSetId?: string;
    exerciseName: string;
  } | null>(null);
  const [endOpen, setEndOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  const previousSetsByExerciseId = useMemo(() => {
    const map = new Map<string, { weight: number; reps: number; ts: number }>();
    const finished = workouts.filter((w) => w.endedAt && w.id !== activeWorkoutId);
    for (const w of finished) {
      for (const ex of w.exercises) {
        for (const s of ex.sets) {
          if (!s.completed) continue;
          const cur = map.get(ex.exerciseId);
          if (!cur || cur.ts < w.startedAt) {
            map.set(ex.exerciseId, { weight: s.weight, reps: s.reps, ts: w.startedAt });
          }
        }
      }
    }
    return map;
  }, [workouts, activeWorkoutId]);

  if (!active) {
    return <NoActiveWorkout onStart={() => startWorkout()} />;
  }

  function pickExercise(exerciseId: string) {
    addExerciseToWorkout(exerciseId);
    setPickerOpen(false);
  }

  function openAddSet(we: WorkoutExercise) {
    const ex = exMap.get(we.exerciseId);
    const last = we.sets[we.sets.length - 1];
    const prev = previousSetsByExerciseId.get(we.exerciseId);
    const defaults = last
      ? { weight: last.weight, reps: last.reps }
      : prev
        ? { weight: prev.weight, reps: prev.reps }
        : { weight: 20, reps: 10 };
    setSetEditor({
      weId: we.id,
      setNumber: we.sets.length + 1,
      defaultWeight: defaults.weight,
      defaultReps: defaults.reps,
      exerciseName: ex?.name ?? "Exercício",
    });
  }

  function openEditSet(we: WorkoutExercise, s: WorkoutSet, index: number) {
    const ex = exMap.get(we.exerciseId);
    setSetEditor({
      weId: we.id,
      setNumber: index + 1,
      defaultWeight: s.weight,
      defaultReps: s.reps,
      editingSetId: s.id,
      exerciseName: ex?.name ?? "Exercício",
    });
  }

  function saveSet(weight: number, reps: number) {
    if (!setEditor) return;
    if (setEditor.editingSetId) {
      updateSet(setEditor.weId, setEditor.editingSetId, { weight, reps });
    } else {
      addSet(setEditor.weId, weight, reps);
    }
    setSetEditor(null);
  }

  const elapsed = now - active.startedAt;
  const totalSets = active.exercises.reduce((s, e) => s + e.sets.length, 0);
  const totalVolume = active.exercises.reduce(
    (s, e) =>
      s + e.sets.reduce((sa, st) => sa + (st.completed ? st.weight * st.reps : 0), 0),
    0,
  );

  return (
    <div>
      <header className="sticky top-0 z-20 bg-ink-900/95 backdrop-blur border-b border-ink-500">
        <div className="px-5 pt-5 pb-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-accent font-display">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulseDot" />
                Em treinamento
              </div>
              <div className="num text-5xl font-bold text-bone leading-none mt-1">
                {formatDuration(elapsed)}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCancelOpen(true)}
                aria-label="Cancelar treino"
                className="h-10 w-10 inline-flex items-center justify-center text-ink-200 border border-ink-500 hover:text-danger hover:border-danger"
              >
                <X size={16} />
              </button>
              <button
                type="button"
                onClick={() => setEndOpen(true)}
                className="btn-tactile h-10 px-4 bg-accent text-ink-900 text-xs"
              >
                Encerrar
              </button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
            <MiniStat label="Exercícios" value={active.exercises.length} />
            <MiniStat label="Séries" value={totalSets} />
            <MiniStat
              label="Volume"
              value={Math.round(totalVolume).toLocaleString("pt-BR")}
              suffix="kg"
            />
          </div>
        </div>
      </header>

      <div className="px-5 py-4 space-y-3">
        {active.exercises.length === 0 && (
          <div className="border border-dashed border-ink-500 p-8 text-center">
            <Timer size={28} className="mx-auto text-ink-300" />
            <p className="mt-3 text-bone font-display tracking-brutal text-xl uppercase">
              Adicione o primeiro exercício
            </p>
            <p className="text-ink-200 text-sm mt-1">
              Escolha da biblioteca ou crie um personalizado.
            </p>
          </div>
        )}

        {active.exercises.map((we, idx) => {
          const ex = exMap.get(we.exerciseId);
          const prev = previousSetsByExerciseId.get(we.exerciseId);
          return (
            <article
              key={we.id}
              className="bg-ink-800 border border-ink-500"
            >
              <header className="flex items-start justify-between gap-3 px-4 py-3 border-b border-ink-500">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-ink-200 font-display">
                    <span className="num">#{String(idx + 1).padStart(2, "0")}</span>
                    {ex && <span>{MUSCLE_LABEL[ex.muscleGroup]}</span>}
                  </div>
                  <h3 className="text-bone font-display tracking-brutal text-xl uppercase leading-tight mt-0.5">
                    {ex?.name ?? "Exercício"}
                  </h3>
                  {prev && (
                    <p className="text-[11px] text-ink-200 mt-0.5">
                      Última:{" "}
                      <span className="num text-ink-100">
                        {prev.weight}kg × {prev.reps}
                      </span>{" "}
                      · {formatRelative(prev.ts)}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => removeExerciseFromWorkout(we.id)}
                  aria-label="Remover exercício"
                  className="h-9 w-9 inline-flex items-center justify-center text-ink-200 hover:text-danger"
                >
                  <Trash2 size={16} />
                </button>
              </header>

              {we.sets.length > 0 && (
                <div className="px-4 pt-3 grid grid-cols-[2.5rem_1fr_1fr_auto] gap-3 text-[10px] uppercase tracking-widest text-ink-300 font-display">
                  <span>Set</span>
                  <span>Carga</span>
                  <span>Reps</span>
                  <span></span>
                </div>
              )}

              <ul className="px-4 pb-3 pt-1">
                {we.sets.map((s, i) => (
                  <li
                    key={s.id}
                    className={cn(
                      "grid grid-cols-[2.5rem_1fr_1fr_auto] gap-3 items-center py-2 border-b border-ink-500 last:border-b-0",
                      !s.completed && "opacity-60",
                    )}
                  >
                    <span className="num text-bone font-bold text-lg">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => openEditSet(we, s, i)}
                      className="num text-bone text-lg text-left hover:text-accent"
                    >
                      {s.weight}
                      <span className="text-ink-200 text-xs ml-1">kg</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditSet(we, s, i)}
                      className="num text-bone text-lg text-left hover:text-accent"
                    >
                      {s.reps}
                    </button>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleSetCompleted(we.id, s.id)}
                        aria-label={s.completed ? "Marcar como não feito" : "Marcar feito"}
                        className={cn(
                          "h-9 w-9 inline-flex items-center justify-center border",
                          s.completed
                            ? "bg-accent border-accent text-ink-900"
                            : "border-ink-500 text-ink-200 hover:text-accent hover:border-accent",
                        )}
                      >
                        <Check size={14} strokeWidth={3} />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditSet(we, s, i)}
                        aria-label="Editar série"
                        className="h-9 w-9 inline-flex items-center justify-center text-ink-200 hover:text-bone"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSet(we.id, s.id)}
                        aria-label="Remover série"
                        className="h-9 w-9 inline-flex items-center justify-center text-ink-200 hover:text-danger"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => openAddSet(we)}
                className="w-full h-12 flex items-center justify-center gap-2 border-t border-ink-500 text-bone hover:bg-ink-700 font-display uppercase tracking-widest text-xs"
              >
                <Plus size={14} /> Adicionar série
              </button>
            </article>
          );
        })}

        <div className="pt-2">
          <Button
            variant="outline"
            size="lg"
            full
            onClick={() => setPickerOpen(true)}
          >
            <Plus size={18} className="mr-2" /> Adicionar exercício
          </Button>
        </div>

        <div className="pt-1">
          <Button
            variant="primary"
            size="xl"
            full
            onClick={() => setEndOpen(true)}
            disabled={active.exercises.length === 0}
          >
            <Square size={16} className="mr-2" fill="currentColor" /> Finalizar treino
          </Button>
        </div>
      </div>

      <ExercisePicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={pickExercise}
      />
      <SetEditor
        open={!!setEditor}
        onClose={() => setSetEditor(null)}
        onSave={saveSet}
        defaultWeight={setEditor?.defaultWeight}
        defaultReps={setEditor?.defaultReps}
        exerciseName={setEditor?.exerciseName}
        setNumber={setEditor?.setNumber}
      />
      <ConfirmDialog
        open={endOpen}
        onClose={() => setEndOpen(false)}
        onConfirm={endActiveWorkout}
        title="Finalizar treino?"
        message={`Você fez ${totalSets} ${totalSets === 1 ? "série" : "séries"} em ${formatDuration(elapsed)}. Vamos guardar isso.`}
        confirmLabel="Finalizar"
      />
      <ConfirmDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={cancelActiveWorkout}
        title="Cancelar treino?"
        message="O treino será descartado e não ficará no histórico."
        confirmLabel="Sim, cancelar"
        cancelLabel="Voltar ao treino"
        destructive
      />
    </div>
  );
}

function NoActiveWorkout({ onStart }: { onStart: () => void }) {
  return (
    <div className="px-5 pt-8 pb-4">
      <header>
        <p className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
          Hora do trabalho
        </p>
        <h1 className="font-display text-5xl md:text-6xl tracking-brutal text-bone leading-none mt-1 uppercase">
          Pronto?
        </h1>
      </header>

      <div className="mt-8">
        <button
          type="button"
          onClick={onStart}
          className="group w-full bg-accent text-ink-900 px-5 py-12 hatch text-left relative overflow-hidden"
        >
          <div className="text-[11px] uppercase tracking-widest font-display">
            Toque para começar
          </div>
          <div className="font-display tracking-brutal text-6xl md:text-7xl uppercase leading-none mt-2">
            Iniciar<br />treino
          </div>
          <div className="absolute right-5 bottom-5 h-16 w-16 inline-flex items-center justify-center bg-ink-900 text-accent group-hover:scale-110 transition-transform">
            <Play size={28} fill="currentColor" />
          </div>
        </button>
      </div>

      <ul className="mt-8 space-y-3 text-sm text-ink-100">
        <li className="flex items-start gap-3">
          <span className="num text-accent">01</span>
          <span>Adicione cada exercício do seu treino.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="num text-accent">02</span>
          <span>Registre cada série com a carga e as repetições.</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="num text-accent">03</span>
          <span>Veja a progressão de carga ficar visível no tempo.</span>
        </li>
      </ul>

      <div className="mt-10 border-t border-ink-500 pt-6">
        <Link
          href="/historico"
          className="inline-flex items-center gap-2 text-ink-100 hover:text-bone text-sm"
        >
          Ver histórico de treinos →
        </Link>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number | string;
  suffix?: string;
}) {
  return (
    <div className="bg-ink-700 border border-ink-500 px-2 py-2">
      <div className="text-[10px] uppercase tracking-widest text-ink-200 font-display">
        {label}
      </div>
      <div className="num text-lg font-bold text-bone leading-none mt-1">
        {value}
        {suffix && <span className="text-ink-200 text-[10px] ml-1">{suffix}</span>}
      </div>
    </div>
  );
}
