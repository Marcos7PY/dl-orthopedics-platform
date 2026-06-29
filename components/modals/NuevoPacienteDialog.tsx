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

interface NuevoPacienteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NuevoPacienteDialog({ open, onOpenChange }: NuevoPacienteDialogProps) {
  const agregarPaciente = useAppStore((s) => s.agregarPaciente);

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [edad, setEdad] = useState("");
  const [diagnostico, setDiagnostico] = useState("");
  const [guardado, setGuardado] = useState(false);

  function handleGuardar() {
    if (!nombre || !telefono) return;
    agregarPaciente({ nombre, telefono, edad, diagnostico });
    setGuardado(true);
    setTimeout(() => {
      setGuardado(false);
      onOpenChange(false);
      setNombre("");
      setTelefono("");
      setEdad("");
      setDiagnostico("");
    }, 900);
  }

  const listo = !!nombre && !!telefono;

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c]";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white text-slate-900 border border-slate-200 shadow-xl">
        {/* Header navy */}
        <div className="bg-[#1b3a8c] -mx-6 -mt-6 px-6 py-4 rounded-t-lg mb-2">
          <DialogHeader>
            <DialogTitle className="text-white text-base font-bold">Nuevo paciente</DialogTitle>
          </DialogHeader>
        </div>

        <div className="flex flex-col gap-4 py-1">
          {/* Nombre */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="np-nombre" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Nombre completo
            </label>
            <input
              id="np-nombre"
              type="text"
              placeholder="Ej. Carlos Mendoza"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className={inputClass}
              autoComplete="off"
            />
          </div>

          {/* Teléfono y edad */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="np-telefono" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                Teléfono
              </label>
              <input
                id="np-telefono"
                type="tel"
                placeholder="+51 9XX XXX XXX"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="np-edad" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                Edad
              </label>
              <input
                id="np-edad"
                type="number"
                min={1}
                max={120}
                placeholder="35"
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Diagnóstico */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="np-diagnostico" className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
              Diagnóstico principal{" "}
              <span className="text-slate-400 font-normal normal-case">(opcional)</span>
            </label>
            <input
              id="np-diagnostico"
              type="text"
              placeholder="Ej. Fractura de tibia"
              value={diagnostico}
              onChange={(e) => setDiagnostico(e.target.value)}
              className={inputClass}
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
            {guardado ? "Paciente registrado" : "Registrar paciente"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
