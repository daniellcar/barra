"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export function AuthShell({
  children,
  expecting,
}: {
  children: ReactNode;
  expecting: "setup" | "login";
}) {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const unlocked = useStore((s) => s.unlocked);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (user && unlocked) {
      router.replace("/inicio");
    } else if (expecting === "setup" && user) {
      router.replace("/entrar");
    } else if (expecting === "login" && !user) {
      router.replace("/setup");
    }
  }, [mounted, user, unlocked, expecting, router]);

  if (!mounted) {
    return (
      <main className="min-h-dvh flex items-center justify-center">
        <div className="font-display text-3xl tracking-brutal text-ink-300">
          BARRA<span className="text-accent">.</span>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
