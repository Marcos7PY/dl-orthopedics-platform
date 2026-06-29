"use client";

// Pantalla de inicio del dashboard — banner navy en móvil + métricas + citas + pacientes recientes
import { useState } from "react";
import { Clock, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { NuevaCitaDialog } from "@/components/modals/NuevaCitaDialog";
import { metricas } from "@/data/mock";
import { useAppStore } from "@/store/useAppStore";
import type { PaginaActiva } from "@/types";

interface DashboardScreenProps {
  onVerFicha: (pacienteId: string) => void;
  onNavegar: (pagina: PaginaActiva) => void;
}

// Colores de borde izquierdo según tipo de cita
const borderColor: Record<string, string> = {
  Control: "bg-[#1b3a8c]",
  Evaluación: "bg-[#1b3a8c]",
  Fisioterapia: "bg-emerald-500",
  Procedimiento: "bg-amber-500",
};

export function DashboardScreen({ onVerFicha, onNavegar }: DashboardScreenProps) {
  const citasHoy = useAppStore((s) => s.citasHoy);
  const pacientes = useAppStore((s) => s.pacientes);
  const [modalNuevaCita, setModalNuevaCita] = useState(false);

  const ultimosPacientes = pacientes.filter((p) => p.estado === "Activo").slice(0, 4);

  return (
    <>
    <div className="min-h-full flex flex-col">

      {/* ── Banner navy (solo móvil) ──────────────────────────────────── */}
      <div className="bg-[#1b3a8c] px-4 pt-10 pb-6 md:hidden">
        <div className="flex items-start justify-between mb-4">
          {/* Logo */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-white text-lg font-black tracking-tight">DL</span>
            <span className="text-white/80 text-sm font-medium">Orthopedics</span>
          </div>
          {/* Avatar del doctor con badge En línea */}
          <div className="flex flex-col items-end gap-1">
            <div className="size-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-bold">
              DL
            </div>
            <div className="flex items-center gap-1">
              <span className="size-1.5 rounded-full bg-emerald-400 inline-block" />
              <span className="text-emerald-400 text-[10px] font-medium">En línea</span>
            </div>
          </div>
        </div>
        {/* Saludo */}
        <p className="text-white/70 text-sm">Buenos días,</p>
        <h1 className="text-white text-2xl font-bold leading-tight">Dr. López</h1>
      </div>

      {/* ── Encabezado desktop ───────────────────────────────────────── */}
      <div className="hidden md:block px-6 pt-7 pb-2">
        <h2 className="text-2xl font-bold text-slate-900">Buenos días, Dr. López</h2>
        <p className="text-sm text-slate-500 mt-1">Resumen del día — 28 de junio de 2025</p>
      </div>

      {/* ── Contenido principal ──────────────────────────────────────── */}
      <div className="flex-1 px-4 py-4 md:px-6 md:py-5 flex flex-col gap-5">

        {/* Grid de métricas: 2×2 móvil / 4-col desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {metricas.map((m) => (
            <MetricCard key={m.id} data={m} />
          ))}
        </div>

        {/* Citas del día */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Citas del día</h3>
            <button
              onClick={() => onNavegar("agenda")}
              className="text-xs text-[#1b3a8c] font-medium hover:underline"
            >
              Ver todas
            </button>
          </div>

          <div className="divide-y divide-slate-50">
            {citasHoy.map((cita) => (
              <div
                key={cita.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
              >
                {/* Franja de color por tipo */}
                <div className={`w-0.5 self-stretch rounded-full shrink-0 ${borderColor[cita.tipoCita]}`} />

                {/* Hora */}
                <div className="flex items-center gap-1.5 shrink-0 w-14">
                  <Clock className="size-3.5 text-[#1b3a8c] shrink-0" />
                  <span className="text-xs font-semibold text-[#1b3a8c]">{cita.hora}</span>
                </div>

                {/* Nombre + descripción */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{cita.paciente}</p>
                  <p className="text-xs text-slate-500 truncate">{cita.descripcionCita}</p>
                </div>

                {/* Botón Ver */}
                <button
                  onClick={() => onVerFicha(cita.pacienteId)}
                  className="shrink-0 bg-[#1b3a8c] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#162f73] active:bg-[#11246b] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c] focus-visible:ring-offset-1"
                  aria-label={`Ver ficha de ${cita.paciente}`}
                >
                  Ver
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Últimos pacientes */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900">Últimos pacientes</h3>
            <button
              onClick={() => onNavegar("pacientes")}
              className="text-xs text-[#1b3a8c] font-medium hover:underline"
            >
              Ver todos
            </button>
          </div>

          <div className="divide-y divide-slate-50">
            {ultimosPacientes.map((p) => (
              <button
                key={p.id}
                onClick={() => onVerFicha(p.id)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left"
              >
                <Avatar className="size-9 shrink-0">
                  <AvatarFallback className={`${p.colorAvatar} text-white text-xs font-bold`}>
                    {p.iniciales}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{p.nombre}</p>
                  <p className="text-xs text-slate-500 truncate">{p.diagnostico}</p>
                </div>
                <ChevronRight className="size-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>

    {/* Modal nueva cita */}
    <NuevaCitaDialog open={modalNuevaCita} onOpenChange={setModalNuevaCita} />
    </>
  );
}
