"use client";

// Ficha completa del paciente — tabs manuales (underline) para evitar el bug de Base UI Tabs
import { useState } from "react";
import { Phone, User, Calendar, CheckCircle, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { HistoryTab } from "@/components/record/HistoryTab";
import { DocumentsTab } from "@/components/record/DocumentsTab";
import { TreatmentTab } from "@/components/record/TreatmentTab";
import { NuevaConsultaDialog } from "@/components/modals/NuevaConsultaDialog";
import { EditarPacienteDialog } from "@/components/modals/EditarPacienteDialog";
import { useAppStore } from "@/store/useAppStore";
import type { Patient } from "@/types";

type TabId = "historial" | "documentos" | "tratamiento";

const TABS: { id: TabId; label: string }[] = [
  { id: "historial", label: "Historial" },
  { id: "documentos", label: "Documentos" },
  { id: "tratamiento", label: "Tratamiento" },
];

interface PatientSheetProps {
  paciente: Patient;
  onVolver: () => void;
}

export function PatientSheet({ paciente: pacienteInicial, onVolver }: PatientSheetProps) {
  // Always read from the live store so new consultas appear immediately
  const paciente =
    useAppStore((s) => s.pacientes.find((p) => p.id === pacienteInicial.id)) ?? pacienteInicial;
  const [tabActivo, setTabActivo] = useState<TabId>("historial");
  const [modalConsultaAbierto, setModalConsultaAbierto] = useState(false);
  const [modalEditarAbierto, setModalEditarAbierto] = useState(false);

  return (
    <>
      <div className="flex flex-col gap-5 pb-8">

        {/* Card de encabezado del paciente */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-4">
          {/* Avatar, nombre y badge de estado */}
          <div className="flex items-start gap-4">
            <Avatar className="size-16 shrink-0">
              <AvatarFallback className="bg-[#1b3a8c] text-white text-xl font-bold">
                {paciente.iniciales}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                  {paciente.nombre}
                </h2>
                <button
                  onClick={() => setModalEditarAbierto(true)}
                  className="text-xs font-semibold text-slate-500 hover:text-[#1b3a8c] bg-slate-100 hover:bg-blue-50 px-2 py-1 rounded-md transition-colors"
                >
                  Editar
                </button>
              </div>
              <Badge
                className={cn(
                  "w-fit font-medium text-xs",
                  paciente.estado === "Activo"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-50"
                    : "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-100"
                )}
              >
                <CheckCircle className="size-3 mr-1" aria-hidden="true" />
                {paciente.estado === "Activo" ? "Paciente activo" : "Paciente de alta"}
              </Badge>
            </div>
          </div>

          <Separator className="bg-slate-100" />

          {/* Datos de contacto */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="text-sm text-slate-700">{paciente.telefono}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="size-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="text-sm text-slate-700">{paciente.edad} años</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="text-sm text-slate-700">Registrado: {paciente.fechaRegistro}</span>
            </div>
          </div>
        </div>

        {/* Tabs underline — manuales para garantizar visibilidad y accesibilidad */}
        <div className="flex flex-col gap-4">
          {/* Lista de tabs */}
          <div
            className="flex border-b border-slate-200"
            role="tablist"
            aria-label="Secciones de la ficha del paciente"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={tabActivo === tab.id}
                aria-controls={`tabpanel-${tab.id}`}
                id={`tab-${tab.id}`}
                onClick={() => setTabActivo(tab.id)}
                className={cn(
                  "px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c]/40 focus-visible:ring-offset-1 rounded-t-sm",
                  tabActivo === tab.id
                    ? "border-[#1b3a8c] text-[#1b3a8c]"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Contenido del tab activo */}
          <div
            id={`tabpanel-historial`}
            role="tabpanel"
            aria-labelledby="tab-historial"
            hidden={tabActivo !== "historial"}
          >
            <HistoryTab historial={paciente.historial} />
          </div>
          <div
            id={`tabpanel-documentos`}
            role="tabpanel"
            aria-labelledby="tab-documentos"
            hidden={tabActivo !== "documentos"}
          >
            <DocumentsTab pacienteId={paciente.id} documentos={paciente.documentos} />
          </div>
          <div
            id={`tabpanel-tratamiento`}
            role="tabpanel"
            aria-labelledby="tab-tratamiento"
            hidden={tabActivo !== "tratamiento"}
          >
            <TreatmentTab pacienteId={paciente.id} tratamientos={paciente.tratamientos} />
          </div>
        </div>

        {/* Botón: Nueva Consulta */}
        <div className="pt-1">
          <button
            onClick={() => setModalConsultaAbierto(true)}
            className="w-full flex items-center justify-center gap-2 bg-[#1b3a8c] hover:bg-[#162f73] active:bg-[#11246b] text-white font-semibold text-sm h-11 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b3a8c] focus-visible:ring-offset-2"
            aria-label={`Nueva consulta para ${paciente.nombre}`}
          >
            <Plus className="size-4" aria-hidden="true" />
            Nueva Consulta
          </button>
        </div>
      </div>

      {/* Modal nueva consulta */}
      <NuevaConsultaDialog
        open={modalConsultaAbierto}
        onOpenChange={setModalConsultaAbierto}
        nombrePaciente={paciente.nombre}
        pacienteId={paciente.id}
      />

      {/* Modal editar paciente */}
      <EditarPacienteDialog
        paciente={paciente}
        open={modalEditarAbierto}
        onOpenChange={setModalEditarAbierto}
      />
    </>
  );
}
