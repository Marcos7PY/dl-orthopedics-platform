// Tarjeta individual de cita dentro de la agenda semanal
import { Badge } from "@/components/ui/badge";
import type { Appointment } from "@/types";

interface AppointmentCardProps {
  cita: Appointment;
}

export function AppointmentCard({ cita }: AppointmentCardProps) {
  return (
    <div
      className={`rounded-md p-2 flex flex-col gap-1 border text-xs transition-colors cursor-default ${
        cita.estado === "Confirmada"
          ? "bg-blue-50 border-blue-200 hover:bg-blue-100"
          : "bg-amber-50 border-amber-200 hover:bg-amber-100"
      }`}
    >
      {/* Hora de la cita en badge */}
      <Badge
        className={`text-[10px] w-fit font-mono px-1.5 py-0 leading-tight border-0 ${
          cita.estado === "Confirmada"
            ? "bg-blue-800 text-white hover:bg-blue-800"
            : "bg-amber-500 text-white hover:bg-amber-500"
        }`}
      >
        {cita.hora}
      </Badge>
      {/* Nombre del paciente */}
      <p className="font-semibold text-slate-900 leading-tight line-clamp-2">
        {cita.paciente}
      </p>
    </div>
  );
}
