import Sidebar from "./Sidebar"
import Topbar from "./Topbar"
import type { ReactNode } from "react"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
        <Topbar />
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  )
}
