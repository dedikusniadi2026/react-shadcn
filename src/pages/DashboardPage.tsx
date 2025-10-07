"use client"

import CashflowChart from "../pages/CashflowChart"
import DashboardCards from "../pages/DashboardCard"
import { Button } from "@/components/ui/button"

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <main className="flex-1 p-6">

        <div className="bg-white px-6 py-4 rounded-xl shadow-sm border-b mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Dashboard</h2>
          <div className="flex gap-6 mt-3 text-sm">
            <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1 transition-colors">
              Performa bisnis
            </button>
            <button className="text-gray-500 hover:text-gray-700 transition-colors">
              Ringkasan
            </button>
            <button className="text-gray-500 hover:text-gray-700 transition-colors">
              Tambah dashboard
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-xl border p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Arus kas</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Tampilan grafik</Button>
                <Button variant="outline" size="sm">Tampilan tabel</Button>
              </div>
            </div>
            <CashflowChart />
          </div>

          <DashboardCards />
        </div>

      </main>
    </div>
  )
}
