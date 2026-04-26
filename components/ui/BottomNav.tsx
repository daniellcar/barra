"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Dumbbell, History, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = {
  href: string;
  label: string;
  icon: typeof Home;
  hero?: boolean;
};

const tabs: Tab[] = [
  { href: "/inicio", label: "Início", icon: Home },
  { href: "/treino", label: "Treino", icon: Dumbbell, hero: true },
  { href: "/historico", label: "Histórico", icon: History },
  { href: "/progresso", label: "Progresso", icon: TrendingUp },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="sticky bottom-0 z-30 bg-ink-900/95 backdrop-blur border-t border-ink-500 safe-bottom">
      <ul className="grid grid-cols-4 max-w-2xl mx-auto">
        {tabs.map(({ href, label, icon: Icon, hero }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 h-16 transition-colors",
                  active ? "text-accent" : "text-ink-200 hover:text-bone",
                  hero && "relative",
                )}
              >
                {hero && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1 w-12 transition-colors",
                      active ? "bg-accent" : "bg-ink-500",
                    )}
                  />
                )}
                <Icon size={20} strokeWidth={2.25} />
                <span className="text-[10px] uppercase tracking-widest font-display">
                  {label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
