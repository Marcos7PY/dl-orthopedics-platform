"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";

interface NuevaConsultaDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  nombrePaciente: string;
  pacienteId: string;
}

export function NuevaConsultaDialog({
  open,
  onOpenChange,
  nombrePaciente,
  pacienteId,
}: NuevaConsultaDialogProps) {
  const agregarConsulta = useAppStore((s) => s.agregarConsulta);

  const [diagnostico, setDiagnostico] = useState("");
  const [notas, setNotas] = useState("");
  const [guardado, setGuardado] = useState(false);

  function handleGuardar() {
    if (!diagnostico || !notas) return;
    agregarConsulta(pacienteId, { diagnostico, notas });
    setGuardado(true);
    setTimeout(() => {
      setGuardado(false);
      onOpenChange(false);
      setDiagnostico("");
      setNotas("");
    }, 900);
  }

  const listo = !!diagnostico && !!notas;

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c]";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white text-slate-900 border border-slate-200 shadow-xl">
        {/* Header navy */}
        <div className="bg-[#1b3a8c] -mx-6 -mt-6 px-6 py-4 rounded-t-lg mb-2">
          <DialogHeader>
            <DialogTitle className="text-white text-base font-bold">Nueva consulta</DialogTitle>
          </DialogHeader>
          <p className="text-white/70 text-xs mt-1">
            Paciente: <span className="text-white font-semibold">{nombrePaciente}</span>
          </p>
        </div>

        <div className="flex flex-col gap-4 py-1">
          {/* Diagnóstico */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ncon-dx" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Diagnóstico
            </label>
            <input
              id="ncon-dx"
              type="text"
              placeholder="Ej. Control post fractura"
              value={diagnostico}
              onChange={(e) => setDiagnostico(e.target.value)}
              className={inputClass}
              autoComplete="off"
            />
          </div>

          {/* Notas clínicas */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="ncon-notas" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Notas clínicas
            </label>
            <textarea
              id="ncon-notas"
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Estado del paciente, evolución, indicaciones…"
              rows={4}
              className={cn(inputClass, "resize-none")}
            />
          </div>
        </div>

        <DialogFooter className="flex gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleGuardar}
            disabled={!listo || guardado}
            className={cn(
              "flex-1 sm:flex-none px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c]/40",
              guardado
                ? "bg-emerald-600"
                : listo
                ? "bg-[#1b3a8c] hover:bg-[#162f73] active:bg-[#11246b]"
                : "bg-slate-300 cursor-not-allowed"
            )}
          >
            {guardado ? "Consulta guardada" : "Guardar consulta"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
