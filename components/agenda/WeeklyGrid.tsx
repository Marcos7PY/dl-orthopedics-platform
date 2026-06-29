"use client";

// Grilla semanal de la agenda con citas por día
import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppointmentCard } from "./AppointmentCard";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import { EditarCitaDialog } from "@/components/modals/EditarCitaDialog";
import type { Appointment } from "@/types";

// Días de la semana con abreviatura e índice
const diasSemana = [
  { abrev: "Lun", nombre: "Lunes" },
  { abrev: "Mar", nombre: "Martes" },
  { abrev: "Mié", nombre: "Miércoles" },
  { abrev: "Jue", nombre: "Jueves" },
  { abrev: "Vie", nombre: "Viernes" },
  { abrev: "Sáb", nombre: "Sábado" },
  { abrev: "Dom", nombre: "Domingo" },
];

// Obtenemos las fechas completas de la semana
function obtenerFechasSemana(): Date[] {
  const hoy = new Date();
  // Obtenemos el lunes de la semana actual
  const diaSemana = hoy.getDay(); // 0=Dom, 1=Lun...
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((diaSemana + 6) % 7));

  return diasSemana.map((_, i) => {
    const fecha = new Date(lunes);
    fecha.setDate(lunes.getDate() + i);
    return fecha;
  });
}

// Índice del día actual (0=Lun ... 6=Dom)
function obtenerIndiceDiaActual(): number {
  const hoy = new Date().getDay(); // 0=Dom
  return (hoy + 6) % 7; // convertir a 0=Lun
}

export function WeeklyGrid() {
  const citasSemana = useAppStore((s) => s.citasSemana);
  const [citaSeleccionada, setCitaSeleccionada] = useState<Appointment | null>(null);
  
  const fechas = obtenerFechasSemana();
  const indiceDiaActual = obtenerIndiceDiaActual();

  return (
    <div className="flex flex-col gap-5">
      {/* Encabezado con título y botón nueva cita */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Agenda semanal</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Vista de la semana actual
          </p>
        </div>
        <Button className="bg-blue-800 hover:bg-blue-900 text-white">
          <Plus data-icon="inline-start" />
          Nueva Cita
        </Button>
      </div>

      {/* Grid de 7 columnas, una por día */}
      <div className="grid grid-cols-7 gap-2 overflow-x-auto">
        {diasSemana.map((dia, index) => {
          const esDiaActual = index === indiceDiaActual;
          const fechaColumna = fechas[index];
          const fechaStr = `${fechaColumna.getFullYear()}-${String(fechaColumna.getMonth() + 1).padStart(2, '0')}-${String(fechaColumna.getDate()).padStart(2, '0')}`;
          
          // Citas del día actual
          const citasDelDia = citasSemana.filter((c) => {
            if (c.fecha) {
              return c.fecha === fechaStr;
            }
            return c.dia === dia.abrev;
          });

          return (
            <div key={dia.abrev} className="flex flex-col gap-2 min-w-0">
              {/* Cabecera del día */}
              <div
                className={`flex flex-col items-center py-2 px-1 rounded-lg ${
                  esDiaActual ? "bg-blue-800 text-white" : "bg-white border border-slate-200 text-slate-700"
                }`}
              >
                <span className={`text-xs font-medium uppercase tracking-wide ${esDiaActual ? "text-blue-100" : "text-slate-400"}`}>
                  {dia.abrev}
                </span>
                <span className={`text-lg font-bold ${esDiaActual ? "text-white" : "text-slate-900"}`}>
                  {fechas[index].getDate()}
                </span>
              </div>

              {/* Citas del día apiladas */}
              <div className="flex flex-col gap-1.5">
                {citasDelDia.length === 0 ? (
                  <div className="h-16 rounded-md border border-dashed border-slate-200 flex items-center justify-center">
                    <span className="text-[10px] text-slate-300">Sin citas</span>
                  </div>
                ) : (
                  citasDelDia.map((cita) => (
                    <div key={cita.id} onClick={() => setCitaSeleccionada(cita)} className="cursor-pointer">
                      <AppointmentCard cita={cita} />
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Leyenda de estados */}
      <div className="flex items-center gap-4 pt-1">
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-blue-800" />
          <span className="text-xs text-slate-500">Confirmada</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2.5 rounded-full bg-amber-500" />
          <span className="text-xs text-slate-500">Pendiente</span>
        </div>
      </div>

      <EditarCitaDialog
        cita={citaSeleccionada}
        open={!!citaSeleccionada}
        onOpenChange={(val) => !val && setCitaSeleccionada(null)}
      />
    </div>
  );
}
