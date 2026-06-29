"use client";

// Pantalla Agenda — banner navy, selector de día semanal, lista de citas con tipo y borde de color
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { NuevaCitaDialog } from "@/components/modals/NuevaCitaDialog";
import { EditarCitaDialog } from "@/components/modals/EditarCitaDialog";
import { useAppStore } from "@/store/useAppStore";
import type { TipoCita, Appointment } from "@/types";

// ─── Generar semana actual ───────────────────────────────────────────────────
const ABREVIATURAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

function obtenerFechasSemana(): Date[] {
  const hoy = new Date();
  const diaSemana = hoy.getDay();
  const lunes = new Date(hoy);
  lunes.setDate(hoy.getDate() - ((diaSemana + 6) % 7));

  return Array.from({ length: 7 }).map((_, i) => {
    const fecha = new Date(lunes);
    fecha.setDate(lunes.getDate() + i);
    return fecha;
  });
}

const tipoBorde: Record<TipoCita, string> = {
  Control: "border-l-[#1b3a8c]",
  Evaluación: "border-l-[#1b3a8c]",
  Fisioterapia: "border-l-emerald-500",
  Procedimiento: "border-l-amber-500",
};

const tipoBadge: Record<TipoCita, string> = {
  Control: "bg-blue-50 text-[#1b3a8c]",
  Evaluación: "bg-blue-50 text-[#1b3a8c]",
  Fisioterapia: "bg-emerald-50 text-emerald-700",
  Procedimiento: "bg-amber-50 text-amber-700",
};

