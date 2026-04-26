"use client";
import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, Props>(function Input(
  { className, label, hint, id, ...rest },
  ref,
) {
  const inputId = id ?? rest.name;
  return (
    <label className="block">
      {label && (
        <span className="block mb-2 text-[11px] uppercase tracking-widest text-ink-200 font-display">
          {label}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        {...rest}
        className={cn(
          "block w-full bg-ink-800 border border-ink-500 px-4 h-14 text-bone",
          "rounded-none placeholder:text-ink-300",
          "focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/40",
          "transition-colors",
          className,
        )}
      />
      {hint && (
        <span className="block mt-2 text-xs text-ink-200">{hint}</span>
      )}
    </label>
  );
});
