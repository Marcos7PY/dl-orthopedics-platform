// Datos ficticios centralizados para DL ORTHOPEDICS
import type {
  Patient,
  Appointment,
  DatoSemanal,
  MetricCardData,
  DatosIngresos,
} from "@/types";

// ─── Métricas del dashboard ───────────────────────────────────────────────────
export const metricas: MetricCardData[] = [
  {
    id: "citas-hoy",
    icono: "Calendar",
    valor: 5,
    etiqueta: "Citas hoy",
    colorIcono: "text-blue-700",
    bgIcono: "bg-blue-50",
  },
  {
    id: "pacientes-mes",
    icono: "Users",
    valor: 48,
    etiqueta: "Pacientes mes",
    colorIcono: "text-blue-700",
    bgIcono: "bg-blue-50",
  },
  {
    id: "ingresos",
    icono: "DollarSign",
    valor: "S/ 3,200",
    etiqueta: "Ingresos del mes",
    colorIcono: "text-amber-500",
    bgIcono: "bg-amber-50",
  },
  {
    id: "pendientes",
    icono: "Clock",
    valor: 3,
    etiqueta: "Pendientes",
    colorIcono: "text-rose-500",
    bgIcono: "bg-rose-50",
  },
];

// ─── Datos del gráfico semanal ────────────────────────────────────────────────
export const datosSemanales: DatoSemanal[] = [
  { dia: "Lun", ingresos: 420 },
  { dia: "Mar", ingresos: 380 },
  { dia: "Mié", ingresos: 560 },
  { dia: "Jue", ingresos: 290 },
  { dia: "Vie", ingresos: 740 },
  { dia: "Sáb", ingresos: 480 },
  { dia: "Dom", ingresos: 150 },
];

// ─── Citas del día (dashboard) ────────────────────────────────────────────────
export const citasHoy: Appointment[] = [
  {
    id: "c1",
    hora: "08:30",
    paciente: "Carlos Mendoza",
    descripcionCita: "Control de fractura de tibia",
    tipoCita: "Control",
    estado: "Confirmada",
    pacienteId: "p1",
  },
  {
    id: "c2",
    hora: "09:15",
    paciente: "Ana Lucía Torres",
    descripcionCita: "Fisioterapia lumbar — 3ª sesión",
    tipoCita: "Fisioterapia",
    estado: "Confirmada",
    pacienteId: "p2",
  },
  {
    id: "c3",
    hora: "10:45",
    paciente: "María Fernanda Díaz",
    descripcionCita: "Revisión de vendaje funcional",
    tipoCita: "Control",
    estado: "Confirmada",
    pacienteId: "p4",
  },
  {
    id: "c4",
    hora: "12:00",
    paciente: "Jorge Luis Castillo",
    descripcionCita: "Control post-bloqueo epidural",
    tipoCita: "Procedimiento",
    estado: "Pendiente",
    pacienteId: "p5",
  },
  {
    id: "c5",
    hora: "15:30",
    paciente: "Roberto Quispe",
    descripcionCita: "Seguimiento post-alta trimestral",
    tipoCita: "Control",
    estado: "Confirmada",
    pacienteId: "p3",
  },
];

