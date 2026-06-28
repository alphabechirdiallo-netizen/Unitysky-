'use client'
import { Bell, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { LevelBadge } from '@/components/ui/LevelBadge'
import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export function Topbar() {
  const { profile } = useAuth()
  const [notifCount, setNotifCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    if (!profile) return
    supabase.from('notifications')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', profile.id)
      .eq('status', 'pending')
      .then(({ count }) => setNotifCount(count ?? 0))
  }, [profile, supabase])

  return (
    <header className="flex items-center justify-end gap-3 px-7 py-3.5 bg-white border-b border-gray-100 sticky top-0 z-50">
      {/* Notification bell */}
      <button className="relative w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-violet-400 hover:text-violet-600 transition-all duration-200">
        <Bell className="w-[17px] h-[17px]" />
        {notifCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-pink-500 rounded-full border-2 border-white" />
        )}
      </button>

      {/* User chip */}
      <Link href="/compte"
        className="flex items-center gap-2 bg-white border border-gray-200 rounded-full pl-1.5 pr-3.5 py-1.5 hover:border-violet-300 hover:shadow-[0_0_0_3px_rgba(124,58,237,0.08)] transition-all duration-200">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 overflow-hidden flex-shrink-0">
          {profile?.avatar_url
            ? <img src={profile.avatar_url} alt="" className="w-full h-full object-cover" />
            : <span className="text-white text-[11px] font-bold flex items-center justify-center w-full h-full">
                {(profile?.username || profile?.full_name || 'U')[0]?.toUpperCase()}
              </span>
          }
        </div>
        <div>
          <p className="text-[13px] font-semibold text-gray-900 leading-tight">
            {profile?.username || profile?.full_name || 'Chargement…'}
          </p>
          {profile && (
            <p className="text-[11px] text-violet-600 font-medium leading-tight">
              Niveau {profile.level} ✦
            </p>
          )}
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400 ml-0.5" />
      </Link>
    </header>
  )
}
