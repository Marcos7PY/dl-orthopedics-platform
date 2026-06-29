// Pestaña de documentos del paciente (imágenes y PDFs)
import { FileImage, FileText, Upload } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Document } from "@/types";
import { useState } from "react";
import { SubirDocumentoDialog } from "@/components/modals/SubirDocumentoDialog";

interface DocumentsTabProps {
  pacienteId: string;
  documentos: Document[];
}

export function DocumentsTab({ pacienteId, documentos }: DocumentsTabProps) {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      {/* Grid 3 columnas de tarjetas de documentos */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {documentos.map((doc) => (
          <Card
            key={doc.id}
            className="border border-slate-200 bg-white shadow-none hover:border-blue-200 hover:bg-blue-50/30 transition-colors cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Abrir documento ${doc.nombre}`}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") e.currentTarget.click(); }}
          >
            <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
              {doc.tipo === "imagen" ? (
                <FileImage className="size-8 text-[#1b3a8c]" aria-hidden="true" />
              ) : (
                <FileText className="size-8 text-slate-500" aria-hidden="true" />
              )}
              <p className="text-xs font-medium text-slate-900 leading-tight truncate w-full">
                {doc.nombre}
              </p>
              <p className="text-xs text-slate-400">{doc.fecha}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Botón subir documento — estilo outline azul visible */}
      <button
        onClick={() => setOpenDialog(true)}
        className="w-full flex items-center justify-center gap-2 border border-[#1b3a8c]/30 bg-blue-50 text-[#1b3a8c] hover:bg-blue-100 hover:border-[#1b3a8c]/50 active:bg-blue-200 font-semibold text-sm h-10 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c]/40 focus-visible:ring-offset-1 mt-1"
        aria-label="Subir documento al expediente"
      >
        <Upload className="size-4" aria-hidden="true" />
        Subir documento
      </button>

      <SubirDocumentoDialog
        pacienteId={pacienteId}
        open={openDialog}
        onOpenChange={setOpenDialog}
      />
    </div>
  );
}