// ─── Lista de pacientes ───────────────────────────────────────────────────────
export const pacientes: Patient[] = [
  {
    id: "p1",
    nombre: "Carlos Mendoza",
    iniciales: "CM",
    diagnostico: "Fractura de tibia",
    telefono: "+51 987 654 321",
    edad: 35,
    fechaRegistro: "12 ene 2025",
    ultimaVisita: "24 jun 2025",
    ultimaVisitaRelativa: "hace 3 días",
    estado: "Activo",
    colorAvatar: "bg-[#1b3a8c]",
    historial: [
      {
        id: "h1",
        fecha: "24 jun 2025",
        diagnostico: "Fractura de tibia derecha",
        notas:
          "Paciente presenta fractura de tibia derecha grado II post caída. Se indica inmovilización con yeso durante 6 semanas, fisioterapia posterior y control radiológico en 30 días. Evolución favorable.",
        medico: "Dr. López",
      },
      {
        id: "h2",
        fecha: "10 may 2025",
        diagnostico: "Control post fractura",
        notas:
          "Paciente acude a control de fractura de tibia. Rx muestra callo óseo en formación adecuada. Se retira yeso y se inicia programa de rehabilitación con fisioterapeuta 3 veces por semana.",
        medico: "Dr. López",
      },
      {
        id: "h3",
        fecha: "15 mar 2025",
        diagnostico: "Evaluación inicial",
        notas:
          "Primera consulta post accidente. Paciente refiere dolor intenso en pierna derecha. Se solicita Rx urgente. Se confirma fractura sin desplazamiento. Se coordina con cirugía ortopédica.",
        medico: "Dr. López",
      },
    ],
    documentos: [
      { id: "d1", nombre: "Rx_tibia_junio.jpg", tipo: "imagen", fecha: "24 jun 2025" },
      { id: "d2", nombre: "Rx_tibia_marzo.jpg", tipo: "imagen", fecha: "15 mar 2025" },
      { id: "d3", nombre: "Informe_lab.pdf", tipo: "pdf", fecha: "12 mar 2025" },
    ],
    tratamientos: [
      { id: "t1", medicamento: "Ibuprofeno", dosis: "400 mg c/8h", duracion: "10 días", progreso: 70 },
      { id: "t2", medicamento: "Calcio + Vitamina D", dosis: "1000 mg/día", duracion: "3 meses", progreso: 45 },
      { id: "t3", medicamento: "Fisioterapia", dosis: "3 sesiones/semana", duracion: "6 semanas", progreso: 55 },
    ],
  },
  {
    id: "p2",
    nombre: "Ana Lucía Torres",
    iniciales: "AT",
    diagnostico: "Lumbalgia crónica",
    telefono: "+51 976 543 210",
    edad: 42,
    fechaRegistro: "03 feb 2025",
    ultimaVisita: "20 jun 2025",
    ultimaVisitaRelativa: "hace 1 semana",
    estado: "Activo",
    colorAvatar: "bg-emerald-500",
    historial: [
      {
        id: "h4",
        fecha: "20 jun 2025",
        diagnostico: "Lumbalgia crónica L3-L5",
        notas:
          "Paciente refiere dolor lumbar persistente grado III de 6 meses de evolución. Se indica fisioterapia 3 veces por semana, antiinflamatorio por 10 días y ejercicios de fortalecimiento de core.",
        medico: "Dr. López",
      },
      {
        id: "h5",
        fecha: "08 abr 2025",
        diagnostico: "Control lumbalgia",
        notas:
          "RMN muestra protrusión discal L4-L5 sin compromiso radicular. Se ajusta tratamiento fisioterapéutico. Paciente refiere mejoría del 40%.",
        medico: "Dr. López",
      },
      {
        id: "h6",
        fecha: "03 feb 2025",
        diagnostico: "Evaluación inicial",
        notas:
          "Paciente acude con cuadro de lumbalgia crónica de 6 meses. Dolor EVA 7/10. Limitación de movilidad en flexión y extensión.",
        medico: "Dr. López",
      },
    ],
    documentos: [
      { id: "d4", nombre: "RMN_columna_junio.jpg", tipo: "imagen", fecha: "18 jun 2025" },
      { id: "d5", nombre: "Rx_columna_enero.jpg", tipo: "imagen", fecha: "03 feb 2025" },
      { id: "d6", nombre: "Informe_laboratorio.pdf", tipo: "pdf", fecha: "05 feb 2025" },
    ],
    tratamientos: [
      { id: "t4", medicamento: "Diclofenaco", dosis: "75 mg c/12h", duracion: "10 días", progreso: 90 },
      { id: "t5", medicamento: "Miorelajante", dosis: "4 mg c/8h", duracion: "7 días", progreso: 100 },
      { id: "t6", medicamento: "Fisioterapia lumbar", dosis: "3 sesiones/semana", duracion: "8 semanas", progreso: 62 },
    ],
  },
  {
    id: "p3",
    nombre: "Roberto Quispe",
    iniciales: "RQ",
    diagnostico: "Artrosis de rodilla",
    telefono: "+51 965 432 109",
    edad: 58,
    fechaRegistro: "20 oct 2024",
    ultimaVisita: "15 jun 2025",
    ultimaVisitaRelativa: "hace 2 semanas",
    estado: "Alta",
    colorAvatar: "bg-sky-400",
    historial: [
      {
        id: "h7",
        fecha: "15 jun 2025",
        diagnostico: "Alta médica — Artrosis rodilla",
        notas:
          "Paciente con excelente evolución. Dolor EVA 1/10. Rango de movimiento completo. Se da de alta con indicaciones de ejercicio regular y control anual.",
        medico: "Dr. López",
      },
      {
        id: "h8",
        fecha: "10 mar 2025",
        diagnostico: "Artrosis rodilla grado II",
        notas:
          "Paciente presenta dolor en rodilla izquierda grado II. Se indica fisioterapia 3 veces por semana y antiinflamatorio.",
        medico: "Dr. López",
      },
    ],
    documentos: [
      { id: "d7", nombre: "Rx_rodilla_marzo.jpg", tipo: "imagen", fecha: "10 mar 2025" },
      { id: "d8", nombre: "Informe_final_alta.pdf", tipo: "pdf", fecha: "15 jun 2025" },
    ],
    tratamientos: [
      { id: "t7", medicamento: "Glucosamina", dosis: "500 mg c/8h", duracion: "3 meses", progreso: 100 },
      { id: "t8", medicamento: "Fisioterapia", dosis: "3 sesiones/semana", duracion: "12 semanas", progreso: 100 },
    ],
  },
  {
    id: "p4",
    nombre: "María Fernanda Díaz",
    iniciales: "MD",
    diagnostico: "Esguince de tobillo",
    telefono: "+51 954 321 098",
    edad: 28,
    fechaRegistro: "01 jun 2025",
    ultimaVisita: "22 jun 2025",
    ultimaVisitaRelativa: "ayer",
    estado: "Activo",
    colorAvatar: "bg-[#1b3a8c]",
    historial: [
      {
        id: "h9",
        fecha: "22 jun 2025",
        diagnostico: "Esguince tobillo derecho grado II",
        notas:
          "Paciente acude por esguince de tobillo derecho post caída durante práctica deportiva. Edema moderado y dolor EVA 6/10.",
        medico: "Dr. López",
      },
      {
        id: "h10",
        fecha: "01 jun 2025",
        diagnostico: "Control esguince",
        notas:
          "Primera revisión post lesión. Se retira vendaje compresivo. Rx descarta fractura. Se inicia fisioterapia.",
        medico: "Dr. López",
      },
    ],
    documentos: [
      { id: "d9", nombre: "Rx_tobillo_junio.jpg", tipo: "imagen", fecha: "01 jun 2025" },
      { id: "d10", nombre: "Protocolo_rehab.pdf", tipo: "pdf", fecha: "22 jun 2025" },
    ],
    tratamientos: [
      { id: "t9", medicamento: "Naproxeno", dosis: "550 mg c/12h", duracion: "7 días", progreso: 80 },
      { id: "t10", medicamento: "Fisioterapia tobillo", dosis: "4 sesiones/semana", duracion: "4 semanas", progreso: 35 },
    ],
  },
  {
    id: "p5",
    nombre: "Jorge Luis Castillo",
    iniciales: "JC",
    diagnostico: "Hernia discal L4-L5",
    telefono: "+51 943 210 987",
    edad: 47,
    fechaRegistro: "15 abr 2025",
    ultimaVisita: "25 jun 2025",
    ultimaVisitaRelativa: "hace 5 días",
    estado: "Activo",
    colorAvatar: "bg-emerald-500",
    historial: [
      {
        id: "h11",
        fecha: "25 jun 2025",
        diagnostico: "Hernia discal L4-L5",
        notas:
          "Paciente refiere dolor lumbar irradiado a miembro inferior derecho tipo ciático grado III. RMN confirma hernia discal L4-L5 con compromiso radicular leve.",
        medico: "Dr. López",
      },
      {
        id: "h12",
        fecha: "02 may 2025",
        diagnostico: "Control hernia discal",
        notas:
          "Paciente con mejoría parcial. Dolor EVA disminuyó de 8 a 5/10. Se mantiene tratamiento conservador.",
        medico: "Dr. López",
      },
      {
        id: "h13",
        fecha: "15 abr 2025",
        diagnostico: "Evaluación inicial",
        notas:
          "Paciente refiere lumbalgia con irradiación a glúteo y pierna derecha de 3 semanas de evolución. EVA 8/10. Lasègue positivo a 40°.",
        medico: "Dr. López",
      },
    ],
    documentos: [
      { id: "d11", nombre: "RMN_lumbar_abril.jpg", tipo: "imagen", fecha: "18 abr 2025" },
      { id: "d12", nombre: "Informe_RMN.pdf", tipo: "pdf", fecha: "20 abr 2025" },
      { id: "d13", nombre: "Rx_columna_enero.jpg", tipo: "imagen", fecha: "15 abr 2025" },
    ],
    tratamientos: [
      { id: "t11", medicamento: "Meloxicam", dosis: "15 mg c/24h", duracion: "15 días", progreso: 60 },
      { id: "t12", medicamento: "Pregabalina", dosis: "75 mg c/12h", duracion: "30 días", progreso: 40 },
      { id: "t13", medicamento: "Fisioterapia descompresiva", dosis: "3 sesiones/semana", duracion: "10 semanas", progreso: 30 },
    ],
  },
];

