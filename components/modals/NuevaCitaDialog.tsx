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
import type { TipoCita } from "@/types";

interface NuevaCitaDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pacienteIdInicial?: string;
}

const TIPOS: TipoCita[] = ["Control", "Evaluación", "Fisioterapia", "Procedimiento"];

const tipoBadge: Record<TipoCita, string> = {
  Control: "bg-blue-50 text-[#1b3a8c] border-[#1b3a8c]/30",
  Evaluación: "bg-blue-50 text-[#1b3a8c] border-[#1b3a8c]/30",
  Fisioterapia: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Procedimiento: "bg-amber-50 text-amber-700 border-amber-200",
};

export function NuevaCitaDialog({ open, onOpenChange, pacienteIdInicial }: NuevaCitaDialogProps) {
  const pacientes = useAppStore((s) => s.pacientes);
  const agregarCita = useAppStore((s) => s.agregarCita);

  const [pacienteId, setPacienteId] = useState(pacienteIdInicial ?? "");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [tipo, setTipo] = useState<TipoCita>("Control");
  const [descripcion, setDescripcion] = useState("");
  const [guardado, setGuardado] = useState(false);

  function handleGuardar() {
    if (!pacienteId || !fecha || !hora) return;

    agregarCita({ pacienteId, fecha, hora, tipo, descripcion });

    setGuardado(true);
    setTimeout(() => {
      setGuardado(false);
      onOpenChange(false);
      if (!pacienteIdInicial) setPacienteId("");
      setFecha("");
      setHora("");
      setTipo("Control");
      setDescripcion("");
    }, 900);
  }

  const listo = !!pacienteId && !!fecha && !!hora;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white text-slate-900 border border-slate-200 shadow-xl">
        {/* Header con franja navy */}
        <div className="bg-[#1b3a8c] -mx-6 -mt-6 px-6 py-4 rounded-t-lg mb-2">
          <DialogHeader>
            <DialogTitle className="text-white text-base font-bold">Nueva cita</DialogTitle>
          </DialogHeader>
        </div>

        <div className="flex flex-col gap-4 py-1">
          {/* Paciente */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nc-paciente" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Paciente
            </label>
            <select
              id="nc-paciente"
              value={pacienteId}
              onChange={(e) => setPacienteId(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c]"
            >
              <option value="">Seleccionar paciente…</option>
              {pacientes.map((p) => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
          </div>

          {/* Fecha y hora */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nc-fecha" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Fecha</label>
              <input
                id="nc-fecha"
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c]"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nc-hora" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Hora</label>
              <input
                id="nc-hora"
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c]"
              />
            </div>
          </div>

          {/* Tipo de cita */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide" id="nc-tipo-label">
              Tipo de cita
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="nc-tipo-label">
              {TIPOS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTipo(t)}
                  aria-pressed={tipo === t}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                    tipo === t
                      ? tipoBadge[t] + " ring-2 ring-offset-1 ring-[#1b3a8c]/30"
                      : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Descripción */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="nc-descripcion" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Descripción <span className="text-slate-400 font-normal normal-case">(opcional)</span>
            </label>
            <textarea
              id="nc-descripcion"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Motivo de la consulta…"
              rows={2}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c] resize-none"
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
            {guardado ? "Cita guardada" : "Guardar cita"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
