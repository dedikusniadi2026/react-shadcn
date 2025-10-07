"use client"

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Settings,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Link, useLocation } from "react-router-dom"
import { useState } from "react"

const mainMenu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  // { name: "Laporan", icon: FileText, path: "/reports" },
  // { name: "Anggaran", icon: BookOpen, path: "/budget" },
]

const transactionMenu = [
  // { name: "Kas & bank", icon: Wallet, path: "/cash-bank" },
  { name: "Penjualan", icon: ShoppingCart, path: "/sales" },
  // { name: "Pembelian", icon: CreditCard, path: "/purchases" },
  // { name: "Biaya", icon: Banknote, path: "/expenses" },
]

const masterDataMenu = [
  { name: "Kontak", icon: Users, path: "/users" },
  { name: "Produk", icon: Package, path: "/products" },
  // { name: "Produksi", icon: AppWindow, path: "/production" },
  // { name: "Pemenuhan", icon: Truck, path: "/fulfillment" },
  // { name: "Aset", icon: Package, path: "/assets" },
  // { name: "Daftar akun", icon: List, path: "/accounts" },
]

const settingMenu = [
  // { name: "Aplikasi", icon: AppWindow, path: "/apps" },
  { name: "Pengaturan", icon: Settings, path: "/settings" },
]

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        "h-screen bg-white border-r flex flex-col transition-all duration-300",
        isCollapsed ? "w-16" : "w-60"
      )}
    >
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-4 border-b">
        {!isCollapsed && (
          <h1 className="font-bold text-lg text-blue-600">xxx</h1>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 rounded-md hover:bg-gray-100"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4 text-gray-600" />
          ) : (
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          )}
        </button>
      </div>

      {/* Scrollable menu */}
      <div className="flex-1 overflow-y-auto px-2 py-4">
        <SidebarSection title="Main" items={mainMenu} isCollapsed={isCollapsed} />
        <SidebarSection
          title="Transaksi"
          items={transactionMenu}
          isCollapsed={isCollapsed}
        />
        <SidebarSection
          title="Master Data"
          items={masterDataMenu}
          isCollapsed={isCollapsed}
        />
        <SidebarSection
          title="Lainnya"
          items={settingMenu}
          isCollapsed={isCollapsed}
        />
      </div>

      {/* Footer */}
      <div className="border-t px-4 py-3 text-xs text-gray-500">
        {!isCollapsed && (
          <>
            ID perusahaan: <span className="font-medium">102938</span>
          </>
        )}
      </div>
    </aside>
  )
}

function SidebarSection({
  title,
  items,
  isCollapsed,
}: {
  title: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: { name: string; icon: any; path: string }[]
  isCollapsed: boolean
}) {
  const location = useLocation()

  return (
    <div className="mb-6">
      {!isCollapsed && (
        <p className="text-xs text-gray-400 font-semibold px-2 mb-2 uppercase">
          {title}
        </p>
      )}
      <div className="flex flex-col gap-1">
        {items.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm",
                isActive
                  ? "bg-blue-50 text-blue-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100",
                isCollapsed && "justify-center"
              )}
            >
              <item.icon className="h-4 w-4" />
              {!isCollapsed && item.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
