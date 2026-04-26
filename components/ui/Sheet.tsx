"use client";
import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  fullHeight?: boolean;
}

export function Sheet({ open, onClose, title, children, fullHeight }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center md:justify-center">
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar"
        className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm animate-[fadeUp_0.2s_ease-out]"
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative w-full md:max-w-lg bg-ink-800 border-t-2 md:border-2 border-accent",
          "shadow-[0_-12px_32px_rgba(0,0,0,0.6)]",
          "animate-[fadeUp_0.25s_cubic-bezier(0.2,0.8,0.2,1)_both]",
          fullHeight ? "h-[88dvh]" : "max-h-[88dvh]",
          "flex flex-col safe-bottom",
        )}
      >
        <div className="flex items-center justify-between px-5 h-14 border-b border-ink-500 shrink-0">
          {title ? (
            <h2 className="font-display uppercase tracking-widest text-sm text-bone">
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="-mr-2 h-10 w-10 inline-flex items-center justify-center text-ink-100 hover:text-bone"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
