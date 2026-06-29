import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppStore } from "@/store/useAppStore";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Appointment, EstadoCita } from "@/types";

export function EditarCitaDialog({
  cita,
  open,
  onOpenChange,
}: {
  cita: Appointment | null;
  open: boolean;
  onOpenChange: (val: boolean) => void;
}) {
  const actualizarEstadoCita = useAppStore((s) => s.actualizarEstadoCita);

  const handleUpdate = (estado: EstadoCita) => {
    if (!cita) return;
    actualizarEstadoCita(cita.id, estado);
    onOpenChange(false);
  };

  if (!cita) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xs rounded-3xl p-6">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold text-[#1b3a8c] text-center">
            Estado de Cita
          </DialogTitle>
          <p className="text-center text-sm font-medium text-slate-600 mt-2">
            {cita.paciente} - {cita.hora}
          </p>
        </DialogHeader>

        <div className="flex flex-col gap-3 mt-2">
          <button
            onClick={() => handleUpdate("Completada")}
            className="flex items-center gap-3 p-4 rounded-xl border-2 border-emerald-100 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold transition-colors"
          >
            <CheckCircle2 className="size-5" />
            Marcar como Completada
          </button>

          <button
            onClick={() => handleUpdate("Confirmada")}
            className="flex items-center gap-3 p-4 rounded-xl border-2 border-blue-100 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold transition-colors"
          >
            <Clock className="size-5" />
            Mantener Confirmada
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
