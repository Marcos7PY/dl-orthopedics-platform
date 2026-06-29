"use client";

// Fila individual de un paciente en la lista
import { ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Patient } from "@/types";

interface PatientCardProps {
  paciente: Patient;
  onVerFicha: (id: string) => void;
}

export function PatientCard({ paciente, onVerFicha }: PatientCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
      {/* Avatar e información del paciente */}
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <Avatar className="size-9 shrink-0">
          <AvatarFallback className="bg-blue-100 text-blue-800 text-xs font-semibold">
            {paciente.iniciales}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 truncate">
            {paciente.nombre}
          </p>
          <p className="text-xs text-slate-500 truncate">
            {paciente.edad} años · Última visita: {paciente.ultimaVisita}
          </p>
        </div>
      </div>

      {/* Diagnóstico en badge */}
      <Badge className="bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-50 shrink-0 hidden md:flex">
        {paciente.diagnostico}
      </Badge>

      {/* Estado del paciente */}
      <Badge
        className={
          paciente.estado === "Activo"
            ? "bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-50 shrink-0"
            : "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-100 shrink-0"
        }
      >
        {paciente.estado}
      </Badge>

      {/* Botones de acción */}
      <div className="flex items-center gap-2 shrink-0">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onVerFicha(paciente.id)}
          className="text-blue-800 border-blue-200 hover:bg-blue-50 hover:border-blue-300 text-xs h-7"
        >
          Ver ficha
          <ChevronRight data-icon="inline-end" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-600 hover:text-slate-900 text-xs h-7"
        >
          Editar
        </Button>
      </div>
    </div>
  );
}
