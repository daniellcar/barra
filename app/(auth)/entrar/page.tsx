"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, RotateCcw } from "lucide-react";
import { AuthShell } from "@/components/AuthShell";
import { Logo } from "@/components/ui/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/workout/ConfirmDialog";
import { useStore } from "@/lib/store";
import { verifyPassword } from "@/lib/auth";

export default function Entrar() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const unlock = useStore((s) => s.unlock);
  const reset = useStore((s) => s.reset);

  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError(null);
    setLoading(true);
    try {
      const ok = await verifyPassword(password, user.salt, user.passwordHash);
      if (!ok) {
        setError("Senha incorreta.");
        setPassword("");
      } else {
        unlock();
        router.replace("/inicio");
      }
    } finally {
      setLoading(false);
    }
  }

  function performReset() {
    reset();
    router.replace("/setup");
  }

  return (
    <AuthShell expecting="login">
      <main className="relative min-h-dvh flex flex-col">
        <div aria-hidden className="absolute top-0 inset-x-0 h-2 stripe-pattern" />

        <header className="px-6 pt-20 pb-6">
          <Logo className="text-6xl md:text-7xl" />
          <p className="mt-4 text-2xl text-bone font-display tracking-brutal uppercase">
            Olá, {user?.name ?? "atleta"}.
          </p>
          <p className="text-ink-100 mt-1 text-sm">Pronto para mais um?</p>
        </header>

        <form
          onSubmit={submit}
          className="flex-1 px-6 py-4 flex flex-col gap-4 max-w-md w-full mx-auto"
        >
          <Input
            label="Senha mestra"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••"
            autoFocus
            autoComplete="current-password"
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
            disabled={loading || !password}
            className="mt-2"
          >
            {loading ? "Verificando..." : "Desbloquear"}{" "}
            <ArrowRight size={20} className="ml-2" />
          </Button>

          <button
            type="button"
            onClick={() => setResetOpen(true)}
            className="mt-6 text-xs uppercase tracking-widest text-ink-200 hover:text-danger inline-flex items-center justify-center gap-2"
          >
            <RotateCcw size={12} /> Esqueci minha senha · resetar tudo
          </button>
        </form>

        <footer className="px-6 pb-8 text-center text-[10px] uppercase tracking-widest text-ink-300 font-display">
          BARRA · cada repetição importa
        </footer>

        <ConfirmDialog
          open={resetOpen}
          onClose={() => setResetOpen(false)}
          onConfirm={performReset}
          title="Apagar tudo?"
          message="Não há recuperação de senha porque os dados ficam só aqui. Resetar irá apagar todos os treinos, exercícios personalizados e a senha. Não dá pra desfazer."
          confirmLabel="Apagar e recomeçar"
          cancelLabel="Voltar"
          destructive
        />
      </main>
    </AuthShell>
  );
}
