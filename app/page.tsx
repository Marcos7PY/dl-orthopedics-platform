"use client";

// Punto de entrada principal — DL ORTHOPEDICS
// Gestiona navegación global entre las 4 pantallas + ficha de paciente
import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomTabBar } from "@/components/layout/BottomTabBar";
import { DashboardScreen } from "@/components/screens/DashboardScreen";
import { PatientsScreen } from "@/components/screens/PatientsScreen";
import { AgendaScreen } from "@/components/screens/AgendaScreen";
import { IngresosScreen } from "@/components/screens/IngresosScreen";
import type { PaginaActiva } from "@/types";

export default function HomePage() {
  const [paginaActiva, setPaginaActiva] = useState<PaginaActiva>("inicio");
  // Cuando se navega desde dashboard/agenda a la ficha de un paciente
  const [fichaDesdeId, setFichaDesdeId] = useState<string | null>(null);

  function abrirFicha(pacienteId: string) {
    setFichaDesdeId(pacienteId);
    setPaginaActiva("pacientes");
  }

  function navegar(pagina: PaginaActiva) {
    // Al ir a pacientes desde sidebar/bottombar, limpiar ficha previa
    if (pagina !== "pacientes") setFichaDesdeId(null);
    setPaginaActiva(pagina);
  }

  return (
    <div className="flex h-[100dvh] bg-slate-50 overflow-hidden">

      {/* ── Sidebar fijo — solo desktop ─────────────────────────────────── */}
      <Sidebar paginaActiva={paginaActiva} onNavegar={navegar} />

      {/* ── Área de contenido principal ─────────────────────────────────── */}
      {/* pb-16 en móvil para dejar espacio al BottomTabBar */}
      <main className="flex-1 min-w-0 overflow-y-auto pb-16 md:pb-0">

        {/* Dashboard */}
        {paginaActiva === "inicio" && (
          <DashboardScreen onVerFicha={abrirFicha} onNavegar={navegar} />
        )}

        {/* Pacientes (incluye ficha interna) */}
        {paginaActiva === "pacientes" && (
          <PatientsScreen
            pacienteIdInicial={fichaDesdeId}
            onClearFicha={() => setFichaDesdeId(null)}
          />
        )}

        {/* Agenda */}
        {paginaActiva === "agenda" && <AgendaScreen />}

        {/* Ingresos */}
        {paginaActiva === "ingresos" && <IngresosScreen />}

      </main>

      {/* ── Bottom tab bar — solo móvil ──────────────────────────────────── */}
      <BottomTabBar paginaActiva={paginaActiva} onNavegar={navegar} />

    </div>
  );
}
