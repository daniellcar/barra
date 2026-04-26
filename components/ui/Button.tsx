"use client";
import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline" | "danger" | "secondary";
type Size = "sm" | "md" | "lg" | "xl";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-ink-900 hover:bg-accent-dark active:bg-accent-dark shadow-[inset_0_-3px_0_rgba(0,0,0,0.18)]",
  secondary:
    "bg-ink-700 text-bone hover:bg-ink-600 border border-ink-500",
  ghost:
    "bg-transparent text-bone hover:bg-ink-700",
  outline:
    "bg-transparent text-bone border border-ink-500 hover:border-bone hover:bg-ink-800",
  danger:
    "bg-danger text-bone hover:opacity-90",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-3 text-xs",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-6 text-base",
  xl: "h-16 px-8 text-lg",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { className, variant = "primary", size = "md", full, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      {...rest}
      className={cn(
        "btn-tactile",
        variants[variant],
        sizes[size],
        full && "w-full",
        className,
      )}
    >
      {children}
    </button>
  );
});
