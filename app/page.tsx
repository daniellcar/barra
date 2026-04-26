"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function Root() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const unlocked = useStore((s) => s.unlocked);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (!user) router.replace("/setup");
    else if (!unlocked) router.replace("/entrar");
    else router.replace("/inicio");
  }, [mounted, user, unlocked, router]);

  return (
    <main className="min-h-dvh flex items-center justify-center">
      <div className="font-display text-5xl tracking-brutal text-bone animate-pulse">
        BARRA<span className="text-accent">.</span>
      </div>
    </main>
  );
}
