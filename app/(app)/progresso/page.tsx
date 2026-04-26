"use client";
import Link from "next/link";
import { useMemo } from "react";
import { TrendingUp, ArrowUpRight, Minus } from "lucide-react";
import { useStore } from "@/lib/store";
import { DEFAULT_EXERCISES } from "@/lib/exercises";
import { MUSCLE_LABEL, type Exercise, type WorkoutSet } from "@/lib/types";
import { epley1RM, formatRelative } from "@/lib/utils";

interface ExerciseAgg {
  exerciseId: string;
  name: string;
  muscle: string;
  lastTs: number;
  lastWeight: number;
  lastReps: number;
  best1RM: number;
  prev1RM: number;
  history: { ts: number; weight: number; reps: number; oneRM: number }[];
}

export default function Progresso() {
  const workouts = useStore((s) => s.workouts);
  const customExercises = useStore((s) => s.customExercises);

  const exMap = useMemo<Map<string, Exercise>>(() => {
    const m = new Map<string, Exercise>();
    DEFAULT_EXERCISES.forEach((e) => m.set(e.id, e));
    customExercises.forEach((e) => m.set(e.id, e));
    return m;
  }, [customExercises]);

  const aggregated = useMemo<ExerciseAgg[]>(() => {
    const buckets = new Map<string, ExerciseAgg>();
    const finished = workouts
      .filter((w) => w.endedAt)
      .sort((a, b) => a.startedAt - b.startedAt);
    for (const w of finished) {
      for (const we of w.exercises) {
        const ex = exMap.get(we.exerciseId);
        if (!ex) continue;
        let bucket = buckets.get(we.exerciseId);
        if (!bucket) {
          bucket = {
            exerciseId: we.exerciseId,
            name: ex.name,
            muscle: MUSCLE_LABEL[ex.muscleGroup],
            lastTs: 0,
            lastWeight: 0,
            lastReps: 0,
            best1RM: 0,
            prev1RM: 0,
            history: [],
          };
          buckets.set(we.exerciseId, bucket);
        }
        const completed = we.sets.filter((s: WorkoutSet) => s.completed);
        if (completed.length === 0) continue;
        const top = completed.reduce(
          (m, s) =>
            epley1RM(s.weight, s.reps) > epley1RM(m.weight, m.reps) ? s : m,
          completed[0],
        );
        const oneRM = epley1RM(top.weight, top.reps);
        bucket.history.push({
          ts: w.startedAt,
          weight: top.weight,
          reps: top.reps,
          oneRM,
        });
        if (w.startedAt > bucket.lastTs) {
          bucket.lastTs = w.startedAt;
          bucket.lastWeight = top.weight;
          bucket.lastReps = top.reps;
        }
      }
    }
    for (const b of buckets.values()) {
      const top1RM = b.history.reduce((m, h) => Math.max(m, h.oneRM), 0);
      b.best1RM = top1RM;
      b.prev1RM = b.history.length > 1 ? b.history[b.history.length - 2].oneRM : 0;
    }
    return Array.from(buckets.values()).sort((a, b) => b.lastTs - a.lastTs);
  }, [workouts, exMap]);

  return (
    <div className="px-5 pt-6 pb-2 space-y-6">
      <header>
        <p className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
          A carga sobe
        </p>
        <h1 className="font-display text-5xl tracking-brutal text-bone leading-none uppercase">
          Progresso<span className="text-accent">.</span>
        </h1>
      </header>

      {aggregated.length === 0 ? (
        <div className="border border-dashed border-ink-500 p-8 text-center text-ink-200 text-sm">
          Termine pelo menos um treino para ver sua progressão.
        </div>
      ) : (
        <ul className="space-y-2">
          {aggregated.map((agg) => {
            const trend = agg.prev1RM
              ? ((agg.best1RM - agg.prev1RM) / agg.prev1RM) * 100
              : 0;
            const trendUp = trend > 0.5;
            const trendDown = trend < -0.5;
            return (
              <li key={agg.exerciseId}>
                <Link
                  href={`/progresso/${agg.exerciseId}`}
                  className="block bg-ink-800 border border-ink-500 hover:border-accent transition-colors group"
                >
                  <div className="px-4 py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[10px] uppercase tracking-widest text-ink-200 font-display">
                        {agg.muscle}
                      </div>
                      <div className="text-bone font-medium truncate">
                        {agg.name}
                      </div>
                      <div className="text-[11px] text-ink-200 mt-0.5">
                        Última:{" "}
                        <span className="num text-ink-100">
                          {agg.lastWeight}kg × {agg.lastReps}
                        </span>{" "}
                        · {formatRelative(agg.lastTs)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="num text-bone text-xl font-bold leading-none">
                        {agg.best1RM}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-ink-200">
                        1RM est.
                      </div>
                      {agg.history.length > 1 && (
                        <div
                          className={
                            "num text-[11px] mt-1 inline-flex items-center gap-0.5 " +
                            (trendUp
                              ? "text-accent"
                              : trendDown
                                ? "text-danger"
                                : "text-ink-200")
                          }
                        >
                          {trendUp ? (
                            <ArrowUpRight size={12} />
                          ) : trendDown ? (
                            <ArrowUpRight size={12} className="rotate-90" />
                          ) : (
                            <Minus size={12} />
                          )}
                          {Math.abs(trend).toFixed(1)}%
                        </div>
                      )}
                    </div>
                  </div>
                  <Sparkline data={agg.history.slice(-20).map((h) => h.oneRM)} />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Sparkline({ data }: { data: number[] }) {
  if (data.length < 2) {
    return (
      <div className="px-4 pb-3 text-[11px] text-ink-300 flex items-center gap-2">
        <TrendingUp size={12} /> Mais dados em breve
      </div>
    );
  }
  const w = 280;
  const h = 32;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <div className="px-4 pb-3">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-8">
        <polyline
          points={pts}
          fill="none"
          stroke="#d4ff00"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
