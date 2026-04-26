"use client";
import { useMemo, useState } from "react";
import { Search, Plus } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";
import { DEFAULT_EXERCISES } from "@/lib/exercises";
import { MUSCLE_LABEL, type Exercise, type MuscleGroup } from "@/lib/types";
import { useStore } from "@/lib/store";

interface Props {
  open: boolean;
  onClose: () => void;
  onPick: (exerciseId: string) => void;
}

const ORDER: MuscleGroup[] = [
  "peito", "costas", "pernas", "ombros", "biceps", "triceps",
  "abdomen", "gluteos", "panturrilha", "antebraco", "cardio",
];

export function ExercisePicker({ open, onClose, onPick }: Props) {
  const customExercises = useStore((s) => s.customExercises);
  const addCustomExercise = useStore((s) => s.addCustomExercise);
  const [query, setQuery] = useState("");
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [group, setGroup] = useState<MuscleGroup>("peito");

  const all = useMemo<Exercise[]>(
    () => [...DEFAULT_EXERCISES, ...customExercises],
    [customExercises],
  );
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        MUSCLE_LABEL[e.muscleGroup].toLowerCase().includes(q),
    );
  }, [all, query]);

  const grouped = useMemo(() => {
    const byGroup: Record<MuscleGroup, Exercise[]> = {} as never;
    for (const g of ORDER) byGroup[g] = [];
    for (const e of filtered) byGroup[e.muscleGroup].push(e);
    return byGroup;
  }, [filtered]);

  function close() {
    setQuery("");
    setCreating(false);
    setName("");
    setGroup("peito");
    onClose();
  }

  function pick(id: string) {
    onPick(id);
    close();
  }

  function createCustom() {
    if (!name.trim()) return;
    const ex = addCustomExercise(name.trim(), group);
    pick(ex.id);
  }

  return (
    <Sheet open={open} onClose={close} title="Escolher exercício" fullHeight>
      {creating ? (
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-ink-200 font-display mb-2">
              Nome do exercício
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex.: Crossover alto"
              autoFocus
              className="w-full bg-ink-700 border border-ink-500 px-4 h-14 text-bone placeholder:text-ink-300 focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-widest text-ink-200 font-display mb-2">
              Grupo muscular
            </label>
            <div className="grid grid-cols-3 gap-2">
              {ORDER.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={
                    "h-12 text-xs uppercase tracking-widest font-display border " +
                    (group === g
                      ? "bg-accent text-ink-900 border-accent"
                      : "bg-ink-800 border-ink-500 text-ink-100 hover:border-bone")
                  }
                >
                  {MUSCLE_LABEL[g]}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="btn-tactile h-12 flex-1 bg-ink-700 border border-ink-500 text-bone hover:bg-ink-600"
            >
              Voltar
            </button>
            <button
              type="button"
              onClick={createCustom}
              disabled={!name.trim()}
              className="btn-tactile h-12 flex-1 bg-accent text-ink-900 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Criar e adicionar
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="sticky top-0 z-10 bg-ink-800 px-5 py-3 border-b border-ink-500">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-200"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar exercício…"
                className="w-full pl-10 pr-3 h-12 bg-ink-700 border border-ink-500 text-bone placeholder:text-ink-300 focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="px-5 pb-6">
            <button
              type="button"
              onClick={() => setCreating(true)}
              className="w-full mt-4 h-14 flex items-center justify-center gap-2 bg-ink-700 border-2 border-dashed border-ink-400 text-bone hover:border-accent hover:text-accent transition-colors font-display uppercase tracking-widest text-xs"
            >
              <Plus size={16} />
              Criar exercício personalizado
            </button>

            <div className="mt-6 space-y-6">
              {ORDER.map((g) =>
                grouped[g].length > 0 ? (
                  <section key={g}>
                    <header className="flex items-baseline justify-between border-b border-ink-500 pb-2 mb-2">
                      <h3 className="font-display text-xl tracking-brutal text-bone">
                        {MUSCLE_LABEL[g]}
                      </h3>
                      <span className="num text-[11px] text-ink-200">
                        {grouped[g].length}
                      </span>
                    </header>
                    <ul className="divide-y divide-ink-500">
                      {grouped[g].map((e) => (
                        <li key={e.id}>
                          <button
                            type="button"
                            onClick={() => pick(e.id)}
                            className="w-full text-left py-3 flex items-center justify-between gap-3 group"
                          >
                            <div className="min-w-0">
                              <div className="text-sm text-bone truncate">
                                {e.name}
                                {e.isCustom && (
                                  <span className="ml-2 text-[10px] uppercase tracking-widest text-accent">
                                    Custom
                                  </span>
                                )}
                              </div>
                              {e.equipment && (
                                <div className="text-[11px] text-ink-200">
                                  {e.equipment}
                                </div>
                              )}
                            </div>
                            <Plus
                              size={18}
                              className="text-ink-200 group-hover:text-accent transition-colors"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null,
              )}

              {filtered.length === 0 && (
                <div className="text-center py-12 text-ink-200 text-sm">
                  Nenhum exercício encontrado.
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </Sheet>
  );
}
