"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const data = [
  { name: "Agu 24", masuk: 20, keluar: 5, bersih: 15 },
  { name: "Sep 24", masuk: 50, keluar: 15, bersih: 35 },
  { name: "Okt 24", masuk: 70, keluar: 30, bersih: 40 },
  { name: "Nov 24", masuk: 30, keluar: 20, bersih: 10 },
  { name: "Des 24", masuk: 40, keluar: 15, bersih: 25 },
  { name: "Jan 25", masuk: 60, keluar: 25, bersih: 35 },
]

export default function CashflowChart() {
  return (
    <div className="w-full h-96 bg-white transition-all">
      <h3 className="font-semibold mb-4 text-lg">Arus Kas</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          barGap={8}
          margin={{ top: 20, right: 20, left: 0, bottom: 60 }}>
          <defs>
            <linearGradient id="gradientMasuk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.6} />
            </linearGradient>
            <linearGradient id="gradientKeluar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F87171" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#DC2626" stopOpacity={0.6} />
            </linearGradient>
            <linearGradient id="gradientBersih" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34D399" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#059669" stopOpacity={0.6} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12 }}
            interval={0}           
            angle={-45}              
            textAnchor="end"         
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              borderRadius: "12px",
              border: "1px solid #eee",
              fontSize: "13px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="circle"
            wrapperStyle={{ fontSize: "13px" }}
          />

          <Bar
            dataKey="masuk"
            fill="url(#gradientMasuk)"
            name="Kas Masuk"
            radius={[8, 8, 0, 0]}
          />
          <Bar
            dataKey="keluar"
            fill="url(#gradientKeluar)"
            name="Kas Keluar"
            radius={[8, 8, 0, 0]}
          />
          <Bar
            dataKey="bersih"
            fill="url(#gradientBersih)"
            name="Kas Bersih"
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
