'use client'
import { usePathname, useRouter } from 'next/navigation'
import { Home, Calendar, Gift, Trophy, User } from 'lucide-react'

const ITEMS = [
  { href: '/dashboard',          icon: Home,     label: 'Accueil' },
  { href: '/evenements',         icon: Calendar, label: 'Événements' },
  { href: '/cadeaux',            icon: Gift,     label: 'Cadeaux' },
  { href: '/classements',        icon: Trophy,   label: 'Classement' },
  { href: '/compte',             icon: User,     label: 'Profil' },
]

export function BottomNav() {
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav className="us-bottom-nav">
      {ITEMS.map(({ href, icon: Icon, label }) => {
        const active = pathname === href || pathname.startsWith(href + '/')
        return (
          <button
            key={href}
            className={`us-nav-item ${active ? 'active' : ''}`}
            onClick={() => router.push(href)}
            aria-label={label}
          >
            <Icon
              className="us-nav-icon"
              size={22}
              style={{ color: active ? 'var(--us-orange2)' : 'var(--us-text3)' }}
            />
            <span className="us-nav-label" style={{ color: active ? 'var(--us-orange2)' : 'var(--us-text3)' }}>
              {label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
