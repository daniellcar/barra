import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1 font-display tracking-brutal text-bone",
        className,
      )}
    >
      <span>BARRA</span>
      <span aria-hidden className="text-accent">.</span>
    </span>
  );
}
