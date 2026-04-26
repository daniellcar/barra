"use client";
import Link from "next/link";
import { useMemo } from "react";
import { use } from "react";
import { ChevronLeft, Trophy } from "lucide-react";
import { useStore } from "@/lib/store";
import { DEFAULT_EXERCISES } from "@/lib/exercises";
import { MUSCLE_LABEL, type Exercise } from "@/lib/types";
import { ProgressChart } from "@/components/charts/ProgressChart";
import { epley1RM, formatRelative } from "@/lib/utils";

export default function ProgressoExercicio({
  params,
}: {
  params: Promise<{ exerciseId: string }>;
}) {
  const { exerciseId } = use(params);
  const workouts = useStore((s) => s.workouts);
  const customExercises = useStore((s) => s.customExercises);

  const exercise = useMemo<Exercise | undefined>(() => {
    return (
      DEFAULT_EXERCISES.find((e) => e.id === exerciseId) ??
      customExercises.find((e) => e.id === exerciseId)
    );
  }, [exerciseId, customExercises]);

  const points = useMemo(() => {
    const out: { ts: number; weight: number; reps: number; oneRM: number }[] = [];
    const finished = workouts
      .filter((w) => w.endedAt)
      .sort((a, b) => a.startedAt - b.startedAt);
    for (const w of finished) {
      const we = w.exercises.find((x) => x.exerciseId === exerciseId);
      if (!we) continue;
      const completed = we.sets.filter((s) => s.completed);
      if (completed.length === 0) continue;
      const top = completed.reduce(
        (m, s) => (epley1RM(s.weight, s.reps) > epley1RM(m.weight, m.reps) ? s : m),
        completed[0],
      );
      out.push({
        ts: w.startedAt,
        weight: top.weight,
        reps: top.reps,
        oneRM: epley1RM(top.weight, top.reps),
      });
    }
    return out;
  }, [workouts, exerciseId]);

  const stats = useMemo(() => {
    if (points.length === 0) {
      return { best1RM: 0, bestWeight: 0, totalSets: 0, sessions: 0, first: 0, last: 0 };
    }
    const best1RM = points.reduce((m, p) => Math.max(m, p.oneRM), 0);
    const bestWeight = points.reduce((m, p) => Math.max(m, p.weight), 0);
    const totalSets = workouts
      .filter((w) => w.endedAt)
      .reduce(
        (s, w) =>
          s +
          w.exercises
            .filter((x) => x.exerciseId === exerciseId)
            .reduce((sa, e) => sa + e.sets.filter((st) => st.completed).length, 0),
        0,
      );
    return {
      best1RM,
      bestWeight,
      totalSets,
      sessions: points.length,
      first: points[0].ts,
      last: points[points.length - 1].ts,
    };
  }, [points, workouts, exerciseId]);

  if (!exercise) {
    return (
      <div className="px-5 pt-6">
        <Link href="/progresso" className="text-ink-200 hover:text-bone text-sm inline-flex items-center gap-1">
          <ChevronLeft size={16} /> Voltar
        </Link>
        <p className="mt-6 text-bone">Exercício não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="px-5 pt-6 pb-2 space-y-5">
      <Link
        href="/progresso"
        className="text-ink-200 hover:text-bone text-sm inline-flex items-center gap-1"
      >
        <ChevronLeft size={16} /> Progresso
      </Link>

      <header>
        <p className="text-[11px] uppercase tracking-widest text-accent font-display">
          {MUSCLE_LABEL[exercise.muscleGroup]}
        </p>
        <h1 className="font-display text-4xl md:text-5xl tracking-brutal text-bone leading-none uppercase mt-1">
          {exercise.name}
        </h1>
        {exercise.equipment && (
          <p className="text-ink-200 text-xs mt-1">{exercise.equipment}</p>
        )}
      </header>

      <section className="grid grid-cols-2 gap-2">
        <div className="bg-accent text-ink-900 px-3 py-3">
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-display">
            <Trophy size={14} />
            <span>1RM estimado</span>
          </div>
          <div className="num mt-1.5 text-3xl font-bold leading-none">
            {stats.best1RM}
            <span className="text-[10px] uppercase tracking-widest ml-1">kg</span>
          </div>
        </div>
        <div className="bg-ink-800 border border-ink-500 px-3 py-3">
          <div className="text-[10px] uppercase tracking-widest text-ink-200 font-display">
            Carga máxima
          </div>
          <div className="num mt-1.5 text-3xl font-bold text-bone leading-none">
            {stats.bestWeight}
            <span className="text-[10px] uppercase tracking-widest ml-1 text-ink-200">kg</span>
          </div>
        </div>
        <div className="bg-ink-800 border border-ink-500 px-3 py-3">
          <div className="text-[10px] uppercase tracking-widest text-ink-200 font-display">
            Sessões
          </div>
          <div className="num mt-1.5 text-3xl font-bold text-bone leading-none">
            {stats.sessions}
          </div>
        </div>
        <div className="bg-ink-800 border border-ink-500 px-3 py-3">
          <div className="text-[10px] uppercase tracking-widest text-ink-200 font-display">
            Séries totais
          </div>
          <div className="num mt-1.5 text-3xl font-bold text-bone leading-none">
            {stats.totalSets}
          </div>
        </div>
      </section>

      <section>
        <header className="flex items-baseline justify-between border-b border-ink-500 pb-2 mb-3">
          <h2 className="font-display text-lg tracking-brutal uppercase text-bone">
            Curva de carga
          </h2>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest font-display">
            <span className="inline-flex items-center gap-1.5 text-accent">
              <span className="h-0.5 w-3 bg-accent" /> 1RM
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-200">
              <span className="h-0.5 w-3 bg-ink-300" /> Carga
            </span>
          </div>
        </header>
        {points.length === 0 ? (
          <div className="border border-dashed border-ink-500 p-8 text-center text-ink-200 text-sm">
            Sem dados suficientes ainda.
          </div>
        ) : (
          <ProgressChart data={points} />
        )}
      </section>

      <section>
        <header className="flex items-baseline justify-between border-b border-ink-500 pb-2 mb-2">
          <h2 className="font-display text-lg tracking-brutal uppercase text-bone">
            Sessões
          </h2>
          <span className="num text-[11px] text-ink-200">{points.length}</span>
        </header>
        <ul className="divide-y divide-ink-500">
          {[...points].reverse().map((p, i) => (
            <li key={i} className="py-2 flex items-baseline justify-between">
              <span className="text-ink-100 text-sm">{formatRelative(p.ts)}</span>
              <div className="num text-sm text-bone">
                {p.weight}kg × {p.reps}{" "}
                <span className="text-ink-200 ml-2 text-xs">
                  ({p.oneRM}kg 1RM est.)
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
