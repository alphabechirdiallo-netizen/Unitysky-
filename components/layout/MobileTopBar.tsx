'use client'
import { Bell, ChevronDown } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

interface Props {
  title?: string
  showBack?: boolean
}

export function MobileTopBar({ title, showBack }: Props) {
  const { profile } = useAuth()
  const router = useRouter()
  const [notifCount, setNotifCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    if (!profile?.id) return
    const sb = supabase as any
    sb.from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', profile.id)
      .eq('status', 'pending')
      .then(({ count }: { count: number | null }) => setNotifCount(count ?? 0))
  }, [profile?.id])

  return (
    <header className="us-topbar">
      {/* Logo */}
      <div className="flex items-center gap-2" onClick={() => router.push('/dashboard')} style={{ cursor: 'pointer' }}>
        <div className="w-8 h-8 rounded-xl overflow-hidden border border-orange-500/30 flex-shrink-0">
          <img src="/images/mascot-monster.jpeg" alt="UnitySky" className="w-full h-full object-cover" />
        </div>
        <span style={{ fontSize: 18, fontWeight: 900, color: 'var(--us-text)' }}>
          Unity<span className="grad-text">Sky</span>
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notif bell */}
        <button
          onClick={() => router.push('/notifications')}
          className="relative w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <Bell size={17} style={{ color: 'var(--us-text2)' }} />
          {notifCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
              style={{ background: 'var(--us-orange)', fontSize: 9 }}>
              {notifCount > 9 ? '9+' : notifCount}
            </span>
          )}
        </button>

        {/* Avatar chip */}
        <button
          onClick={() => router.push('/compte')}
          className="flex items-center gap-2 rounded-full pl-1 pr-2 py-1"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0" style={{ border: '1.5px solid rgba(232,130,26,0.5)' }}>
            {profile?.avatar_url
              ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
              : <div className="w-full h-full flex items-center justify-center text-white text-[11px] font-bold"
                  style={{ background: 'linear-gradient(135deg,#E8821A,#FF6B35)' }}>
                  {(profile?.username || 'U')[0]?.toUpperCase()}
                </div>
            }
          </div>
          <div className="text-left hidden xs:block" style={{ lineHeight: 1.2 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--us-text)' }}>
              {profile?.username || 'Mon profil'}
            </p>
            <p style={{ fontSize: 10, color: 'var(--us-orange2)', fontWeight: 600 }}>
              Niv. {profile?.level ?? 1}
            </p>
          </div>
          <ChevronDown size={13} style={{ color: 'var(--us-text3)' }} />
        </button>
      </div>
    </header>
  )
}
