// Tipos globales para DL ORTHOPEDICS

export type EstadoPaciente = "Activo" | "Alta";
export type EstadoCita = "Confirmada" | "Pendiente" | "Completada";
export type TipoCita = "Control" | "Evaluación" | "Fisioterapia" | "Procedimiento";
export type TipoDocumento = "imagen" | "pdf";
export type PaginaActiva = "inicio" | "pacientes" | "ficha" | "agenda" | "ingresos";

// Interfaz para métricas del dashboard
export interface MetricCardData {
  id: string;
  icono: string;
  valor: string | number;
  etiqueta: string;
  colorIcono: string;
  bgIcono: string;
}

// Interfaz para paciente
export interface Patient {
  id: string;
  nombre: string;
  iniciales: string;
  diagnostico: string;
  telefono: string;
  edad: number;
  fechaRegistro: string;
  ultimaVisita: string;
  ultimaVisitaRelativa: string;
  estado: EstadoPaciente;
  colorAvatar: string; // Tailwind bg class, e.g. "bg-[#1b3a8c]"
  historial: ConsultaHistorial[];
  documentos: Document[];
  tratamientos: Treatment[];
}

// Interfaz para historial de consultas
export interface ConsultaHistorial {
  id: string;
  fecha: string;
  diagnostico: string;
  notas: string;
  medico: string;
}

// Interfaz para documentos del paciente
export interface Document {
  id: string;
  nombre: string;
  tipo: TipoDocumento;
  fecha: string;
}

// Interfaz para tratamientos
export interface Treatment {
  id: string;
  medicamento: string;
  dosis: string;
  duracion: string;
  progreso: number; // 0-100
}

// Interfaz para citas (dashboard + agenda)
export interface Appointment {
  id: string;
  hora: string;
  paciente: string;
  descripcionCita: string;
  tipoCita: TipoCita;
  estado: EstadoCita;
  pacienteId: string;
  dia?: string; // abrev. día semana: "Lun", "Mar", ...
  fecha?: string; // "YYYY-MM-DD"
}

// Movimiento de ingresos
export interface MovimientoIngreso {
  id: string;
  paciente: string;
  concepto: string;
  fechaTexto: string;
  monto: number;
  cobrado: boolean;
}

// Datos del módulo ingresos
export interface DatosIngresos {
  totalMes: number;
  hoy: number;
  semana: number;
  pendiente: number;
  efectivo: number;
  transferencia: number;
  tarjeta: number;
  movimientos: MovimientoIngreso[];
}

// Datos para gráfico semanal
export interface DatoSemanal {
  dia: string;
  ingresos: number;
}
