"use client";

// Tabla de citas del día para el dashboard
import { ChevronRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import type { EstadoCita } from "@/types";

// Colores del badge según el estado de la cita
function BadgeEstado({ estado }: { estado: EstadoCita }) {
  if (estado === "Confirmada") {
    return (
      <Badge className="bg-emerald-100 text-emerald-800 border-0 hover:bg-emerald-100">
        Confirmada
      </Badge>
    );
  }
  if (estado === "Pendiente") {
    return (
      <Badge className="bg-amber-100 text-amber-800 border-0 hover:bg-amber-100">
        Pendiente
      </Badge>
    );
  }
  return <Badge variant="secondary">{estado}</Badge>;
}

interface AppointmentTableProps {
  onVerFicha: (pacienteId: string) => void;
}

export function AppointmentTable({ onVerFicha }: AppointmentTableProps) {
  const citasHoy = useAppStore((s) => s.citasHoy);
  return (
    <Card className="border border-slate-200 shadow-none bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Citas de hoy
        </CardTitle>
        <p className="text-sm text-slate-500">
          {citasHoy.length} citas programadas para el día
        </p>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-200 hover:bg-transparent">
              <TableHead className="text-xs font-semibold text-slate-500 uppercase pl-6">
                Hora
              </TableHead>
              <TableHead className="text-xs font-semibold text-slate-500 uppercase">
                Paciente
              </TableHead>
              <TableHead className="text-xs font-semibold text-slate-500 uppercase">
                Diagnóstico
              </TableHead>
              <TableHead className="text-xs font-semibold text-slate-500 uppercase">
                Estado
              </TableHead>
              <TableHead className="text-xs font-semibold text-slate-500 uppercase pr-6">
                Acción
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {citasHoy.map((cita) => (
              <TableRow
                key={cita.id}
                className="border-slate-100 hover:bg-slate-50 transition-colors"
              >
                {/* Hora en badge azul */}
                <TableCell className="pl-6">
                  <Badge
                    variant="secondary"
                    className="font-mono text-xs bg-slate-100 text-slate-700"
                  >
                    {cita.hora}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium text-slate-900 text-sm">
                  {cita.paciente}
                </TableCell>
                <TableCell className="text-slate-600 text-sm">
                  {cita.descripcionCita}
                </TableCell>
                <TableCell>
                  <BadgeEstado estado={cita.estado} />
                </TableCell>
                <TableCell className="pr-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onVerFicha(cita.pacienteId)}
                    className="text-blue-800 border-blue-200 hover:bg-blue-50 hover:border-blue-300 text-xs h-7"
                  >
                    Ver ficha
                    <ChevronRight data-icon="inline-end" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
