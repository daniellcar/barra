"use client";
import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useStore } from "@/lib/store";
import { DEFAULT_EXERCISES } from "@/lib/exercises";
import { MUSCLE_LABEL, type Exercise } from "@/lib/types";
import { cn, formatDateTime, formatDuration } from "@/lib/utils";

const MONTHS = [
  "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
  "Jul", "Ago", "Set", "Out", "Nov", "Dez",
];

export default function Historico() {
  const workouts = useStore((s) => s.workouts);
  const customExercises = useStore((s) => s.customExercises);

  const exMap = useMemo<Map<string, Exercise>>(() => {
    const m = new Map<string, Exercise>();
    DEFAULT_EXERCISES.forEach((e) => m.set(e.id, e));
    customExercises.forEach((e) => m.set(e.id, e));
    return m;
  }, [customExercises]);

  const finished = useMemo(
    () => workouts.filter((w) => w.endedAt).sort((a, b) => b.startedAt - a.startedAt),
    [workouts],
  );

  const grouped = useMemo(() => {
    const buckets = new Map<string, typeof finished>();
    for (const w of finished) {
      const d = new Date(w.startedAt);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const arr = buckets.get(key) ?? [];
      arr.push(w);
      buckets.set(key, arr);
    }
    return Array.from(buckets.entries()).map(([key, list]) => {
      const [y, m] = key.split("-").map(Number);
      return { key, label: `${MONTHS[m]} ${y}`, list };
    });
  }, [finished]);

  return (
    <div className="px-5 pt-6 pb-2 space-y-6">
      <header>
        <p className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
          O que você fez
        </p>
        <h1 className="font-display text-5xl tracking-brutal text-bone leading-none uppercase">
          Histórico<span className="text-accent">.</span>
        </h1>
      </header>

      {finished.length === 0 ? (
        <div className="border border-dashed border-ink-500 p-8 text-center text-ink-200 text-sm">
          Sem treinos finalizados ainda. Comece um pela aba Treino.
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(({ key, label, list }) => (
            <section key={key}>
              <header className="flex items-baseline justify-between border-b border-ink-500 pb-2 mb-2">
                <h2 className="font-display text-xl tracking-brutal uppercase text-bone">
                  {label}
                </h2>
                <span className="num text-[11px] text-ink-200">{list.length}</span>
              </header>
              <ul className="space-y-2">
                {list.map((w) => (
                  <WorkoutItem key={w.id} workout={w} exMap={exMap} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function WorkoutItem({
  workout,
  exMap,
}: {
  workout: ReturnType<typeof useStore.getState>["workouts"][number];
  exMap: Map<string, Exercise>;
}) {
  const [open, setOpen] = useState(false);
  const dur = workout.endedAt ? workout.endedAt - workout.startedAt : 0;
  const totalSets = workout.exercises.reduce((s, e) => s + e.sets.length, 0);
  const completedSets = workout.exercises.reduce(
    (s, e) => s + e.sets.filter((x) => x.completed).length,
    0,
  );
  const totalVolume = workout.exercises.reduce(
    (s, e) =>
      s + e.sets.reduce((sa, st) => sa + (st.completed ? st.weight * st.reps : 0), 0),
    0,
  );

  return (
    <li className="bg-ink-800 border border-ink-500">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3"
      >
        <div className="min-w-0">
          <div className="text-bone font-medium">
            {formatDateTime(workout.startedAt)}
          </div>
          <div className="text-[11px] text-ink-200 mt-0.5">
            {formatDuration(dur)} · {workout.exercises.length}{" "}
            {workout.exercises.length === 1 ? "exercício" : "exercícios"} · {completedSets}/{totalSets}{" "}
            séries
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="num text-bone text-right">
            <div className="font-bold">{Math.round(totalVolume).toLocaleString("pt-BR")}</div>
            <div className="text-[10px] uppercase tracking-widest text-ink-200">kg vol.</div>
          </div>
          {open ? <ChevronUp size={16} className="text-ink-200" /> : <ChevronDown size={16} className="text-ink-200" />}
        </div>
      </button>
      {open && (
        <div className="border-t border-ink-500 px-4 py-3 space-y-3">
          {workout.exercises.map((we) => {
            const ex = exMap.get(we.exerciseId);
            const exVol = we.sets.reduce(
              (s, st) => s + (st.completed ? st.weight * st.reps : 0),
              0,
            );
            return (
              <div key={we.id}>
                <div className="flex items-baseline justify-between border-b border-ink-500 pb-1">
                  <div>
                    <div className="text-bone font-medium text-sm">
                      {ex?.name ?? "Exercício"}
                    </div>
                    {ex && (
                      <div className="text-[10px] uppercase tracking-widest text-ink-300 font-display">
                        {MUSCLE_LABEL[ex.muscleGroup]}
                      </div>
                    )}
                  </div>
                  <div className="num text-[11px] text-ink-100">
                    {Math.round(exVol).toLocaleString("pt-BR")} kg
                  </div>
                </div>
                <ul className="mt-1.5 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 text-[12px]">
                  {we.sets.map((s, i) => (
                    <li
                      key={s.id}
                      className={cn(
                        "num flex items-center gap-2",
                        s.completed ? "text-bone" : "text-ink-300 line-through",
                      )}
                    >
                      <span className="text-ink-300 text-[10px]">
                        #{String(i + 1).padStart(2, "0")}
                      </span>
                      {s.weight}kg × {s.reps}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </li>
  );
}
