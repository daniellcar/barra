"use client";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  label?: string;
  unit?: string;
  decimals?: number;
}

export function NumberStepper({
  value,
  onChange,
  step = 1,
  min = 0,
  max = 9999,
  label,
  unit,
  decimals = 0,
}: Props) {
  const clamp = (n: number) => Math.max(min, Math.min(max, n));
  const dec = () => onChange(clamp(round(value - step, decimals)));
  const inc = () => onChange(clamp(round(value + step, decimals)));

  return (
    <div className="flex flex-col">
      {label && (
        <span className="text-[10px] uppercase tracking-widest text-ink-200 font-display mb-1.5">
          {label}
        </span>
      )}
      <div className="flex items-stretch border border-ink-500 bg-ink-800">
        <button
          type="button"
          onClick={dec}
          className={cn(
            "h-14 w-14 inline-flex items-center justify-center",
            "border-r border-ink-500 text-ink-100 hover:bg-ink-700 active:bg-ink-600",
          )}
          aria-label={`Diminuir ${label}`}
        >
          <Minus size={18} strokeWidth={2.5} />
        </button>
        <input
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          max={max}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(clamp(Number(e.target.value) || 0))}
          className="num flex-1 min-w-0 text-center bg-transparent text-2xl font-bold text-bone focus:outline-none focus:bg-ink-700"
        />
        {unit && (
          <span className="num self-center pr-2 text-xs text-ink-200 uppercase tracking-widest">
            {unit}
          </span>
        )}
        <button
          type="button"
          onClick={inc}
          className={cn(
            "h-14 w-14 inline-flex items-center justify-center",
            "border-l border-ink-500 text-ink-100 hover:bg-ink-700 active:bg-ink-600",
          )}
          aria-label={`Aumentar ${label}`}
        >
          <Plus size={18} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

function round(n: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(n * f) / f;
}
