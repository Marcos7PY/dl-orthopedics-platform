// Tarjeta de métrica individual del dashboard
import { Calendar, Users, DollarSign, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MetricCardData } from "@/types";

const iconMap = { Calendar, Users, DollarSign, Clock };

interface MetricCardProps {
  data: MetricCardData;
}

export function MetricCard({ data }: MetricCardProps) {
  const Icono = iconMap[data.icono as keyof typeof iconMap] ?? Calendar;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 flex flex-col gap-3 shadow-sm">
      {/* Icono con fondo coloreado */}
      <div className={cn("size-10 rounded-xl flex items-center justify-center", data.bgIcono)}>
        <Icono className={cn("size-5", data.colorIcono)} />
      </div>
      {/* Valor y etiqueta */}
      <div>
        <p className="text-2xl font-bold text-slate-900 leading-tight">{data.valor}</p>
        <p className="text-xs text-slate-500 mt-0.5">{data.etiqueta}</p>
      </div>
    </div>
  );
}
