"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { BottomNav } from "./ui/BottomNav";

export function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const unlocked = useStore((s) => s.unlocked);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (!user) router.replace("/setup");
    else if (!unlocked) router.replace("/entrar");
  }, [mounted, user, unlocked, router]);

  if (!mounted || !user || !unlocked) {
    return (
      <main className="min-h-dvh flex items-center justify-center">
        <div className="font-display text-3xl tracking-brutal text-ink-300">
          BARRA<span className="text-accent">.</span>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <main className="flex-1 max-w-2xl w-full mx-auto pb-4">{children}</main>
      <BottomNav />
    </div>
  );
}
