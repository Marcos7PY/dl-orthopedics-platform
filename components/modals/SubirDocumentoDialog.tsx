import { useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAppStore } from "@/store/useAppStore";
import { FileImage, FileText, UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export function SubirDocumentoDialog({
  pacienteId,
  open,
  onOpenChange,
}: {
  pacienteId: string;
  open: boolean;
  onOpenChange: (val: boolean) => void;
}) {
  const subirDocumento = useAppStore((s) => s.subirDocumento);
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState<"imagen" | "pdf">("imagen");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre) return;
    subirDocumento(pacienteId, { nombre, tipo });
    setNombre("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl p-6">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-xl font-bold text-[#1b3a8c]">
            Subir Documento
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Falso dropzone */}
          <div 
            className="h-32 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud className="size-8 text-slate-400" />
            <span className="text-sm font-medium text-slate-500">Haz clic para buscar archivo</span>
            <input type="file" className="hidden" ref={fileInputRef} onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                setNombre(file.name);
                setTipo(file.type.includes("pdf") ? "pdf" : "imagen");
              }
            }} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Nombre del documento
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. Radiografía Frontal"
              className="h-12 bg-slate-50 border-transparent rounded-xl px-4 text-sm focus:bg-white focus:border-[#1b3a8c] focus:ring-2 focus:ring-[#1b3a8c]/20 outline-none transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTipo("imagen")}
              className={cn(
                "flex items-center justify-center gap-2 h-12 rounded-xl text-sm font-semibold border-2 transition-all",
                tipo === "imagen" ? "border-[#1b3a8c] text-[#1b3a8c] bg-blue-50" : "border-slate-100 text-slate-500 bg-white"
              )}
            >
              <FileImage className="size-4" />
              Imagen
            </button>
            <button
              type="button"
              onClick={() => setTipo("pdf")}
              className={cn(
                "flex items-center justify-center gap-2 h-12 rounded-xl text-sm font-semibold border-2 transition-all",
                tipo === "pdf" ? "border-slate-700 text-slate-800 bg-slate-100" : "border-slate-100 text-slate-500 bg-white"
              )}
            >
              <FileText className="size-4" />
              PDF
            </button>
          </div>

          <button
            type="submit"
            className="mt-2 w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl transition-colors"
          >
            Guardar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
