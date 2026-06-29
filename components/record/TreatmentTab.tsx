// Pestaña de tratamientos y medicamentos activos
import { Pill } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { Treatment } from "@/types";
import { useState } from "react";
import { Plus } from "lucide-react";
import { NuevoTratamientoDialog } from "@/components/modals/NuevoTratamientoDialog";

interface TreatmentTabProps {
  pacienteId: string;
  tratamientos: Treatment[];
}

export function TreatmentTab({ pacienteId, tratamientos }: TreatmentTabProps) {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center px-1 mb-2">
        <h3 className="text-sm font-semibold text-slate-700">Tratamientos Activos</h3>
        <button
          onClick={() => setOpenDialog(true)}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#1b3a8c] bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-full transition-colors"
        >
          <Plus className="size-3.5" />
          Recetar
        </button>
      </div>

      {tratamientos.length === 0 ? (
        <p className="text-sm text-slate-500 py-6 text-center">
          Sin tratamientos registrados.
        </p>
      ) : (
        tratamientos.map((t) => (
        <Card
          key={t.id}
          className="border border-slate-200 bg-white shadow-none"
        >
          <CardContent className="p-4 flex flex-col gap-3">
            {/* Encabezado: icono + nombre del medicamento + dosis */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="bg-blue-50 rounded-md p-1.5">
                  <Pill className="size-4 text-blue-800" />
                </div>
                <span className="text-sm font-bold text-slate-900">
                  {t.medicamento}
                </span>
              </div>
              {/* Dosis en badge slate */}
              <Badge
                variant="secondary"
                className="bg-slate-100 text-slate-700 text-xs shrink-0"
              >
                {t.dosis}
              </Badge>
            </div>

            {/* Duración del tratamiento */}
            <p className="text-xs text-slate-500">
              Duración: {t.duracion}
            </p>

            {/* Barra de progreso del tratamiento */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Avance</span>
                <span className="text-xs font-semibold text-blue-800">
                  {t.progreso}%
                </span>
              </div>
              <Progress
                value={t.progreso}
                className="h-2 bg-slate-100 [&>div]:bg-blue-800"
              />
            </div>
          </CardContent>
        </Card>
        ))
      )}

      <NuevoTratamientoDialog
        pacienteId={pacienteId}
        open={openDialog}
        onOpenChange={setOpenDialog}
      />
    </div>
  );
}
