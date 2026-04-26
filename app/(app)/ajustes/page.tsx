"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft, Download, Upload, Lock, ShieldAlert, Calendar,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/workout/ConfirmDialog";
import { useStore } from "@/lib/store";
import { formatDateTime } from "@/lib/utils";

export default function Ajustes() {
  const router = useRouter();
  const user = useStore((s) => s.user);
  const workouts = useStore((s) => s.workouts);
  const customExercises = useStore((s) => s.customExercises);
  const lock = useStore((s) => s.lock);
  const reset = useStore((s) => s.reset);

  const [resetOpen, setResetOpen] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function exportData() {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            exportedAt: new Date().toISOString(),
            user: user
              ? { name: user.name, createdAt: user.createdAt }
              : null,
            customExercises,
            workouts,
          },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `barra-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importData(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== "string") throw new Error("invalid file");
        const data = JSON.parse(text);
        if (!Array.isArray(data.workouts) || !Array.isArray(data.customExercises)) {
          throw new Error("Formato inválido");
        }
        const state = useStore.getState();
        useStore.setState({
          ...state,
          customExercises: data.customExercises,
          workouts: data.workouts,
        });
        setImportMsg(
          `Importado: ${data.workouts.length} treinos · ${data.customExercises.length} exercícios`,
        );
      } catch (err) {
        setImportMsg("Erro ao importar: " + (err as Error).message);
      }
    };
    reader.readAsText(file);
  }

  function performLock() {
    lock();
    router.replace("/entrar");
  }

  function performReset() {
    reset();
    router.replace("/setup");
  }

  return (
    <div className="px-5 pt-6 pb-2 space-y-6">
      <Link
        href="/inicio"
        className="text-ink-200 hover:text-bone text-sm inline-flex items-center gap-1"
      >
        <ChevronLeft size={16} /> Início
      </Link>

      <header>
        <p className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
          Conta e dados
        </p>
        <h1 className="font-display text-5xl tracking-brutal text-bone leading-none uppercase">
          Ajustes<span className="text-accent">.</span>
        </h1>
      </header>

      <section className="bg-ink-800 border border-ink-500 p-5">
        <div className="text-[11px] uppercase tracking-widest text-ink-200 font-display">
          Atleta
        </div>
        <div className="font-display text-3xl tracking-brutal text-bone leading-none uppercase mt-1">
          {user?.name ?? "—"}
        </div>
        {user && (
          <div className="text-xs text-ink-200 mt-2 inline-flex items-center gap-1.5">
            <Calendar size={12} /> conta criada em{" "}
            <span className="num">{formatDateTime(user.createdAt)}</span>
          </div>
        )}
        <div className="mt-3 flex gap-4 text-xs text-ink-200">
          <span>
            <span className="num text-bone">{workouts.length}</span> treinos
          </span>
          <span>
            <span className="num text-bone">{customExercises.length}</span> exercícios personalizados
          </span>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-sm tracking-widest uppercase text-ink-100">
          Backup
        </h2>
        <Button variant="secondary" full size="lg" onClick={exportData}>
          <Download size={16} className="mr-2" /> Exportar dados (JSON)
        </Button>
        <Button
          variant="outline"
          full
          size="lg"
          onClick={() => fileRef.current?.click()}
        >
          <Upload size={16} className="mr-2" /> Importar dados
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) importData(f);
            e.target.value = "";
          }}
          className="hidden"
        />
        {importMsg && (
          <p className="text-xs text-ink-100 mt-1">{importMsg}</p>
        )}
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-sm tracking-widest uppercase text-ink-100">
          Sessão
        </h2>
        <Button variant="secondary" full size="lg" onClick={performLock}>
          <Lock size={16} className="mr-2" /> Bloquear (sair)
        </Button>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-sm tracking-widest uppercase text-danger">
          Zona de perigo
        </h2>
        <Button
          variant="danger"
          full
          size="lg"
          onClick={() => setResetOpen(true)}
        >
          <ShieldAlert size={16} className="mr-2" /> Apagar tudo e recomeçar
        </Button>
        <p className="text-[11px] text-ink-200 leading-relaxed">
          Remove todos os treinos, exercícios personalizados e a senha mestra.
          Considere exportar antes.
        </p>
      </section>

      <footer className="text-center text-[10px] uppercase tracking-widest text-ink-300 font-display pt-6">
        BARRA · v1.0 · Cada série conta
      </footer>

      <ConfirmDialog
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        onConfirm={performReset}
        title="Apagar tudo?"
        message="Essa ação remove todos os dados deste dispositivo e não pode ser desfeita."
        confirmLabel="Apagar tudo"
        cancelLabel="Voltar"
        destructive
      />
    </div>
  );
}
