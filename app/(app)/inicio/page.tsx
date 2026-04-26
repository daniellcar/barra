"use client";
import Link from "next/link";
import { useMemo } from "react";
import { Settings, Play, ChevronRight, Flame, Dumbbell as DBI, Weight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { DEFAULT_EXERCISES } from "@/lib/exercises";
import { calcStreak, formatRelative, formatDuration } from "@/lib/utils";

export default function Inicio() {
  const user = useStore((s) => s.user);
  const workouts = useStore((s) => s.workouts);
  const customExercises = useStore((s) => s.customExercises);
  const activeWorkoutId = useStore((s) => s.activeWorkoutId);

  const exById = useMemo(() => {
    const m = new Map<string, string>();
    DEFAULT_EXERCISES.forEach((e) => m.set(e.id, e.name));
    customExercises.forEach((e) => m.set(e.id, e.name));
    return m;
  }, [customExercises]);

  const finishedWorkouts = workouts.filter((w) => w.endedAt);
  const stats = useMemo(() => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const inMonth = finishedWorkouts.filter((w) => w.startedAt >= monthStart);
    const monthVolume = inMonth.reduce(
      (acc, w) =>
        acc +
        w.exercises.reduce(
          (s, e) =>
            s + e.sets.reduce((sa, st) => sa + (st.completed ? st.weight * st.reps : 0), 0),
          0,
        ),
      0,
    );
    return {
      streak: calcStreak(finishedWorkouts.map((w) => w.startedAt)),
      monthCount: inMonth.length,
      monthVolume,
    };
  }, [finishedWorkouts]);

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 5) return "Boa madrugada";
    if (h < 12) return "Bom dia";
    if (h < 18) return "Boa tarde";
    return "Boa noite";
  }, []);

  const recent = finishedWorkouts.slice(0, 5);

  return (
    <div className="px-5 pt-6 pb-2 space-y-6">
      <header className="flex items-start justify-between">
        <div>
          <Logo className="text-3xl" />
        </div>
        <Link
          href="/ajustes"
          aria-label="Ajustes"
          className="h-10 w-10 inline-flex items-center justify-center border border-ink-500 text-ink-100 hover:text-bone hover:border-bone"
        >
          <Settings size={18} />
        </Link>
      </header>

      <section className="animate-fadeUp">
        <p className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
          {greeting}
        </p>
        <h1 className="font-display text-5xl md:text-6xl tracking-brutal text-bone leading-none">
          {user?.name?.toUpperCase()}
          <span className="text-accent">.</span>
        </h1>
      </section>

      <section className="grid grid-cols-3 gap-2">
        <Stat
          icon={<Flame size={16} className="text-accent" />}
          label="Sequência"
          value={stats.streak.toString()}
          unit={stats.streak === 1 ? "dia" : "dias"}
        />
        <Stat
          icon={<DBI size={16} className="text-accent" />}
          label="No mês"
          value={stats.monthCount.toString()}
          unit={stats.monthCount === 1 ? "treino" : "treinos"}
        />
        <Stat
          icon={<Weight size={16} className="text-accent" />}
          label="Volume mês"
          value={formatVolume(stats.monthVolume)}
          unit="kg"
        />
      </section>

      <section>
        {activeWorkoutId ? (
          <Link href="/treino" className="block group">
            <div className="relative bg-accent text-ink-900 p-5 hatch overflow-hidden">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest font-display">
                <span className="h-2 w-2 rounded-full bg-ink-900 animate-pulseDot" />
                Em treinamento
              </div>
              <div className="font-display tracking-brutal text-3xl mt-1 uppercase">
                Retomar agora
              </div>
              <ChevronRight
                size={28}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-transform group-hover:translate-x-1"
              />
            </div>
          </Link>
        ) : (
          <Link href="/treino" className="block group">
            <div className="relative bg-bone text-ink-900 px-5 py-6 overflow-hidden border-2 border-bone hover:bg-accent hover:border-accent transition-colors">
              <div className="text-[11px] uppercase tracking-widest font-display">
                Começar
              </div>
              <div className="font-display tracking-brutal text-4xl md:text-5xl uppercase leading-none mt-1">
                Iniciar treino
              </div>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 h-12 w-12 inline-flex items-center justify-center bg-ink-900 text-bone group-hover:bg-ink-900 group-hover:text-accent">
                <Play size={20} fill="currentColor" />
              </div>
            </div>
          </Link>
        )}
      </section>

      <section>
        <header className="flex items-baseline justify-between border-b border-ink-500 pb-2 mb-2">
          <h2 className="font-display text-xl tracking-brutal uppercase text-bone">
            Treinos recentes
          </h2>
          <Link
            href="/historico"
            className="text-[10px] uppercase tracking-widest text-ink-200 hover:text-accent"
          >
            Ver tudo →
          </Link>
        </header>
        {recent.length === 0 ? (
          <div className="border border-dashed border-ink-500 p-6 text-center text-ink-200 text-sm">
            Nenhum treino registrado ainda. Hora da primeira série.
          </div>
        ) : (
          <ul className="divide-y divide-ink-500">
            {recent.map((w) => {
              const dur = w.endedAt ? w.endedAt - w.startedAt : 0;
              const totalSets = w.exercises.reduce((s, e) => s + e.sets.length, 0);
              const vol = w.exercises.reduce(
                (s, e) =>
                  s + e.sets.reduce((sa, st) => sa + (st.completed ? st.weight * st.reps : 0), 0),
                0,
              );
              const exNames = w.exercises
                .map((e) => exById.get(e.exerciseId) ?? "Exercício")
                .slice(0, 3)
                .join(" · ");
              return (
                <li key={w.id} className="py-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-bone font-medium truncate">
                        {w.title || exNames || "Treino"}
                      </div>
                      <div className="text-xs text-ink-200 mt-0.5">
                        {formatRelative(w.startedAt)} · {formatDuration(dur)} · {totalSets}{" "}
                        {totalSets === 1 ? "série" : "séries"}
                      </div>
                    </div>
                    <div className="num text-bone text-right">
                      <div className="text-sm font-bold">{formatVolume(vol)}<span className="text-ink-200 ml-1 text-[10px] uppercase tracking-widest">kg</span></div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="pt-4">
        <Link href="/progresso">
          <Button variant="outline" full size="lg">
            Ver progressão de carga
          </Button>
        </Link>
      </section>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className="bg-ink-800 border border-ink-500 px-3 py-3">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-ink-200 font-display">
        {icon}
        <span>{label}</span>
      </div>
      <div className="num mt-1.5 text-2xl font-bold text-bone leading-none">
        {value}
      </div>
      {unit && (
        <div className="num text-[10px] uppercase tracking-widest text-ink-200 mt-1">
          {unit}
        </div>
      )}
    </div>
  );
}

function formatVolume(kg: number): string {
  if (kg >= 10000) return (kg / 1000).toFixed(1).replace(".", ",") + "k";
  return Math.round(kg).toLocaleString("pt-BR");
}
