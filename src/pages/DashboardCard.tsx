"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const sales = [
  { title: "Belum dibayar", total: "Rp100.000.000,00", color: "border-yellow-300 bg-yellow-50 text-yellow-700" },
  { title: "Terlambat dibayar", total: "Rp13.000.000,00", color: "border-red-300 bg-red-50 text-red-700" },
  { title: "Lunas", total: "Rp500.000.000,00", color: "border-green-300 bg-green-50 text-green-700" },
]

const purchases = [
  { title: "Belum dibayar", total: "Rp100.000.000,00", color: "border-yellow-300 bg-yellow-50 text-yellow-700" },
  { title: "Terlambat dibayar", total: "Rp13.000.000,00", color: "border-red-300 bg-red-50 text-red-700" },
  { title: "Lunas", total: "Rp500.000.000,00", color: "border-green-300 bg-green-50 text-green-700" },
]

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-white border rounded-2xl shadow-md hover:shadow-lg transition-all">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Penjualan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {sales.map((item) => (
              <div
                key={item.title}
                className={`rounded-xl p-4 border ${item.color} shadow-sm hover:shadow-md transition`}
              >
                <h4 className="text-sm font-medium">{item.title}</h4>
                <p className="text-xl font-bold">{item.total}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white border rounded-2xl shadow-md hover:shadow-lg transition-all">
        <CardHeader>
          <CardTitle className="text-lg font-bold">Pembelian</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {purchases.map((item) => (
              <div
                key={item.title}
                className={`rounded-xl p-4 border ${item.color} shadow-sm hover:shadow-md transition`}
              >
                <h4 className="text-sm font-medium">{item.title}</h4>
                <p className="text-xl font-bold">{item.total}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
