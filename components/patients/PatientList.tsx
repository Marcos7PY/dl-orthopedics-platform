"use client";

// Lista de pacientes con búsqueda y filtros
import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PatientCard } from "./PatientCard";
import { useAppStore } from "@/store/useAppStore";
import type { EstadoPaciente } from "@/types";

interface PatientListProps {
  onVerFicha: (pacienteId: string) => void;
}

export function PatientList({ onVerFicha }: PatientListProps) {
  const pacientes = useAppStore((s) => s.pacientes);
  // Estado local para búsqueda y filtro de estado
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState<"Todos" | EstadoPaciente>(
    "Todos"
  );

  // Filtrado de pacientes según búsqueda y estado seleccionado
  const pacientesFiltrados = pacientes.filter((p) => {
    const coincideBusqueda =
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.diagnostico.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado =
      filtroEstado === "Todos" || p.estado === filtroEstado;
    return coincideBusqueda && coincideEstado;
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Encabezado con título y botón nuevo paciente */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Pacientes</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {pacientes.length} pacientes registrados
          </p>
        </div>
        <Button className="bg-blue-800 hover:bg-blue-900 text-white">
          <Plus data-icon="inline-start" />
          Nuevo Paciente
        </Button>
      </div>

      {/* Barra de búsqueda y filtro */}
      <div className="flex items-center gap-3">
        {/* Input de búsqueda con icono */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          <Input
            placeholder="Buscar por nombre o diagnóstico..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-9 border-slate-200 bg-white text-sm"
          />
        </div>
        {/* Selector de filtro por estado */}
        <Select
          value={filtroEstado}
          onValueChange={(v) =>
            setFiltroEstado(v as "Todos" | EstadoPaciente)
          }
        >
          <SelectTrigger className="w-36 border-slate-200 bg-white text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Todos">Todos</SelectItem>
            <SelectItem value="Activo">Activos</SelectItem>
            <SelectItem value="Alta">Alta</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabla de pacientes */}
      <div className="flex flex-col gap-2">
        {pacientesFiltrados.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-slate-500 text-sm">
              No se encontraron pacientes.
            </p>
          </div>
        ) : (
          pacientesFiltrados.map((paciente) => (
            <PatientCard
              key={paciente.id}
              paciente={paciente}
              onVerFicha={onVerFicha}
            />
          ))
        )}
      </div>
    </div>
  );
}
