"use client";

// Gráfico de barras con ingresos de los últimos 7 días
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { datosSemanales } from "@/data/mock";

export function WeeklyChart() {
  return (
    <Card className="border border-slate-200 shadow-none bg-white">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-slate-900">
          Ingresos de la semana
        </CardTitle>
        <p className="text-sm text-slate-500">Últimos 7 días en soles (S/)</p>
      </CardHeader>
      <CardContent className="pt-0">
        {/* Gráfico de barras con Recharts */}
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={datosSemanales}
            margin={{ top: 4, right: 4, left: -16, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis
              dataKey="dia"
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `S/${v}`}
            />
            <Tooltip
              contentStyle={{
                background: "#fff",
                border: "1px solid #e2e8f0",
                borderRadius: 8,
                fontSize: 13,
              }}
              formatter={(value) => [`S/ ${value}`, "Ingresos"]}
              cursor={{ fill: "#f1f5f9" }}
            />
            {/* Barras en blue-800 */}
            <Bar dataKey="ingresos" fill="#1e40af" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
