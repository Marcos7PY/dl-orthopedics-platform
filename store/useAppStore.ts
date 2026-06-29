// Global in-memory store for DL ORTHOPEDICS — Zustand
// State persists for the duration of the browser session (until page refresh)
import { create } from "zustand";
import {
  pacientes as pacientesIniciales,
  citasHoy as citasHoyIniciales,
  citasSemana as citasSemanaIniciales,
  datosIngresos as datosIngresosIniciales,
} from "@/data/mock";
import type {
  Patient,
  Appointment,
  ConsultaHistorial,
  MovimientoIngreso,
  DatosIngresos,
  TipoCita,
  EstadoCita,
  Treatment,
  Document,
  EstadoPaciente,
} from "@/types";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function generarId() {
  return Math.random().toString(36).slice(2, 9);
}

function iniciales(nombre: string) {
  return nombre
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const COLORES_AVATAR = [
  "bg-[#1b3a8c]",
  "bg-emerald-500",
  "bg-sky-400",
  "bg-violet-500",
  "bg-rose-500",
];

// ─── State shape ──────────────────────────────────────────────────────────────

interface AppState {
  pacientes: Patient[];
  citasHoy: Appointment[];
  citasSemana: Appointment[];
  ingresos: DatosIngresos;

  // Actions
  agregarPaciente: (datos: {
    nombre: string;
    telefono: string;
    edad: string;
    diagnostico: string;
  }) => void;

  agregarCita: (datos: {
    pacienteId: string;
    fecha: string;
    hora: string;
    tipo: TipoCita;
    descripcion: string;
  }) => void;

  agregarConsulta: (pacienteId: string, datos: {
    diagnostico: string;
    notas: string;
  }) => void;

  agregarTratamiento: (pacienteId: string, datos: {
    medicamento: string;
    dosis: string;
    duracion: string;
    progreso: number;
  }) => void;

  subirDocumento: (pacienteId: string, datos: {
    nombre: string;
    tipo: "imagen" | "pdf";
  }) => void;

  editarPaciente: (pacienteId: string, datos: {
    nombre?: string;
    telefono?: string;
    edad?: number;
    diagnostico?: string;
    estado?: EstadoPaciente;
  }) => void;

  actualizarEstadoCita: (citaId: string, estado: EstadoCita) => void;

  registrarPago: (movimiento: Omit<MovimientoIngreso, "id" | "fechaTexto">) => void;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useAppStore = create<AppState>((set, get) => ({
  pacientes: [...pacientesIniciales],
  citasHoy: [...citasHoyIniciales],
  citasSemana: [...citasSemanaIniciales],
  ingresos: { ...datosIngresosIniciales, movimientos: [...datosIngresosIniciales.movimientos] },

  // ── Agregar paciente nuevo ─────────────────────────────────────────────────
  agregarPaciente({ nombre, telefono, edad, diagnostico }) {
    const id = `p${generarId()}`;
    const colorIdx = get().pacientes.length % COLORES_AVATAR.length;
    const nuevo: Patient = {
      id,
      nombre,
      iniciales: iniciales(nombre),
      diagnostico: diagnostico || "Sin diagnóstico",
      telefono,
      edad: parseInt(edad, 10) || 0,
      fechaRegistro: new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
      ultimaVisita: "—",
      ultimaVisitaRelativa: "Nuevo",
      estado: "Activo",
      colorAvatar: COLORES_AVATAR[colorIdx],
      historial: [],
      documentos: [],
      tratamientos: [],
    };
    set((s) => ({ pacientes: [...s.pacientes, nuevo] }));
  },

  // ── Agregar cita ──────────────────────────────────────────────────────────
  agregarCita({ pacienteId, fecha, hora, tipo, descripcion }) {
    const paciente = get().pacientes.find((p) => p.id === pacienteId);
    if (!paciente) return;

    const id = `c${generarId()}`;

    // Map the raw date string "YYYY-MM-DD" to day-of-week abbreviation in Spanish
    const [year, month, day] = fecha.split("-").map(Number);
    const dateObj = new Date(year, month - 1, day);
    const DIAS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const diaAbrev = DIAS[dateObj.getDay()];

    const nuevaCita: Appointment = {
      id,
      hora,
      paciente: paciente.nombre,
      descripcionCita: descripcion || `${tipo} — ${paciente.nombre}`,
      tipoCita: tipo,
      estado: "Confirmada" as EstadoCita,
      pacienteId,
      dia: diaAbrev,
      fecha,
    };

    const now = new Date();
    const hoyStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const esHoy = fecha === hoyStr;

    set((s) => ({
      citasHoy: esHoy ? [...s.citasHoy, nuevaCita] : s.citasHoy,
      citasSemana: [...s.citasSemana, nuevaCita],
    }));
  },

  // ── Agregar consulta a historial del paciente ──────────────────────────────
  agregarConsulta(pacienteId, { diagnostico, notas }) {
    const hoy = new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
    const nuevaConsulta: ConsultaHistorial = {
      id: `h${generarId()}`,
      fecha: hoy,
      diagnostico,
      notas,
      medico: "Dr. López",
    };

    set((s) => ({
      pacientes: s.pacientes.map((p) =>
        p.id === pacienteId
          ? {
              ...p,
              ultimaVisita: hoy,
              ultimaVisitaRelativa: "hoy",
              historial: [nuevaConsulta, ...p.historial],
            }
          : p
      ),
    }));
  },

  // ── Agregar tratamiento a paciente ───────────────────────────────────────────
  agregarTratamiento(pacienteId, datos) {
    const nuevoTratamiento: Treatment = {
      id: `t${generarId()}`,
      ...datos,
    };
    set((s) => ({
      pacientes: s.pacientes.map((p) =>
        p.id === pacienteId
          ? { ...p, tratamientos: [nuevoTratamiento, ...p.tratamientos] }
          : p
      ),
    }));
  },

  // ── Subir documento a paciente ──────────────────────────────────────────────
  subirDocumento(pacienteId, { nombre, tipo }) {
    const hoy = new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
    const nuevoDocumento: Document = {
      id: `doc${generarId()}`,
      nombre,
      tipo,
      fecha: hoy,
    };
    set((s) => ({
      pacientes: s.pacientes.map((p) =>
        p.id === pacienteId
          ? { ...p, documentos: [nuevoDocumento, ...p.documentos] }
          : p
      ),
    }));
  },

  // ── Editar perfil / estado del paciente ─────────────────────────────────────
  editarPaciente(pacienteId, datos) {
    set((s) => ({
      pacientes: s.pacientes.map((p) =>
        p.id === pacienteId
          ? { ...p, ...datos, iniciales: datos.nombre ? iniciales(datos.nombre) : p.iniciales }
          : p
      ),
    }));
  },

  // ── Actualizar estado de cita ───────────────────────────────────────────────
  actualizarEstadoCita(citaId, estado) {
    set((s) => ({
      citasHoy: s.citasHoy.map((c) => (c.id === citaId ? { ...c, estado } : c)),
      citasSemana: s.citasSemana.map((c) => (c.id === citaId ? { ...c, estado } : c)),
    }));
  },

  // ── Registrar pago ────────────────────────────────────────────────────────
  registrarPago(movimiento) {
    const hoy = new Date().toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });
    const nuevo: MovimientoIngreso = { id: `m${generarId()}`, fechaTexto: hoy, ...movimiento };
    
    // Check payment method to bucket properly
    let key: "efectivo" | "transferencia" | "tarjeta" = "efectivo";
    const lowerConcepto = nuevo.concepto.toLowerCase();
    if (lowerConcepto.includes("transferencia") || lowerConcepto.includes("yape") || lowerConcepto.includes("plin")) {
      key = "transferencia";
    } else if (lowerConcepto.includes("tarjeta") || lowerConcepto.includes("pos")) {
      key = "tarjeta";
    }

    set((s) => ({
      ingresos: {
        ...s.ingresos,
        hoy: s.ingresos.hoy + movimiento.monto,
        semana: s.ingresos.semana + movimiento.monto,
        totalMes: s.ingresos.totalMes + movimiento.monto,
        [key]: s.ingresos[key] + movimiento.monto,
        movimientos: [nuevo, ...s.ingresos.movimientos],
      },
    }));
  },
}));
