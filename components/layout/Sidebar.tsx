"use client";

// Sidebar fijo para desktop — oculto en móvil (hidden md:flex)
import { Home, Users, Calendar, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PaginaActiva } from "@/types";

const navItems = [
  { id: "inicio" as PaginaActiva, label: "Inicio", icono: Home },
  { id: "pacientes" as PaginaActiva, label: "Pacientes", icono: Users },
  { id: "agenda" as PaginaActiva, label: "Agenda", icono: Calendar },
  { id: "ingresos" as PaginaActiva, label: "Ingresos", icono: DollarSign },
];

interface SidebarProps {
  paginaActiva: PaginaActiva;
  onNavegar: (pagina: PaginaActiva) => void;
}

export function Sidebar({ paginaActiva, onNavegar }: SidebarProps) {
  return (
    <aside className="hidden md:flex w-56 shrink-0 h-screen flex-col bg-[#1b3a8c] sticky top-0">
      {/* Logo */}
      <div className="px-5 py-6">
        <div className="flex items-baseline gap-1.5">
          <span className="text-white text-xl font-black tracking-tight">DL</span>
          <span className="text-white/80 text-sm font-medium">Orthopedics</span>
        </div>
        <p className="text-white/40 text-xs mt-0.5 leading-tight">
          Traumatología y Fisioterapia
        </p>
      </div>

      {/* Divisor */}
      <div className="mx-5 h-px bg-white/10" />

      {/* Navegación */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-0.5">
        {navItems.map(({ id, label, icono: Icono }) => {
          const estaActivo =
            paginaActiva === id ||
            (id === "pacientes" && paginaActiva === "ficha");

          return (
            <button
              key={id}
              onClick={() => onNavegar(id)}
              className={cn(
                "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left",
                estaActivo
                  ? "bg-white/15 text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white/90"
              )}
            >
              <Icono className="size-4 shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Perfil del doctor */}
      <div className="mx-5 h-px bg-white/10" />
      <div className="px-5 py-4 flex items-center gap-3">
        <div className="size-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
          DL
        </div>
        <div className="min-w-0">
          <p className="text-white text-xs font-semibold truncate">Dr. López</p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="size-1.5 rounded-full bg-emerald-400 inline-block" />
            <span className="text-emerald-400 text-[10px]">En línea</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
