"use client";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  destructive,
}: Props) {
  return (
    <Sheet open={open} onClose={onClose}>
      <div className="p-5 space-y-5">
        <div>
          <h3 className="font-display text-2xl tracking-brutal uppercase text-bone">
            {title}
          </h3>
          {message && <p className="mt-2 text-sm text-ink-100">{message}</p>}
        </div>
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" onClick={onClose} size="lg" full>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "danger" : "primary"}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            size="lg"
            full
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
