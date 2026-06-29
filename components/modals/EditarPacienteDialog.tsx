import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppStore } from "@/store/useAppStore";
import type { Patient, EstadoPaciente } from "@/types";
import { cn } from "@/lib/utils";

export function EditarPacienteDialog({
  paciente,
  open,
  onOpenChange,
}: {
  paciente: Patient;
  open: boolean;
  onOpenChange: (val: boolean) => void;
}) {
  const editarPaciente = useAppStore((s) => s.editarPaciente);
  
  const [nombre, setNombre] = useState(paciente.nombre);
  const [telefono, setTelefono] = useState(paciente.telefono);
  const [edad, setEdad] = useState(paciente.edad.toString());
  const [diagnostico, setDiagnostico] = useState(paciente.diagnostico);
  const [estado, setEstado] = useState<EstadoPaciente>(paciente.estado);

  useEffect(() => {
    if (open) {
      setNombre(paciente.nombre);
      setTelefono(paciente.telefono);
      setEdad(paciente.edad.toString());
      setDiagnostico(paciente.diagnostico);
      setEstado(paciente.estado);
    }
  }, [open, paciente]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre) return;
    editarPaciente(paciente.id, {
      nombre,
      telefono,
      edad: parseInt(edad, 10),
      diagnostico,
      estado,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-3xl p-6">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold text-[#1b3a8c]">
            Editar Paciente
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-2">
            <button
              type="button"
              onClick={() => setEstado("Activo")}
              className={cn(
                "flex-1 py-2 text-sm font-semibold rounded-lg transition-colors",
                estado === "Activo" ? "bg-white text-[#1b3a8c] shadow-sm" : "text-slate-500"
              )}
            >
              Paciente Activo
            </button>
            <button
              type="button"
              onClick={() => setEstado("Alta")}
              className={cn(
                "flex-1 py-2 text-sm font-semibold rounded-lg transition-colors",
                estado === "Alta" ? "bg-emerald-500 text-white shadow-sm" : "text-slate-500"
              )}
            >
              Dar de Alta
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nombre completo</label>
            <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} className="h-12 bg-slate-50 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:bg-white" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Teléfono</label>
              <input type="tel" value={telefono} onChange={e => setTelefono(e.target.value)} className="h-12 bg-slate-50 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:bg-white" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Edad</label>
              <input type="number" value={edad} onChange={e => setEdad(e.target.value)} className="h-12 bg-slate-50 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:bg-white" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Diagnóstico actual</label>
            <input type="text" value={diagnostico} onChange={e => setDiagnostico(e.target.value)} className="h-12 bg-slate-50 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:bg-white" />
          </div>

          <button type="submit" className="mt-2 w-full h-12 bg-[#1b3a8c] hover:bg-blue-900 text-white font-semibold rounded-xl transition-colors">
            Guardar cambios
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
