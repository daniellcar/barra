"use client";
import { useState } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { NumberStepper } from "@/components/ui/NumberStepper";
import { Button } from "@/components/ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (weight: number, reps: number) => void;
  defaultWeight?: number;
  defaultReps?: number;
  exerciseName?: string;
  setNumber?: number;
}

export function SetEditor({
  open,
  onClose,
  onSave,
  defaultWeight = 20,
  defaultReps = 10,
  exerciseName,
  setNumber,
}: Props) {
  const [weight, setWeight] = useState(defaultWeight);
  const [reps, setReps] = useState(defaultReps);

  function save() {
    onSave(weight, reps);
    onClose();
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={
        setNumber
          ? `Série ${setNumber}${exerciseName ? " · " + exerciseName : ""}`
          : "Adicionar série"
      }
    >
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <NumberStepper
            label="Carga"
            unit="kg"
            value={weight}
            onChange={setWeight}
            step={2.5}
            decimals={2}
            min={0}
            max={1000}
          />
          <NumberStepper
            label="Repetições"
            value={reps}
            onChange={setReps}
            step={1}
            min={0}
            max={999}
          />
        </div>

        <div className="grid grid-cols-4 gap-2 pt-2">
          {[2.5, 5, 10, 20].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setWeight((w) => w + d)}
              className="h-10 num text-sm border border-ink-500 bg-ink-700 text-bone hover:border-accent hover:text-accent"
            >
              +{d}
            </button>
          ))}
        </div>

        <div className="pt-2">
          <Button onClick={save} variant="primary" size="lg" full>
            Salvar série
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
