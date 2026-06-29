import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppStore } from "@/store/useAppStore";

export function NuevoTratamientoDialog({
  pacienteId,
  open,
  onOpenChange,
}: {
  pacienteId: string;
  open: boolean;
  onOpenChange: (val: boolean) => void;
}) {
  const agregarTratamiento = useAppStore((s) => s.agregarTratamiento);
  const [medicamento, setMedicamento] = useState("");
  const [dosis, setDosis] = useState("");
  const [duracion, setDuracion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medicamento || !dosis) return;
    agregarTratamiento(pacienteId, {
      medicamento,
      dosis,
      duracion,
      progreso: 0,
    });
    setMedicamento("");
    setDosis("");
    setDuracion("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl p-6">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold text-[#1b3a8c]">
            Nuevo Tratamiento
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Medicamento o Terapia
            </label>
            <input
              type="text"
              value={medicamento}
              onChange={(e) => setMedicamento(e.target.value)}
              placeholder="Ej. Ibuprofeno 400mg"
              className="h-12 bg-slate-50 border-transparent rounded-xl px-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Dosis / Frecuencia
            </label>
            <input
              type="text"
              value={dosis}
              onChange={(e) => setDosis(e.target.value)}
              placeholder="Ej. 1 cada 8 horas"
              className="h-12 bg-slate-50 border-transparent rounded-xl px-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Duración
            </label>
            <input
              type="text"
              value={duracion}
              onChange={(e) => setDuracion(e.target.value)}
              placeholder="Ej. 7 días"
              className="h-12 bg-slate-50 border-transparent rounded-xl px-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full h-12 bg-[#1b3a8c] hover:bg-blue-900 text-white font-semibold rounded-xl transition-colors"
          >
            Agregar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