export function AgendaScreen() {
  const citasSemana = useAppStore((s) => s.citasSemana);
  const fechas = obtenerFechasSemana();
  
  const diasSemana = fechas.map((fecha, i) => {
    const fechaStr = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`;
    return {
      abrev: ABREVIATURAS[i],
      numero: fecha.getDate(),
      fechaStr,
      mesNombre: fecha.toLocaleDateString("es-PE", { month: "long" }),
      año: fecha.getFullYear(),
    };
  });

  const [diaSeleccionado, setDiaSeleccionado] = useState(diasSemana[0].abrev);
  const [modalNuevaCita, setModalNuevaCita] = useState(false);
  const [citaSeleccionada, setCitaSeleccionada] = useState<Appointment | null>(null);

  const diaInfo = diasSemana.find((d) => d.abrev === diaSeleccionado) || diasSemana[0];
  
  const citasDia = citasSemana.filter((c) => {
    if (c.fecha) {
      return c.fecha === diaInfo.fechaStr;
    }
    return c.dia === diaInfo.abrev;
  });

  const countFisio = citasDia.filter((c) => c.tipoCita === "Fisioterapia").length;
  const countProc = citasDia.filter((c) => c.tipoCita === "Procedimiento").length;
  const countEval = citasDia.filter((c) => c.tipoCita === "Evaluación").length;

  const diasConCitas = new Set(citasSemana.map((c) => {
    if (c.fecha) {
      const match = diasSemana.find(d => d.fechaStr === c.fecha);
      return match ? match.abrev : null;
    }
    return c.dia;
  }).filter(Boolean));

  return (
    <>
      <div className="min-h-full flex flex-col">

        {/* ── Banner navy ──────────────────────────────────────────────── */}
        <div className="bg-[#1b3a8c] px-4 pt-10 pb-5 md:pt-7">
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-white text-2xl font-bold">Agenda</h1>
            <button
              onClick={() => setModalNuevaCita(true)}
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Crear nueva cita"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Nueva cita
            </button>
          </div>

          {/* Mes + navegación */}
          <div className="flex items-center justify-between mb-3" role="group" aria-label="Navegación de semana">
            <button
              className="text-white/60 hover:text-white transition-colors p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Semana anterior"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <span className="text-white/80 text-sm font-medium capitalize">{`${diasSemana[0].mesNombre} ${diasSemana[0].año}`}</span>
            <button
              className="text-white/60 hover:text-white transition-colors p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Semana siguiente"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Selector de días */}
          <div className="flex gap-1" role="group" aria-label="Seleccionar día de la semana">
            {diasSemana.map(({ abrev, numero }) => {
              const seleccionado = diaSeleccionado === abrev;
              const tieneCitas = diasConCitas.has(abrev);
              return (
                <button
                  key={abrev}
                  onClick={() => setDiaSeleccionado(abrev)}
                  aria-pressed={seleccionado}
                  aria-label={`${abrev} ${numero} de junio${tieneCitas ? ", tiene citas" : ""}`}
                  className={cn(
                    "flex-1 flex flex-col items-center py-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                    seleccionado ? "bg-white" : "hover:bg-white/10"
                  )}
                >
                  <span className={cn("text-[10px] font-medium", seleccionado ? "text-[#1b3a8c]" : "text-white/60")}>
                    {abrev}
                  </span>
                  <span className={cn("text-sm font-bold mt-0.5", seleccionado ? "text-[#1b3a8c]" : "text-white")}>
                    {numero}
                  </span>
                  {tieneCitas && (
                    <span
                      className={cn("size-1 rounded-full mt-0.5", seleccionado ? "bg-emerald-500" : "bg-white/40")}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Contenido principal ──────────────────────────────────────────── */}
        <div className="flex-1 px-4 py-4 md:px-6 md:py-5 flex flex-col gap-4">

          {/* Resumen del día */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {citasDia.length} {citasDia.length === 1 ? "cita programada" : "citas programadas"}
              </p>
              <p className="text-xs text-slate-500">
                {diaInfo?.abrev} {diaInfo?.numero} de {diaInfo?.mesNombre}
              </p>
            </div>
            <span className="text-sm font-semibold text-slate-900">
              S/ {citasDia.length * 120}
            </span>
          </div>

          {/* Lista de citas */}
          {citasDia.length === 0 ? (
            <div className="flex-1 flex items-center justify-center py-16">
              <p className="text-slate-400 text-sm">Sin citas para este día</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2" role="list" aria-label="Citas del día">
              {citasDia.map((cita) => (
                <article
                  key={cita.id}
                  onClick={() => setCitaSeleccionada(cita)}
                  className={cn(
                    "bg-white rounded-xl border border-slate-100 shadow-sm flex overflow-hidden border-l-4 cursor-pointer hover:border-r hover:border-r-slate-200 transition-all",
                    tipoBorde[cita.tipoCita],
                    cita.estado === "Completada" ? "opacity-60" : ""
                  )}
                  role="listitem"
                >
                  <div className="flex items-center justify-center w-16 shrink-0 py-4 border-r border-slate-100">
                    <span className="text-xs font-bold text-slate-700">{cita.hora}</span>
                  </div>
                  <div className="flex-1 px-3 py-3 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={cn("text-sm font-semibold truncate", cita.estado === "Completada" ? "text-slate-500 line-through" : "text-slate-900")}>
                        {cita.paciente}
                      </p>
                      {cita.estado === "Completada" && <CheckCircle2 className="size-4 text-emerald-500" />}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{cita.descripcionCita}</p>
                    <span className={cn("inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1.5", tipoBadge[cita.tipoCita])}>
                      {cita.tipoCita}
                    </span>
                  </div>
                  <div
                    className="flex items-center pr-3"
                    aria-label={`Editar cita de ${cita.paciente}`}
                  >
                    <ChevronRight className="size-4 text-slate-400" aria-hidden="true" />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* ── Barra de estadísticas ────────────────────────────────────────── */}
        <div className="px-4 pb-4 md:px-6 md:pb-6">
          <div className="grid grid-cols-3 gap-2" role="list" aria-label="Resumen de tipos de cita">
            {[
              { label: "Evaluaciones", count: countEval, color: "text-[#1b3a8c]" },
              { label: "Fisioterapia", count: countFisio, color: "text-emerald-600" },
              { label: "Procedimientos", count: countProc, color: "text-amber-600" },
            ].map(({ label, count, color }) => (
              <div key={label} className="bg-white rounded-xl border border-slate-100 shadow-sm py-3 px-2 text-center" role="listitem">
                <p className={cn("text-xl font-bold", color)}>{count}</p>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modal nueva cita */}
      <NuevaCitaDialog open={modalNuevaCita} onOpenChange={setModalNuevaCita} />
      
      {/* Modal editar estado de cita */}
      <EditarCitaDialog
        cita={citaSeleccionada}
        open={!!citaSeleccionada}
        onOpenChange={(val) => !val && setCitaSeleccionada(null)}
      />
    </>
  );
}
