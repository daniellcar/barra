"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { generateSalt, hashPassword } from "@/lib/auth";

export default function Setup() {
  const router = useRouter();
  const setUser = useStore((s) => s.setUser);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim()) return setError("Diga seu nome para começarmos.");
    if (password.length < 4) return setError("A senha precisa de ao menos 4 caracteres.");
    if (password !== confirm) return setError("As senhas não conferem.");
    setLoading(true);
    try {
      const salt = generateSalt();
      const passwordHash = await hashPassword(password, salt);
      setUser({
        name: name.trim(),
        passwordHash,
        salt,
        createdAt: Date.now(),
      });
      router.replace("/inicio");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell expecting="setup">
      <main className="relative min-h-dvh flex flex-col">
        <div aria-hidden className="absolute top-0 inset-x-0 h-2 stripe-pattern" />

        <header className="px-6 pt-16 pb-4">
          <p className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
            Bem-vindo
          </p>
          <Logo className="text-7xl md:text-8xl mt-1" />
          <p className="mt-4 text-bone text-lg max-w-md leading-snug text-balance">
            Registre cada repetição. Veja a carga subir.{" "}
            <span className="text-accent">Sem desculpa.</span>
          </p>
        </header>

        <Marquee
          items={[
            "Cada série conta",
            "Sem nuvem · sem servidor · sem desculpa",
            "Levanta. Anota. Repete.",
            "Progressão é trabalho, não talento",
          ]}
        />

        <form
          onSubmit={submit}
          className="flex-1 px-6 py-8 flex flex-col gap-4 max-w-md w-full mx-auto"
        >
          <Input
            label="Seu nome"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como te chamamos?"
            autoComplete="given-name"
            autoFocus
          />
          <Input
            label="Senha mestra"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Mínimo 4 caracteres"
            autoComplete="new-password"
          />
          <Input
            label="Confirme a senha"
            name="confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Mesma senha, de novo"
            autoComplete="new-password"
          />

          {error && (
            <div className="border border-danger/60 bg-danger/10 text-danger text-sm px-3 py-2">
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="xl"
            full
            disabled={loading}
            className="mt-2"
          >
            {loading ? "Iniciando..." : "Começar"} <ArrowRight size={20} className="ml-2" />
          </Button>

          <div className="flex items-start gap-2 mt-4 text-ink-200 text-xs leading-relaxed">
            <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" />
            <p>
              Os dados ficam apenas neste dispositivo. Nada é enviado para servidores.
              Use uma senha que você lembra — ela não pode ser recuperada.
            </p>
          </div>
        </form>

        <footer className="px-6 pb-8 text-center text-[10px] uppercase tracking-widest text-ink-300 font-display">
          BARRA · v1.0 · Levante mais a cada semana
        </footer>
      </main>
    </AuthShell>
  );
}
