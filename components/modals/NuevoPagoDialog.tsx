import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppStore } from "@/store/useAppStore";
import { DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

export function NuevoPagoDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (val: boolean) => void;
}) {
  const registrarPago = useAppStore((s) => s.registrarPago);
  const [paciente, setPaciente] = useState("");
  const [concepto, setConcepto] = useState("");
  const [monto, setMonto] = useState("");
  const [cobrado, setCobrado] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paciente || !monto) return;
    registrarPago({
      paciente,
      concepto,
      monto: parseFloat(monto),
      cobrado,
    });
    setPaciente("");
    setConcepto("");
    setMonto("");
    setCobrado(true);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl p-6">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold text-[#1b3a8c]">
            Registrar Pago
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Paciente
            </label>
            <input
              type="text"
              value={paciente}
              onChange={(e) => setPaciente(e.target.value)}
              placeholder="Nombre del paciente"
              className="h-12 bg-slate-50 border-transparent rounded-xl px-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Concepto (Servicio / Método)
            </label>
            <input
              type="text"
              value={concepto}
              onChange={(e) => setConcepto(e.target.value)}
              placeholder="Ej. Consulta - Transferencia"
              className="h-12 bg-slate-50 border-transparent rounded-xl px-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Monto (S/)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="size-4 text-slate-400" />
              </div>
              <input
                type="number"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                placeholder="0.00"
                className="h-12 w-full bg-slate-50 border-transparent rounded-xl pl-10 pr-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
                required
              />
            </div>
          </div>

          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-2">
            <button
              type="button"
              onClick={() => setCobrado(true)}
              className={cn(
                "flex-1 py-2 text-sm font-semibold rounded-lg transition-colors",
                cobrado ? "bg-white text-emerald-600 shadow-sm" : "text-slate-500"
              )}
            >
              Cobrado
            </button>
            <button
              type="button"
              onClick={() => setCobrado(false)}
              className={cn(
                "flex-1 py-2 text-sm font-semibold rounded-lg transition-colors",
                !cobrado ? "bg-white text-amber-600 shadow-sm" : "text-slate-500"
              )}
            >
              Pendiente
            </button>
          </div>

          <button
            type="submit"
            className="mt-2 w-full h-12 bg-[#1b3a8c] hover:bg-blue-900 text-white font-semibold rounded-xl transition-colors"
          >
            Registrar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
