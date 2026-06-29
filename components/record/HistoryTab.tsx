// Pestaña de historial clínico con consultas previas en Accordion
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { ConsultaHistorial } from "@/types";

interface HistoryTabProps {
  historial: ConsultaHistorial[];
}

export function HistoryTab({ historial }: HistoryTabProps) {
  if (historial.length === 0) {
    return (
      <p className="text-sm text-slate-500 py-6 text-center">
        Sin consultas registradas.
      </p>
    );
  }

  return (
    <Accordion multiple className="flex flex-col gap-2">
      {historial.map((consulta, index) => (
        <AccordionItem
          key={consulta.id}
          value={consulta.id}
          className="border border-slate-200 rounded-lg bg-white px-4 data-[state=open]:border-blue-200"
        >
          {/* Encabezado del acordeón: fecha + diagnóstico */}
          <AccordionTrigger className="py-3.5 hover:no-underline">
            <div className="flex items-center gap-3 text-left">
              <span className="text-xs text-slate-400 font-medium shrink-0 w-24">
                {consulta.fecha}
              </span>
              <Badge className="bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-50 font-medium text-xs">
                {consulta.diagnostico}
              </Badge>
            </div>
          </AccordionTrigger>
          {/* Cuerpo: notas médicas de la consulta */}
          <AccordionContent className="pb-4">
            <div className="flex flex-col gap-2 pt-1">
              <p className="text-sm text-slate-700 leading-relaxed">
                {consulta.notas}
              </p>
              <p className="text-xs text-slate-400">
                Consulta N.° {historial.length - index} · {consulta.medico}
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
