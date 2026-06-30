import { BottomNav } from '@/components/layout/BottomNav'
import { MobileTopBar } from '@/components/layout/MobileTopBar'
import { PWABanner } from '@/components/ui/PWABanner'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: 'var(--us-bg)' }}>
      <MobileTopBar />
      <main className="us-main">
        {children}
      </main>
      <BottomNav />
      <PWABanner />
    </div>
  )
}
