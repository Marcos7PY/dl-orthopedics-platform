"use client";

// Barra de navegación inferior — visible solo en móvil (md:hidden)
import { Home, Users, Calendar, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PaginaActiva } from "@/types";

const tabItems = [
  { id: "inicio" as PaginaActiva, label: "Inicio", icono: Home },
  { id: "pacientes" as PaginaActiva, label: "Pacientes", icono: Users },
  { id: "agenda" as PaginaActiva, label: "Agenda", icono: Calendar },
  { id: "ingresos" as PaginaActiva, label: "Ingresos", icono: DollarSign },
];

interface BottomTabBarProps {
  paginaActiva: PaginaActiva;
  onNavegar: (pagina: PaginaActiva) => void;
}

export function BottomTabBar({ paginaActiva, onNavegar }: BottomTabBarProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 flex items-stretch safe-bottom">
      {tabItems.map(({ id, label, icono: Icono }) => {
        const estaActivo =
          paginaActiva === id ||
          (id === "pacientes" && paginaActiva === "ficha");

        return (
          <button
            key={id}
            onClick={() => onNavegar(id)}
            className="relative flex-1 flex flex-col items-center justify-center gap-0.5 py-2.5 px-1 transition-colors"
          >
            <Icono
              className={cn(
                "size-5 transition-colors",
                estaActivo ? "text-[#1b3a8c]" : "text-slate-400"
              )}
            />
            <span
              className={cn(
                "text-[10px] font-medium transition-colors",
                estaActivo ? "text-[#1b3a8c]" : "text-slate-400"
              )}
            >
              {label}
            </span>
            {estaActivo && (
              <span className="absolute bottom-1 size-1 rounded-full bg-[#1b3a8c]" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