// ─── Citas de la semana (agenda) ──────────────────────────────────────────────
// Semana: Lun 23 jun — Dom 29 jun 2025
// El día con más citas (Mié) coincide con el seleccionado por defecto en la Agenda
export const citasSemana: Appointment[] = [
  // Lunes 23 jun
  { id: "a1", dia: "Lun", hora: "08:30", paciente: "Carlos Mendoza", descripcionCita: "Control fractura tibia", tipoCita: "Control", estado: "Confirmada", pacienteId: "p1" },
  { id: "a2", dia: "Lun", hora: "10:00", paciente: "Ana Lucía Torres", descripcionCita: "Fisioterapia lumbar", tipoCita: "Fisioterapia", estado: "Confirmada", pacienteId: "p2" },
  // Martes 24 jun
  { id: "a3", dia: "Mar", hora: "09:00", paciente: "María Fernanda Díaz", descripcionCita: "Revisión de vendaje", tipoCita: "Control", estado: "Confirmada", pacienteId: "p4" },
  { id: "a4", dia: "Mar", hora: "11:30", paciente: "Jorge Luis Castillo", descripcionCita: "Control hernia discal", tipoCita: "Control", estado: "Pendiente", pacienteId: "p5" },
  // Miércoles 25 jun ← día por defecto en la Agenda (5 citas como en el mockup)
  { id: "a5", dia: "Mié", hora: "08:30", paciente: "Carlos Mendoza", descripcionCita: "Control de fractura", tipoCita: "Control", estado: "Confirmada", pacienteId: "p1" },
  { id: "a6", dia: "Mié", hora: "09:15", paciente: "Ana Lucía Torres", descripcionCita: "Fisioterapia lumbar", tipoCita: "Fisioterapia", estado: "Confirmada", pacienteId: "p2" },
  { id: "a7", dia: "Mié", hora: "10:45", paciente: "María Fernanda Díaz", descripcionCita: "Revisión vendaje", tipoCita: "Control", estado: "Confirmada", pacienteId: "p4" },
  { id: "a8", dia: "Mié", hora: "12:00", paciente: "Jorge Luis Castillo", descripcionCita: "Bloqueo epidural", tipoCita: "Procedimiento", estado: "Pendiente", pacienteId: "p5" },
  { id: "a9", dia: "Mié", hora: "15:30", paciente: "Roberto Quispe", descripcionCita: "Infiltración rodilla", tipoCita: "Procedimiento", estado: "Confirmada", pacienteId: "p3" },
  // Jueves 26 jun
  { id: "a10", dia: "Jue", hora: "09:30", paciente: "Jorge Luis Castillo", descripcionCita: "Control hernia discal", tipoCita: "Control", estado: "Pendiente", pacienteId: "p5" },
  // Viernes 27 jun
  { id: "a11", dia: "Vie", hora: "08:30", paciente: "María Fernanda Díaz", descripcionCita: "Seguimiento tobillo", tipoCita: "Fisioterapia", estado: "Confirmada", pacienteId: "p4" },
  { id: "a12", dia: "Vie", hora: "10:00", paciente: "Carlos Mendoza", descripcionCita: "Control fractura", tipoCita: "Control", estado: "Confirmada", pacienteId: "p1" },
  { id: "a13", dia: "Vie", hora: "16:30", paciente: "Roberto Quispe", descripcionCita: "Control post-alta", tipoCita: "Control", estado: "Confirmada", pacienteId: "p3" },
  // Sábado 28 jun (hoy)
  { id: "a14", dia: "Sáb", hora: "09:00", paciente: "Ana Lucía Torres", descripcionCita: "Fisioterapia lumbar", tipoCita: "Fisioterapia", estado: "Confirmada", pacienteId: "p2" },
];

// ─── Datos del módulo Ingresos ────────────────────────────────────────────────
export const datosIngresos: DatosIngresos = {
  totalMes: 3200,
  hoy: 295,
  semana: 1205,
  pendiente: 150,
  efectivo: 550,
  transferencia: 560,
  tarjeta: 95,
  movimientos: [
    { id: "m1", paciente: "Carlos Mendoza", concepto: "Control ortopédico", fechaTexto: "Hoy, 08:30", monto: 120, cobrado: true },
    { id: "m2", paciente: "Ana Lucía Torres", concepto: "Fisioterapia", fechaTexto: "Hoy, 09:15", monto: 80, cobrado: true },
    { id: "m3", paciente: "María F. Díaz", concepto: "Control + vendaje", fechaTexto: "Hoy, 10:45", monto: 95, cobrado: false },
    { id: "m4", paciente: "Jorge L. Castillo", concepto: "Bloqueo epidural", fechaTexto: "Ayer", monto: 300, cobrado: false },
    { id: "m5", paciente: "Roberto Quispe", concepto: "Infiltración rodilla", fechaTexto: "Hace 2 días", monto: 150, cobrado: true },
  ],
};
