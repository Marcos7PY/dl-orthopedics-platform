"use client";

// Pantalla Pacientes — banner navy, búsqueda, filtros underline, filas rediseñadas
import { useState } from "react";
import { Search, Plus, ChevronRight, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PatientSheet } from "@/components/patients/PatientSheet";
import { NuevoPacienteDialog } from "@/components/modals/NuevoPacienteDialog";
import { useAppStore } from "@/store/useAppStore";
import type { EstadoPaciente, Patient } from "@/types";

interface PatientsScreenProps {
  pacienteIdInicial?: string | null;
  onClearFicha: () => void;
}

type Filtro = "Todos" | EstadoPaciente;

export function PatientsScreen({ pacienteIdInicial, onClearFicha }: PatientsScreenProps) {
  const pacientes = useAppStore((s) => s.pacientes);
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("Todos");
  const [pacienteSeleccionado, setPacienteSeleccionado] = useState<Patient | null>(
    pacienteIdInicial ? (pacientes.find((p) => p.id === pacienteIdInicial) ?? null) : null
  );
  const [modalNuevoPaciente, setModalNuevoPaciente] = useState(false);

  function verFicha(id: string) {
    const p = pacientes.find((x) => x.id === id);
    if (p) setPacienteSeleccionado(p);
  }

  function volver() {
    setPacienteSeleccionado(null);
    onClearFicha();
  }

  // ── Vista de ficha de paciente ───────────────────────────────────────────
  if (pacienteSeleccionado) {
    return (
      <>
        {/* Banner navy móvil con botón volver */}
        <div className="bg-[#1b3a8c] px-4 pt-10 pb-5 md:hidden">
          <button
            onClick={volver}
            className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label="Volver a la lista de pacientes"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver a Pacientes
          </button>
        </div>

        {/* Botón volver desktop */}
        <div className="hidden md:block px-6 pt-6 pb-0">
          <button
            onClick={volver}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c]/40"
            aria-label="Volver a la lista de pacientes"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver a Pacientes
          </button>
        </div>

        <div className="px-4 py-4 md:px-6 md:py-2">
          <PatientSheet paciente={pacienteSeleccionado} onVolver={volver} />
        </div>
      </>
    );
  }

  // ── Vista de lista de pacientes ───────────────────────────────────────────
  const pacientesFiltrados = pacientes.filter((p) => {
    const ok =
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.diagnostico.toLowerCase().includes(busqueda.toLowerCase());
    return ok && (filtro === "Todos" || p.estado === filtro);
  });

  const tabs: { label: string; value: Filtro }[] = [
    { label: "Todos", value: "Todos" },
    { label: "Activos", value: "Activo" },
    { label: "Alta", value: "Alta" },
  ];

  return (
    <>
      <div className="min-h-full flex flex-col">

        {/* ── Banner navy (móvil) ─────────────────────────────────────────── */}
        <div className="bg-[#1b3a8c] px-4 pt-10 pb-5 md:hidden">
          <div className="flex items-center justify-between">
            <h1 className="text-white text-2xl font-bold">Pacientes</h1>
            <button
              onClick={() => setModalNuevoPaciente(true)}
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white text-xs font-semibold px-3.5 py-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Registrar nuevo paciente"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Nuevo
            </button>
          </div>
        </div>

        {/* ── Encabezado desktop ──────────────────────────────────────────── */}
        <div className="hidden md:flex items-center justify-between px-6 pt-7 pb-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Pacientes</h2>
            <p className="text-sm text-slate-500 mt-1">{pacientes.length} pacientes registrados</p>
          </div>
          <button
            onClick={() => setModalNuevoPaciente(true)}
            className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/40"
            aria-label="Registrar nuevo paciente"
          >
            <Plus className="size-4" aria-hidden="true" />
            Nuevo Paciente
          </button>
        </div>

        {/* ── Contenido ────────────────────────────────────────────────────── */}
        <div className="flex-1 px-4 py-4 md:px-6 md:py-5 flex flex-col gap-4">

          {/* Barra de búsqueda */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              placeholder="Buscar paciente…"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1b3a8c]/20 focus:border-[#1b3a8c]"
              aria-label="Buscar paciente por nombre o diagnóstico"
            />
          </div>

          {/* Tabs filtro underline */}
          <div
            className="flex border-b border-slate-200"
            role="tablist"
            aria-label="Filtrar pacientes por estado"
          >
            {tabs.map((t) => (
              <button
                key={t.value}
                role="tab"
                aria-selected={filtro === t.value}
                onClick={() => setFiltro(t.value)}
                className={cn(
                  "px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c]/30",
                  filtro === t.value
                    ? "border-[#1b3a8c] text-[#1b3a8c]"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Lista */}
          {pacientesFiltrados.length === 0 ? (
            <div className="flex-1 flex items-center justify-center py-16">
              <p className="text-slate-400 text-sm">No se encontraron pacientes</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2" role="list" aria-label="Lista de pacientes">
              {pacientesFiltrados.map((p) => (
                <button
                  key={p.id}
                  onClick={() => verFicha(p.id)}
                  role="listitem"
                  className="w-full bg-white rounded-xl border border-slate-100 shadow-sm px-4 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c]/30"
                  aria-label={`Ver ficha de ${p.nombre}, ${p.diagnostico}, estado: ${p.estado}`}
                >
                  <Avatar className="size-11 shrink-0">
                    <AvatarFallback className={`${p.colorAvatar} text-white text-sm font-bold`}>
                      {p.iniciales}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-slate-900">{p.nombre}</span>
                      <span
                        className={cn(
                          "hidden md:inline-flex text-[10px] font-semibold px-2 py-0.5 rounded-full",
                          p.estado === "Activo"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        )}
                        aria-hidden="true"
                      >
                        {p.estado}
                      </span>
                    </div>
                    <Badge className="mt-1 text-[10px] h-5 bg-blue-50 text-[#1b3a8c] border-0 hover:bg-blue-50 font-medium">
                      {p.diagnostico}
                    </Badge>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Última visita: {p.ultimaVisitaRelativa}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "md:hidden text-[10px] font-semibold px-2 py-0.5 rounded-full",
                        p.estado === "Activo"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      )}
                    >
                      {p.estado}
                    </span>
                    <ChevronRight className="size-4 text-slate-400" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal nuevo paciente */}
      <NuevoPacienteDialog open={modalNuevoPaciente} onOpenChange={setModalNuevoPaciente} />
    </>
  );
}
