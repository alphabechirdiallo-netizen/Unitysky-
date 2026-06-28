'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Users, Calendar, Ticket, Gift, Trophy, User, Settings, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'

const NAV = [
  { href: '/dashboard',           label: 'Accueil',           icon: Home },
  { href: '/participants',        label: 'Participants',       icon: Users },
  { href: '/evenements',          label: 'Événements',         icon: Calendar },
  { href: '/mes-participations',  label: 'Mes participations', icon: Ticket },
  { href: '/cadeaux',             label: 'Cadeaux',            icon: Gift },
  { href: '/classements',         label: 'Classements',        icon: Trophy },
  { href: '/gagnants',            label: 'Gagnants 🥂',           icon: Trophy },
  { href: '/compte',              label: 'Mon compte',         icon: User },
  { href: '/parametres',          label: 'Paramètres',         icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const { signOut, profile } = useAuth()

  return (
    <aside className="w-[220px] min-w-[220px] flex flex-col overflow-hidden relative"
      style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)' }}>

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/[0.06]">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center flex-shrink-0">
          <Gift className="w-4 h-4 text-white" />
        </div>
        <span className="text-[17px] font-black text-white tracking-tight">
          Unity<span className="grad-text">Sky</span>
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link key={href} href={href}
              className={cn(
                'flex items-center gap-2.5 mx-2 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-200',
                active
                  ? 'sidebar-active'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/[0.06]'
              )}>
              <Icon className="w-[17px] h-[17px] flex-shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom: user + logout */}
      <div className="p-3 border-t border-white/[0.06]">
        {profile && (
          <div className="flex items-center gap-2 px-2 py-2 mb-1 rounded-xl">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 overflow-hidden flex-shrink-0">
              {profile.avatar_url
                ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
                : <span className="text-white text-[11px] font-bold flex items-center justify-center w-full h-full">
                    {(profile.username || profile.full_name || 'U')[0].toUpperCase()}
                  </span>
              }
            </div>
            <div className="min-w-0">
              <p className="text-white text-[12px] font-semibold truncate">{profile.username || profile.full_name}</p>
              <p className="text-violet-400 text-[10.5px] font-medium">Niveau {profile.level}</p>
            </div>
          </div>
        )}
        <button onClick={signOut}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200">
          <LogOut className="w-4 h-4" />
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
