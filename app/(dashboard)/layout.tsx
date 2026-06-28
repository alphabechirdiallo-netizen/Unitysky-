import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden max-w-[1400px] mx-auto bg-white shadow-[0_0_60px_rgba(0,0,0,0.06)]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden bg-[#f8f7ff]">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
