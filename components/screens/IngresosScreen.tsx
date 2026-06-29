"use client";

// Pantalla Ingresos — banner navy, card total oscura, métodos de pago, barra distribución, movimientos
import { DollarSign, CheckCircle2, Clock, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { NuevoPagoDialog } from "@/components/modals/NuevoPagoDialog";
import { useState } from "react";

export function IngresosScreen() {
  const d = useAppStore((s) => s.ingresos);
  const [modalPagoAbierto, setModalPagoAbierto] = useState(false);
  const totalCobrado = d.efectivo + d.transferencia + d.tarjeta;

  // Porcentajes para la barra de distribución
  const pEfectivo = Math.round((d.efectivo / totalCobrado) * 100);
  const pTransferencia = Math.round((d.transferencia / totalCobrado) * 100);
  const pTarjeta = 100 - pEfectivo - pTransferencia;

  return (
    <div className="min-h-full flex flex-col">

      {/* ── Banner navy ─────────────────────────────────────────────── */}
      <div className="bg-[#1b3a8c] px-4 pt-10 pb-5 md:hidden">
        <div className="flex items-center justify-between">
          <h1 className="text-white text-2xl font-bold">Ingresos</h1>
          <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Junio 2025
          </span>
        </div>
      </div>

      {/* ── Encabezado desktop ──────────────────────────────────────── */}
      <div className="hidden md:flex items-center justify-between px-6 pt-7 pb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Ingresos</h2>
          <p className="text-sm text-slate-500 mt-1">Resumen de facturación mensual</p>
        </div>
        <span className="bg-slate-100 text-slate-700 text-sm font-semibold px-3.5 py-1.5 rounded-lg">
          Junio 2025
        </span>
      </div>

      {/* ── Contenido principal ──────────────────────────────────────── */}
      <div className="flex-1 px-4 py-4 md:px-6 md:py-5 flex flex-col gap-4">

        {/* Card total del mes — fondo navy oscuro */}
        <div className="bg-[#1b3a8c] rounded-2xl px-5 py-5">
          <p className="text-white/70 text-xs font-medium mb-1.5">Total del mes</p>
          <p className="text-white text-3xl font-black tracking-tight">
            S/ {d.totalMes.toLocaleString()}
          </p>
          {/* Sub-stats: Hoy / Esta semana / Pendiente */}
          <div className="flex gap-5 mt-4">
            <div>
              <p className="text-white/50 text-[10px] font-medium">Hoy</p>
              <p className="text-white text-sm font-bold">S/ {d.hoy}</p>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <p className="text-white/50 text-[10px] font-medium">Esta semana</p>
              <p className="text-white text-sm font-bold">S/ {d.semana.toLocaleString()}</p>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <p className="text-white/50 text-[10px] font-medium">Pendiente</p>
              <p className="text-amber-300 text-sm font-bold">S/ {d.pendiente}</p>
            </div>
          </div>
        </div>

        {/* Métodos de pago */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <p className="text-sm font-semibold text-slate-700 mb-3">Por método de pago</p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Efectivo", monto: d.efectivo, color: "text-emerald-600", bg: "bg-emerald-50" },
              { label: "Transferencia", monto: d.transferencia, color: "text-[#1b3a8c]", bg: "bg-blue-50" },
              { label: "Tarjeta", monto: d.tarjeta, color: "text-slate-700", bg: "bg-slate-100" },
            ].map(({ label, monto, color, bg }) => (
              <div key={label} className={cn("rounded-xl p-3 flex flex-col gap-1.5", bg)}>
                <div className="flex items-center justify-center size-7 rounded-full bg-white/70">
                  <DollarSign className={cn("size-3.5", color)} />
                </div>
                <p className={cn("text-sm font-bold", color)}>S/{monto}</p>
                <p className="text-[10px] text-slate-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Barra de distribución */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-slate-700">Distribución</p>
            <p className="text-xs text-slate-500">S/ {totalCobrado.toLocaleString()} cobrados</p>
          </div>
          {/* Barra segmentada */}
          <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
            <div className="bg-emerald-500 rounded-l-full" style={{ width: `${pEfectivo}%` }} />
            <div className="bg-[#1b3a8c]" style={{ width: `${pTransferencia}%` }} />
            <div className="bg-sky-300 rounded-r-full" style={{ width: `${pTarjeta}%` }} />
          </div>
          {/* Leyenda */}
          <div className="flex gap-4 mt-2.5">
            {[
              { label: "Efectivo", color: "bg-emerald-500" },
              { label: "Transferencia", color: "bg-[#1b3a8c]" },
              { label: "Tarjeta", color: "bg-sky-300" },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full shrink-0", color)} />
                <span className="text-[10px] text-slate-500">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Movimientos recientes */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-4 py-3.5 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-700">Movimientos recientes</p>
          </div>
          <div className="divide-y divide-slate-50">
            {d.movimientos.map((m) => (
              <div key={m.id} className="flex items-center gap-3 px-4 py-3">
                {/* Icono */}
                <div className="size-9 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <DollarSign className="size-4 text-emerald-600" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{m.paciente}</p>
                  <p className="text-xs text-slate-500 truncate">{m.concepto}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{m.fechaTexto}</p>
                </div>

                {/* Monto + estado */}
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-sm font-bold text-slate-900">S/ {m.monto}</span>
                  {m.cobrado ? (
                    <span className="flex items-center gap-0.5 text-[10px] font-medium text-emerald-600">
                      <CheckCircle2 className="size-3" />
                      Cobrado
                    </span>
                  ) : (
                    <span className="flex items-center gap-0.5 text-[10px] font-medium text-amber-600">
                      <Clock className="size-3" />
                      Pendiente
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      {/* Botón flotante para registrar nuevo pago */}
      <div className="fixed bottom-20 right-4 md:bottom-8 md:right-8">
        <button
          onClick={() => setModalPagoAbierto(true)}
          className="flex items-center justify-center size-14 bg-emerald-500 text-white rounded-full shadow-lg hover:bg-emerald-600 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
          aria-label="Registrar nuevo pago"
        >
          <Plus className="size-6" />
        </button>
      </div>

      <NuevoPagoDialog
        open={modalPagoAbierto}
        onOpenChange={setModalPagoAbierto}
      />
    </div>
  );
}
